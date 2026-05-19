import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { TeamMember } from "@/models/TeamMember";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const items = await TeamMember.find().sort({ order: 1 });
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
        const count = await TeamMember.countDocuments();
        const item = await TeamMember.create({ ...body, order: count });
        revalidateTag("team", { expire: 0 });
        return Response.json(item, { status: 201 });
    } catch (e: any) {
        return Response.json({ error: e.message }, { status: 500 });
    }
}
