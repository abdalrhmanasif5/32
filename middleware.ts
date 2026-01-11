import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const ADMIN_PREFIXES = ["/admin", "/api/admin"];
const ADMIN_PUBLIC = ["/admin/login", "/api/auth"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const needsAdmin = ADMIN_PREFIXES.some((p) => pathname.startsWith(p));
  const isPublicAdmin =
    ADMIN_PUBLIC.some((p) => pathname.startsWith(p)) ||
    pathname.startsWith("/admin/login");

  if (!needsAdmin || isPublicAdmin) return NextResponse.next();

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  if ((token as any).role && (token as any).role !== "admin") {
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"]
};

