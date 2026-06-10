import { NextRequest } from "next/server";
import { revalidateTag, revalidatePath } from "next/cache";
import { requireAdmin, unauthorized } from "@/lib/auth";

export async function POST(req: NextRequest) {
    try {
        await requireAdmin(req);

        const tag = req.nextUrl.searchParams.get("tag");

        if (tag) {
            revalidateTag(tag, { expire: 0 });
            // Revalidate associated static pages
            if (tag === "team" || tag === "about") {
                revalidatePath("/about-us");
            }
            if (tag === "homepage" || tag === "testimonials" || tag === "contact") {
                revalidatePath("/");
                revalidatePath("/contact-us");
            }
            if (tag === "marquee") {
                revalidatePath("/");
                revalidatePath("/about-us");
                revalidatePath("/case-studies");
            }
            if (tag === "case-studies") {
                revalidatePath("/");
                revalidatePath("/case-studies");
                revalidatePath("/case-studies/[case_name]");
            }
            if (tag === "services") {
                revalidatePath("/");
                revalidatePath("/services/[service]");
                revalidatePath("/api/public/services");
            }
            if (tag === "blogs") {
                revalidatePath("/blogs");
                revalidatePath("/blogs/[slug]");
            }
            if (tag === "landing-pages") {
                revalidatePath("/lp/brandkit");
                revalidatePath("/lp/smm");
                revalidatePath("/lp/ugc");
            }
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

            tags.forEach((t) => revalidateTag(t, { expire: 0 }));
            revalidatePath("/");
            revalidatePath("/about-us");
            revalidatePath("/case-studies");
            revalidatePath("/contact-us");
            revalidatePath("/api/public/services");
        }

        return Response.json({ revalidated: true });
    } catch {
        return unauthorized();
    }
}