import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Showcase } from "@/models/Showcase";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await requireAdmin(req);
        await connectDB();
        const item = await Showcase.findById(id);
        if (!item) return Response.json({ error: "Not found" }, { status: 404 });
        return Response.json(item);
    } catch {
        return unauthorized();
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await requireAdmin(req);
        await connectDB();
        const body = await req.json();
        const item = await Showcase.findByIdAndUpdate(id, body, { new: true });
        if (!item) return Response.json({ error: "Not found" }, { status: 404 });
        revalidateTag("showcase", "default");
        return Response.json(item);
    } catch (e: any) {
        return Response.json({ error: e.message }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await requireAdmin(req);
        await connectDB();
        const item = await Showcase.findByIdAndDelete(id);
        if (!item) return Response.json({ error: "Not found" }, { status: 404 });
        revalidateTag("showcase", "default");
        return Response.json({ success: true });
    } catch {
        return unauthorized();
    }
}
