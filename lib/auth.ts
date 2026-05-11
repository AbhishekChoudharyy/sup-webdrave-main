import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? "fallback_secret");

const COOKIE_NAME = "admin_token";
const EXPIRY = "7d";

export async function signToken(payload: Record<string, unknown>): Promise<string> {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime(EXPIRY)
        .sign(secret);
}

export async function verifyToken(token: string) {
    const { payload } = await jwtVerify(token, secret);
    return payload;
}

export async function setAuthCookie(token: string) {
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
    });
}

export async function removeAuthCookie() {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
}

export async function getTokenFromCookies(): Promise<string | null> {
    const cookieStore = await cookies();
    return cookieStore.get(COOKIE_NAME)?.value ?? null;
}

/** Use inside API routes — returns parsed payload or throws with 401 */
export async function requireAdmin(req: NextRequest) {
    const token = req.cookies.get(COOKIE_NAME)?.value;
    if (!token) throw new Error("Unauthorized");
    try {
        return await verifyToken(token);
    } catch {
        throw new Error("Unauthorized");
    }
}

export function unauthorized() {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
}
