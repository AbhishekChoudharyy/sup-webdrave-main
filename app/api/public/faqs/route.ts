import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { FAQ } from "@/models/FAQ";

export async function GET(req: NextRequest) {
    await connectDB();
    const page = req.nextUrl.searchParams.get("page") ?? "";
    const query = page ? { pages: page } : {};
    const items = await FAQ.find(query).sort({ order: 1 }).lean();
    return Response.json(items, {
        headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
}
