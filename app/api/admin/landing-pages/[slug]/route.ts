import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { LandingPage } from "@/models/LandingPage";

export async function GET(req: any, props: { params: Promise<{ slug: string }> }) {
  await connectDB();
  const params = await props.params;
  const slug = params.slug;
  const doc = await LandingPage.findOne({ slug }).lean();
  if (!doc) return NextResponse.json({ 
    slug, 
    hero: {}, 
    whyUs: { stats: [] }, 
    caseStudies: { selectedCaseStudyIds: [] }, 
    testimonials: {}, 
    contactForm: {}, 
    brandKitIncludes: [],
    videoReel: { media: [] },
    seo: {} 
  });
  return NextResponse.json(doc);
}

export async function PUT(req: any, props: { params: Promise<{ slug: string }> }) {
  try {
    await connectDB();
    const params = await props.params;
    const slug = params.slug;
    const data = await req.json();
    
    // Ensure slug remains consistent
    data.slug = slug;
    
    const doc = await LandingPage.findOneAndUpdate({ slug }, data, { upsert: true, new: true, runValidators: true });
    revalidateTag("landing-pages", "default");
    return NextResponse.json(doc);
  } catch (error: any) {
    console.error("Landing page save error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
