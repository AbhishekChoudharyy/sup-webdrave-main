import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { MarqueeLogo } from "@/models/MarqueeLogo";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const items = await MarqueeLogo.find().sort({ order: 1 });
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
        const count = await MarqueeLogo.countDocuments();
        const item = await MarqueeLogo.create({ ...body, order: count });
        revalidateTag("marquee", "default");
        return Response.json(item, { status: 201 });
    } catch (e: any) {
        return Response.json({ error: e.message }, { status: 500 });
    }
}

// Bulk reorder: PUT body = [{_id, order}]
export async function PUT(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const items: { _id: string; order: number }[] = await req.json();
        await Promise.all(items.map((i) => MarqueeLogo.findByIdAndUpdate(i._id, { order: i.order })));
        revalidateTag("marquee", "default");
        return Response.json({ ok: true });
    } catch {
        return unauthorized();
    }
}
