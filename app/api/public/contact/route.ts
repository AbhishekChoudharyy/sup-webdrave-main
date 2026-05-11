import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ContactContent } from "@/models/ContactContent";

export async function GET(req: NextRequest) {
    await connectDB();
    let doc = await ContactContent.findOne().lean();
    if (!doc) doc = {} as any;
    return Response.json(doc, {
        headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
}
