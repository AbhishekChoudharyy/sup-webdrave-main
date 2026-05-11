import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Blog } from "@/models/Blog";

export async function GET(req: NextRequest) {
    await connectDB();
    const items = await Blog.find({ status: "published" }).sort({ createdAt: -1 }).lean();
    return Response.json(items, {
        headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
}
