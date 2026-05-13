import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { FAQ } from "@/models/FAQ";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const items = await FAQ.find().sort({ order: 1 });
        return Response.json(items);
    } catch {
        return unauthorized();
    }
}

export async function POST(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const body = await req.json();
        const count = await FAQ.countDocuments();
        const item = await FAQ.create({ ...body, order: count });
        revalidateTag("faqs", "default");
        return Response.json(item, { status: 201 });
    } catch (e: any) {
        return Response.json({ error: e.message }, { status: 500 });
    }
}
