import { Suspense } from "react";
import { Metadata } from "next";
import {
  getMarqueeLogos,
  getCaseStudies,
  getTestimonials,
  getHomepageContent,
  getLandingPage,
} from "@/lib/content";
import UGCPageClient from "./UGCPageClient";

export async function generateMetadata(): Promise<Metadata> {
  const landingPage = await getLandingPage("ugc");
  return {
    robots: { index: false, follow: false },
    title: landingPage?.seo?.metaTitle || "Get Better ROAS with UGC Ads | SUP",
    description:
      landingPage?.seo?.metaDescription ||
      "Create powerful, authentic User Generated Content with our community of 3000+ UGC Creators PAN India. Drive better ROAS with content that converts.",
  };
}

export default async function UGCPage() {
  const [marqueeLogos, defaultCaseStudies, testimonials, homepage, landingPage] = await Promise.all([
    getMarqueeLogos(),
    getCaseStudies(),
    getTestimonials(),
    getHomepageContent(),
    getLandingPage("ugc"),
  ]);

  return (
    <Suspense fallback={null}>
      <UGCPageClient
        marqueeLogos={marqueeLogos}
        caseStudies={defaultCaseStudies}
        testimonials={testimonials}
        homepage={homepage}
        landingPage={landingPage}
      />
    </Suspense>
  );
}
