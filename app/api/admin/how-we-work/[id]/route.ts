import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";

import { requireAdmin, unauthorized } from "@/lib/auth";
import HowWeWork from "@/models/HowWeWork";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireAdmin(req);
        await connectDB();
        const { id } = await params;
        const step = await HowWeWork.findById(id);
        if (!step) return Response.json({ error: "Not found" }, { status: 404 });
        return Response.json(step);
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
        const step = await HowWeWork.findByIdAndUpdate(id, body, { new: true });
        if (!step) return Response.json({ error: "Not found" }, { status: 404 });
        revalidateTag("how-we-work", "default");
        return Response.json(step);
    } catch (e: any) {
        return Response.json({ error: e.message }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireAdmin(req);
        await connectDB();
        const { id } = await params;
        await HowWeWork.findByIdAndDelete(id);
        revalidateTag("how-we-work", "default");
        return Response.json({ ok: true });
    } catch {
        return unauthorized();
    }
}