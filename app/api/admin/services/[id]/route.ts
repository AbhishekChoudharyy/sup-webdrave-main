import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Service } from "@/models/Service";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireAdmin(req);
        await connectDB();
        const { id } = await params;
        const service = await Service.findById(id);
        if (!service) return Response.json({ error: "Not found" }, { status: 404 });
        return Response.json(service);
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
            body.link = `/services/${body.slug}`;
        }
        const service = await Service.findByIdAndUpdate(id, body, { new: true });
        if (!service) return Response.json({ error: "Not found" }, { status: 404 });
        revalidateTag("services", "default");
        return Response.json(service);
    } catch (e: any) {
        return Response.json({ error: e.message }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireAdmin(req);
        await connectDB();
        const { id } = await params;
        await Service.findByIdAndDelete(id);
        revalidateTag("services", "default");
        return Response.json({ ok: true });
    } catch {
        return unauthorized();
    }
}
