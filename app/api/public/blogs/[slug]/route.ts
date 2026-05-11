import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Blog } from "@/models/Blog";

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
    await connectDB();
    const { slug } = await params;
    const item = await Blog.findOne({ slug, status: "published" }).lean();
    if (!item) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json(item, {
        headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
}
