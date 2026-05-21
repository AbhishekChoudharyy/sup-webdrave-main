import BackgroundLines from "@/components/small/BackgroundLines";
import HomePage from "@/components/HomePage";
import Navbar from "@/components/navbar";
import JsonLd from "@/components/SEO/JsonLd";
import WorldMapWrapper from "@/components/small/WorldMapWrapper";


import { 
  getHomepageContent, 
  getServices, 
  getCaseStudies, 
  getTestimonials, 
  getMarqueeLogos 
} from "@/lib/content";
import { Metadata } from "next";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import SectionSkeleton from "@/components/skeletons/SectionSkeleton";

// Dynamic imports for heavy components
const ShowcaseGrid = dynamic(() => import("@/components/ShowcaseGrid"), { 
  loading: () => <SectionSkeleton />,
  ssr: true 
});
const Stats = dynamic(() => import("@/components/stats").then(mod => mod.Stats), { 
  loading: () => <SectionSkeleton />,
  ssr: true 
});
const InfiniteLogos = dynamic(() => import("@/components/small/InfiniteLogos"), { 
  loading: () => <div className="h-20 animate-shimmer bg-white/5 mx-5 rounded-xl" />,
  ssr: true 
});
const Services = dynamic(() => import("@/components/Services"), { 
  loading: () => <SectionSkeleton />,
  ssr: true 
});
const CaseStudies = dynamic(() => import("@/components/CaseStudies"), { 
  loading: () => <SectionSkeleton />,
  ssr: true 
});
const Testimonials = dynamic(() => import("@/components/Testimonials"), { 
  loading: () => <SectionSkeleton />,
  ssr: true 
});

const StackCards = dynamic(() => import("@/components/Animation/StackCards"), { 
  loading: () => <SectionSkeleton />,
  ssr: true 
});

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomepageContent();
  return {
    title: content?.seo?.metaTitle || "SUP | Social Media Marketing Agency",
    description: content?.seo?.metaDescription || "We help brands grow through authentic UGC and social media strategies.",
    openGraph: {
      title: content?.seo?.metaTitle,
      description: content?.seo?.metaDescription,
      images: [{ url: "/SUP_logo.png" }],
    },
    twitter: {
      title: content?.seo?.metaTitle,
      description: content?.seo?.metaDescription,
      images: ["/SUP_logo.png"],
    },
    icons: {
      icon: "/SUP_logo_black.png",
      shortcut: "/SUP_logo_black.png",
      apple: "/SUP_logo_black.png",
    }
  };
}

export default async function Home() {
  const [homepage, services, caseStudies, testimonials, marqueeLogos] = await Promise.all([
    getHomepageContent(),
    getServices(),
    getCaseStudies(true),
    getTestimonials(),
    getMarqueeLogos(),
  ]);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "SUP",
    "url": "https://socialupmarketing.in",
    "logo": "https://socialupmarketing.in/SUP_logo_black.png",
    "sameAs": [
      "https://www.instagram.com/",
      "https://www.linkedin.com/"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "SUP",
    "url": "https://socialupmarketing.in",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://socialupmarketing.in/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <div className="max-w-screen overflow-hidden">
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <Navbar />
      <BackgroundLines>
        <HomePage data={homepage?.hero} globalBadgeText={homepage?.globalBadgeText} globalBadges={homepage?.globalBadges} />
      </BackgroundLines>
      
      <Suspense fallback={<SectionSkeleton />}>
        <ShowcaseGrid />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <Stats data={homepage?.stats} />
      </Suspense>

      <Suspense fallback={<div className="h-20 animate-shimmer bg-white/5 mx-5 rounded-xl" />}>
        <InfiniteLogos logosList={marqueeLogos} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <Services data={homepage?.services} services={services} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <CaseStudies data={homepage?.caseStudies} caseStudies={caseStudies} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <Testimonials data={homepage?.testimonials} testimonialsList={testimonials} />
      </Suspense>

      <WorldMapWrapper />

      <Suspense fallback={<SectionSkeleton />}>
        <StackCards data={homepage} />
      </Suspense>
    </div>
  );
}