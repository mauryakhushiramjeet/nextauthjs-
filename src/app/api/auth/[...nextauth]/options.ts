import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import { NextAuthOptions } from "next-auth";
import { databaseConnection } from "@/lib/models/db/dbConfig";
import User from "@/lib/models/User";
import bcrypt from "bcrypt";
export const AuthOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credential",
      name: "credential",
      credentials: {
        email: {
          label: "Email",
          placeholder: "email...",
          type: "text",
          name: "email",
        },
        password: {
          label: "Email",
          placeholder: "email...",
          type: "password",
          name: "email",
        },
      },
      async authorize(credentials: any) {
        await databaseConnection();

        if (!credentials.email || !credentials.password) return null;

        const user = await User.findOne({ email: credentials.email });
        if (!user) return null;

        const isValidPassword = await bcrypt.compare(
          credentials.password,
          user.password
        );
        if (!isValidPassword) return null;

        return user; // success
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    GithubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user._id;
        token.name = user.name;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.email as string;
      }
      return session;
    },
    async signIn({ account, profile, user }) {
      try {
        await databaseConnection();
        const userData = await User.findOne({ email: user.email });
        if (!userData) {
          return "/login?errorprovider=Invalid user";
        }
        return true;
      } catch (error) {
        return false;
      }
    },
    // async redirect({ url, baseUrl }) {
    //   console.log("base yul is : here", baseUrl);
    //   console.log("url is here : here", url);

    //   return baseUrl;
    // },
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },

  secret: process.env.SECERET_KEY,
};
