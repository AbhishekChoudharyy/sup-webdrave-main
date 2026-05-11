import { Suspense } from "react";
import { Metadata } from "next";
import {
  getMarqueeLogos,
  getCaseStudies,
  getTestimonials,
  getHomepageContent,
  getLandingPage,
} from "@/lib/content";
import SMMPageClient from "./SMMPageClient";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Grow Your Brand with Social Media Marketing | SUP",
  description:
    "We help brands grow on social media through strategic planning, consistent execution, and performance-focused campaigns. Get results that actually matter.",
};

export default async function SMMPage() {
  const [marqueeLogos, defaultCaseStudies, testimonials, homepage, landingPage] = await Promise.all([
    getMarqueeLogos(),
    getCaseStudies(),
    getTestimonials(),
    getHomepageContent(),
    getLandingPage("smm"),
  ]);

  return (
    <Suspense fallback={null}>
      <SMMPageClient
        marqueeLogos={marqueeLogos}
        caseStudies={defaultCaseStudies}
        testimonials={testimonials}
        homepage={homepage}
        landingPage={landingPage}
      />
    </Suspense>
  );
}
