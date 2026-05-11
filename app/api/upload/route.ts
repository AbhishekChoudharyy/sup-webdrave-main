import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { connectDB } from "@/lib/mongodb";
import { Media } from "@/models/Media";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
    api_key: process.env.CLOUDINARY_API_KEY!,
    api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { url, public_id, resource_type, format, bytes, filename } = body;

        if (!url || !public_id) {
            return NextResponse.json({ error: "Missing upload data" }, { status: 400 });
        }

        await connectDB();
        const media = await Media.create({
            url,
            public_id,
            resource_type: resource_type || 'image',
            format,
            size: bytes,
            filename: filename || 'unknown'
        });

        return NextResponse.json({
            url,
            public_id,
            mediaId: media._id
        });
    } catch (err: any) {
        console.error("[/api/upload] Error:", err);
        return NextResponse.json(
            { error: err?.message || "Failed to save media record" },
            { status: 500 }
        );
    }
}
