import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { MarqueeLogo } from "@/models/MarqueeLogo";

export async function GET(req: NextRequest) {
    await connectDB();
    const items = await MarqueeLogo.find().sort({ order: 1 }).lean();
    return Response.json(items, {
        headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=60" },
    });
}
