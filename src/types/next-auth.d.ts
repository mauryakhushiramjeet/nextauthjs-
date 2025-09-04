import "next-auth";
export module "next-auth" {
     interface Session {
    user: {
      id: string;
      name: string;
      email: string;
    };
  }
  interface User {
    _id: string;
    name: string;
    email: string;
  }
 
}
