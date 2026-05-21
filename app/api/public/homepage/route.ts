import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { HomepageContent } from "@/models/HomepageContent";

export async function GET(req: NextRequest) {
    await connectDB();
    let doc = await HomepageContent.findOne().lean();
    if (!doc) doc = {} as any;
    return Response.json(doc, {
        headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=60" },
    });
}
