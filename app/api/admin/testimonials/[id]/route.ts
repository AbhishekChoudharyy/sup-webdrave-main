import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Testimonial } from "@/models/Testimonial";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireAdmin(req);
        await connectDB();
        const { id } = await params;
        const item = await Testimonial.findById(id);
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
        const item = await Testimonial.findByIdAndUpdate(id, body, { new: true });
        if (!item) return Response.json({ error: "Not found" }, { status: 404 });
        revalidateTag("testimonials", "default");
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
        await Testimonial.findByIdAndDelete(id);
        revalidateTag("testimonials", "default");
        return Response.json({ ok: true });
    } catch {
        return unauthorized();
    }
}
