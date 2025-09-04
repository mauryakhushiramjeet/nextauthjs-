"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const searchParams = useSearchParams();
  const router = useRouter();
  const error = searchParams.get("errorprovider");
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const response = await signIn("credential", {
      email,
      password,
      redirect: false,
    });
    console.log(response);
    if (response?.error) {
      toast.error(response.error);
    } else {
      toast.success("login successfully");
      router.push("/");
      setEmail("");
      setPassword("");
    }
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);
  return (
    <div className="flex items-center justify-center h-screen">
      <form onSubmit={handleSubmit}>
        <div className="px-10 py-5 flex flex-col items-center gap-3 shadow-2xl rounded-lg">
          <h1 className="text-[#154D71] text-4xl font-semibold text-center">
            Sign In
          </h1>
          <input
            type="text"
            placeholder="email.."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-[#154D71] px-5 py-1 text-sm text-gray-500 outline-none rounded-lg mt-3"
          />
          <input
            type="password"
            placeholder="password.."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-[#154D71] px-5 py-1 text-sm outline-none rounded-lg mt-3"
          />
          <button
            type="submit"
            className="w-full bg-[#154D71] text-sm text-white py-2 rounded-lg cursor-pointer hover:bg-[#1C6EA4] transition"
          >
            Sign In with credentils
          </button>
          <button
            onClick={async () => await signIn("google", { redirect: false })}
            type="button"
            className="w-full bg-[#154D71] text-sm text-white py-2 rounded-lg cursor-pointer hover:bg-[#1C6EA4] transition"
          >
            signup with google
          </button>
          <button
            onClick={async () => await signIn("github", { redirect: false })}
            type="button"
            className="w-full bg-[#154D71] text-sm text-white py-2 rounded-lg cursor-pointer hover:bg-[#1C6EA4] transition"
          >
            signup with github
          </button>
          <div className="flex text-sm text-gray-500">
            Don&apos;t have an account{" "}
            <Link
              href="/signup"
              className="text-[#154D71] ml-2 font-semibold hover:underline"
            >
              signup
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
