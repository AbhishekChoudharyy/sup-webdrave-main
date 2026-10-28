import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Blog } from "@/models/Blog";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const items = await Blog.find().sort({ createdAt: -1 });
        return Response.json(items);
    } catch {
        return unauthorized();
    }
}

export async function POST(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const body = await req.json();
        if (body.slug) {
            body.slug = body.slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
        }
        const item = await Blog.create({ ...body });
        revalidateTag("blogs", "default");
        return Response.json(item, { status: 201 });
    } catch (e: any) {
        if (e.code === 11000) return Response.json({ error: "Slug already exists" }, { status: 409 });
        return Response.json({ error: e.message }, { status: 500 });
    }
}
