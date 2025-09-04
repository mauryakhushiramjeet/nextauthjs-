"use client"
import { SessionProvider } from "next-auth/react";

 function sessionProvider({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
export default sessionProvider