import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { MarqueeLogo } from "@/models/MarqueeLogo";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await requireAdmin(req);
        await connectDB();
        const { id } = await params;
        await MarqueeLogo.findByIdAndDelete(id);
        revalidateTag("marquee", "default");
        return Response.json({ ok: true });
    } catch {
        return unauthorized();
    }
}
