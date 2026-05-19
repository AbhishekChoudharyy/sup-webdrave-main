import { Suspense } from "react";
import { Metadata } from "next";
import {
  getMarqueeLogos,
  getTestimonials,
  getHomepageContent,
  getLandingPage,
} from "@/lib/content";
import BrandKitPageClient from "./BrandKitPageClient";

export async function generateMetadata(): Promise<Metadata> {
  const landingPage = await getLandingPage("brandkit");
  return {
    robots: { index: false, follow: false },
    title: landingPage?.seo?.metaTitle || "Helping Businesses Become Brands | SUP",
    description:
      landingPage?.seo?.metaDescription ||
      "We help businesses launch strategically with end-to-end execution — from logo to branding, visiting cards, flyers, and Instagram grid templates. Launch like a REAL brand.",
  };
}

export default async function BrandKitPage() {
  const [marqueeLogos, testimonials, homepage, landingPage] = await Promise.all([
    getMarqueeLogos(),
    getTestimonials(),
    getHomepageContent(),
    getLandingPage("brandkit"),
  ]);

  return (
    <Suspense fallback={null}>
      <BrandKitPageClient
        marqueeLogos={marqueeLogos}
        testimonials={testimonials}
        homepage={homepage}
        landingPage={landingPage}
      />
    </Suspense>
  );
}
