import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { Service } from "@/models/Service";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const services = await Service.find().sort({ order: 1 });
        return Response.json(services);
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
            body.link = `/services/${body.slug}`;
        }
        const count = await Service.countDocuments();
        const service = await Service.create({ ...body, order: count });
        revalidateTag("services", "default");
        return Response.json(service, { status: 201 });
    } catch (e: any) {
        if (e.code === 11000) return Response.json({ error: "Slug already exists" }, { status: 409 });
        return Response.json({ error: e.message }, { status: 500 });
    }
}
