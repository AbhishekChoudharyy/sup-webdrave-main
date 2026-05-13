import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { ContactContent } from "@/models/ContactContent";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        let doc = await ContactContent.findOne();
        if (!doc) doc = await ContactContent.create({});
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
        const doc = await ContactContent.findOneAndUpdate({}, body, { upsert: true, new: true });
        revalidateTag("contact", "default");
        return Response.json(doc);
    } catch {
        return unauthorized();
    }
}
