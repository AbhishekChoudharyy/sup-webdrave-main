import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { HomepageContent } from "@/models/HomepageContent";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        let doc = await HomepageContent.findOne();
        if (!doc) doc = await HomepageContent.create({});
        
        const clean = (obj: any) => {
            if (Array.isArray(obj)) {
                obj.forEach(clean);
            } else if (obj && typeof obj === "object") {
                if (obj._id === false || obj._id === "false") delete obj._id;
                Object.values(obj).forEach(clean);
            }
        };
        const data = JSON.parse(JSON.stringify(doc));
        clean(data);
        return Response.json(data);
    } catch (e: any) {
        console.error("Error in homepage API GET:", e);
        const msg = e instanceof Error ? e.message : String(e);
        if (msg === "Unauthorized") return unauthorized();
        return Response.json({ error: msg }, { status: 500 });
    }
}

export async function PUT(req: NextRequest) {
    try {
        await requireAdmin(req);
        await connectDB();
        const body = await req.json();
        
        const sanitize = (obj: any) => {
            if (Array.isArray(obj)) {
                obj.forEach(sanitize);
            } else if (obj && typeof obj === "object") {
              
                delete obj._id;
                delete obj.__v;
                delete obj.createdAt;
                delete obj.updatedAt;
                Object.values(obj).forEach(sanitize);
            }
        };
        
        sanitize(body);
        delete body._id;

        const doc = await HomepageContent.findOneAndUpdate({}, body, { upsert: true, new: true });
        revalidateTag("homepage", "default");
        return Response.json(doc);
    } catch (e: any) {
        console.error("Error in homepage API PUT:", e);
        const msg = e instanceof Error ? e.message : String(e);
        if (msg === "Unauthorized") return unauthorized();
        return Response.json({ error: msg }, { status: 500 });
    }
}
