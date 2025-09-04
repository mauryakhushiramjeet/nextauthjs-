import { NextRequest, NextResponse } from "next/server";

export default async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  // const isPublick=path=="login"||path==""
  // const token=""
  // if (token&&path === "/") {
    return NextResponse.redirect(new URL("/", req.url));
  // }
  // // otherwise, let them continue
  // return NextResponse.next();
}
export const config = {
  matcher: ["/", "/login", "/signup"],
};
