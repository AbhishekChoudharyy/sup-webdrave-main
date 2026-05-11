import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Media } from "@/models/Media";

export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const url = new URL(req.url);
        const page = parseInt(url.searchParams.get("page") || "1");
        const limit = parseInt(url.searchParams.get("limit") || "20");
        const skip = (page - 1) * limit;

        const media = await Media.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Media.countDocuments();

        return NextResponse.json({
            media,
            total,
            page,
            pages: Math.ceil(total / limit)
        });
    } catch (err: any) {
        console.error("[/api/admin/media] Error:", err);
        return NextResponse.json(
            { error: "Failed to fetch media" },
            { status: 500 }
        );
    }
}
