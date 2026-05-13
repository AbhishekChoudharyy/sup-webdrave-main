import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin, unauthorized } from "@/lib/auth";
import HowWeWork from "@/models/HowWeWork";

export async function GET(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const steps = await HowWeWork.find().sort({ order: 1 });
        return Response.json(steps);
    } catch {
        return unauthorized();
    }
}

export async function POST(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const body = await req.json();
        const count = await HowWeWork.countDocuments();
        const step = await HowWeWork.create({ ...body, order: count });
        revalidateTag("how-we-work", "default");
        return Response.json(step, { status: 201 });
    } catch (e: any) {
        return Response.json({ error: e.message }, { status: 500 });
    }
}