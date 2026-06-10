import { NextRequest } from "next/server";
import { getServices } from "@/lib/content";

export async function GET(req: NextRequest) {
    const items = await getServices();
    return Response.json(items, {
        headers: { "Cache-Control": "public, s-maxage=31536000, stale-while-revalidate=60" },
    });
}
