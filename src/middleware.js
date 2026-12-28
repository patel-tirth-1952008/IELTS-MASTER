import { NextResponse } from "next/server";

// Sends signed-out visitors to sign-in early. This is a convenience, not the
// lock: every account API checks the session against the database itself.
export function middleware(req) {
  if (req.cookies.has("ielts_token")) return NextResponse.next();
  const url = new URL("/login", req.url);
  url.searchParams.set("from", req.nextUrl.pathname + req.nextUrl.search);
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/dashboard/:path*", "/results/:path*", "/account/:path*"] };
