import { NextRequest } from "next/server";
import { signToken, setAuthCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json();

        if (
            email !== process.env.ADMIN_EMAIL ||
            password !== process.env.ADMIN_PASSWORD
        ) {
            return Response.json({ error: "Invalid credentials" }, { status: 401 });
        }

        const token = await signToken({ role: "admin", email });
        await setAuthCookie(token);

        return Response.json({ ok: true });
    } catch {
        return Response.json({ error: "Login failed" }, { status: 500 });
    }
}
