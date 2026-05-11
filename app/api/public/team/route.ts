import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { TeamMember } from "@/models/TeamMember";

export async function GET(req: NextRequest) {
    await connectDB();
    const items = await TeamMember.find().sort({ order: 1 }).lean();
    return Response.json(items, {
        headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
}
