import { connectDB } from "@/lib/mongodb";
import { Showcase } from "@/models/Showcase";

export async function GET() {
    try {
        await connectDB();
        const items = await Showcase.find({ status: "published" }).sort({ order: 1 });
        return Response.json(items);
    } catch {
        return Response.json({ error: "Failed to fetch showcase items" }, { status: 500 });
    }
}
