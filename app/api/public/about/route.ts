import { connectDB } from "@/lib/mongodb";
import { AboutContent } from "@/models/AboutContent";

export async function GET() {
    await connectDB();
    let doc = await AboutContent.findOne().lean();
    if (!doc) doc = {} as any;
    return Response.json(doc, {
        headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=60" },
    });
}
