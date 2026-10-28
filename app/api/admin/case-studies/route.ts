import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { CaseStudy } from "@/models/CaseStudy";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const items = await CaseStudy.find().sort({ order: 1 });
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
        if (body.slug) {
            body.slug = body.slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
        }
        const count = await CaseStudy.countDocuments();
        const item = await CaseStudy.create({ ...body, order: count });
        revalidateTag("case-studies", "default");
        return Response.json(item, { status: 201 });
    } catch (e: any) {
        if (e.code === 11000) return Response.json({ error: "Slug already exists" }, { status: 409 });
        return Response.json({ error: e.message }, { status: 500 });
    }
}
// Bulk reorder: PUT body = [{_id, order}]
export async function PUT(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const items: { _id: string; order: number }[] = await req.json();
        await Promise.all(items.map((i) => CaseStudy.findByIdAndUpdate(i._id, { order: i.order })));
        revalidateTag("case-studies", "default");
        return Response.json({ ok: true });
    } catch {
        return unauthorized();
    }
}
