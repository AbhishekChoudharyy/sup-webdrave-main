import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { CaseStudy } from "@/models/CaseStudy";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireAdmin(req);
        await connectDB();
        const { id } = await params;
        const item = await CaseStudy.findById(id);
        if (!item) return Response.json({ error: "Not found" }, { status: 404 });
        return Response.json(item);
    } catch {
        return unauthorized();
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireAdmin(req);
        await connectDB();
        const { id } = await params;
        const body = await req.json();
        if (body.slug) {
            body.slug = body.slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
        }
        const item = await CaseStudy.findByIdAndUpdate(id, body, { new: true });
        if (!item) return Response.json({ error: "Not found" }, { status: 404 });
        revalidateTag("case-studies", "default");
        return Response.json(item);
    } catch (e: any) {
        return Response.json({ error: e.message }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireAdmin(req);
        await connectDB();
        const { id } = await params;
        await CaseStudy.findByIdAndDelete(id);
        revalidateTag("case-studies", "default");
        return Response.json({ ok: true });
    } catch {
        return unauthorized();
    }
}
