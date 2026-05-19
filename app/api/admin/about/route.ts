import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { AboutContent } from "@/models/AboutContent";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        let doc = await AboutContent.findOne();
        if (!doc) doc = await AboutContent.create({});
        return Response.json(doc);
    } catch {
        return unauthorized();
    }
}

export async function PUT(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const body = await req.json();
        const doc = await AboutContent.findOneAndUpdate({}, body, { upsert: true, new: true });
        revalidateTag("about", { expire: 0 });
        return Response.json(doc);
    } catch {
        return unauthorized();
    }
}
