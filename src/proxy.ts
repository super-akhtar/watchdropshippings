import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  // ─── Auth pages — redirect to home if already logged in ───────────────────
  const authPages = ["/login", "/register"];
  if (authPages.includes(pathname) && token) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // ─── Protected pages — redirect to login if not logged in ─────────────────
  const protectedPages = ["/cart", "/checkout", "/orders", "/account", "/wishlist"];
  const isProtected = protectedPages.some(
    (page) => pathname === page || pathname.startsWith(page + "/")
  );

  if (isProtected && !token) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/cart",
    "/checkout",
    "/orders/:path*",
    "/account/:path*",
    "/wishlist/:path*",
  ],
};
