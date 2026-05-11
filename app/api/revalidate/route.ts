import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function POST(req: NextRequest) {
    try {
        await requireAdmin(req);

        const tag = req.nextUrl.searchParams.get("tag");

        if (tag) {
            revalidateTag(tag, "default");
        } else {
            const tags = [
                "homepage",
                "services",
                "case-studies",
                "testimonials",
                "faqs",
                "marquee",
                "contact",
                "about",
                "team",
                "landing-pages",
            ];

            tags.forEach((t) => revalidateTag(t, "default"));
        }

        return Response.json({ revalidated: true });
    } catch {
        return unauthorized();
    }
}