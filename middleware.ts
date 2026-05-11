import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? "fallback_secret");

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // Only protect /admin routes (not the login page itself or api/admin/login)
    const isAdminPage = pathname.startsWith("/admin");
    const isLoginPage = pathname === "/admin" || pathname === "/admin/login";
    const isLoginApi = pathname === "/api/admin/login" || pathname === "/api/admin/logout";

    if (!isAdminPage || isLoginPage || isLoginApi) {
        return NextResponse.next();
    }

    const token = req.cookies.get("admin_token")?.value;

    if (!token) {
        return NextResponse.redirect(new URL("/admin", req.url));
    }

    try {
        await jwtVerify(token, secret);
        return NextResponse.next();
    } catch {
        return NextResponse.redirect(new URL("/admin", req.url));
    }
}

export const config = {
    matcher: ["/admin/:path*", "/api/admin/:path*"],
};
