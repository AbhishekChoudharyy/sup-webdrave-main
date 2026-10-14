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
  const title = content?.seo?.metaTitle || "SUP | Premium UGC & Social Media Marketing Agency in India";
  const description = content?.seo?.metaDescription || "Scale your brand with India's top UGC & social media marketing agency. High-converting creator videos, organic social growth, and performance ads.";

  return {
    title,
    description,
    alternates: {
      canonical: "https://www.socialupmarketing.in",
    },
    openGraph: {
      title,
      description,
      url: "https://www.socialupmarketing.in",
      siteName: "SUP",
      images: [{ url: "/SUP_logo.png", width: 1200, height: 630, alt: "Social Up Marketing (SUP)" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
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

  const baseUrl = "https://www.socialupmarketing.in";

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    "name": "Social Up Marketing",
    "alternateName": ["SUP", "Social Up Marketing Agency", "SUP India"],
    "url": baseUrl,
    "logo": {
      "@type": "ImageObject",
      "url": `${baseUrl}/SUP_logo_black.png`,
      "width": 512,
      "height": 512
    },
    "description": "Scale your brand with India's top UGC & social media marketing agency. High-converting creator videos, organic social growth, and performance ads.",
    "sameAs": [
      "https://www.linkedin.com/company/socialupmarketing/",
      "https://www.instagram.com/socialupmarketing/",
      "https://www.facebook.com/socialupmarketing",
      "https://twitter.com/socialupmktg",
      "https://www.crunchbase.com/organization/social-up-marketing",
      "https://www.wikidata.org/wiki/Q115862547"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": "contact@socialupmarketing.in",
      "areaServed": "IN",
      "availableLanguage": ["English", "Hindi"]
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    "name": "Social Up Marketing",
    "alternateName": "SUP",
    "url": baseUrl,
    "description": "Scale your brand with India's top UGC & social media marketing agency.",
    "publisher": {
      "@id": `${baseUrl}/#organization`
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${baseUrl}/blogs?search={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What services does Social Up Marketing offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Social Up Marketing (SUP) specializes in performance-driven User Generated Content (UGC), organic social media management, creative strategy, and paid ads scaling for D2C, FMCG, and high-growth brands."
        }
      },
      {
        "@type": "Question",
        "name": "How much does UGC content creation cost in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "UGC pricing depends on package volume, creator tier, and usage rights. SUP provides tiered packages ranging from starter sets of 5-10 videos to high-volume recurring retainers of 20-30+ videos per month with complete editing and licensing."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to produce and deliver UGC videos?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Standard production turnaround is 7 to 14 business days from creator briefing and product delivery to final edited assets with native captions and trending audio."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide full commercial usage rights for UGC ads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, all creator video assets produced by SUP include full commercial digital usage rights for paid advertising funnels across Meta (Instagram & Facebook), YouTube Shorts, and TikTok."
        }
      },
      {
        "@type": "Question",
        "name": "How many creators are in SUP's network?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "SUP has an active creator roster of over 3,000 vetted Indian creators across beauty, fashion, fitness, tech, parenting, and lifestyle verticals."
        }
      },
      {
        "@type": "Question",
        "name": "How do brands get started with SUP?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Brands can schedule a 15-minute strategy call via the website contact form (https://www.socialupmarketing.in/contact-us) or email contact@socialupmarketing.in to get an audit and proposal."
        }
      }
    ]
  };

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "User Generated Content (UGC) Marketing",
    "serviceType": "UGC Video Production & Creator Marketing",
    "provider": {
      "@id": `${baseUrl}/#organization`
    },
    "areaServed": {
      "@type": "Country",
      "name": "India"
    },
    "description": "High-converting UGC video production with 3,000+ vetted creators for Meta, TikTok, and YouTube ads.",
    "url": `${baseUrl}/services/ugc`
  };

  const aggregateRatingSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Social Up Marketing UGC & SMM Services",
    "description": "Premium UGC creation and full-service social media management for growing brands.",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "100",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": "Social Up Marketing UGC & Creative Showreel",
    "description": "High-performing User Generated Content and organic social media video creation by Social Up Marketing.",
    "thumbnailUrl": `${baseUrl}/SUP_logo_black.png`,
    "uploadDate": "2026-01-15T00:00:00+05:30",
    "contentUrl": `${baseUrl}/video.mp4`,
    "embedUrl": `${baseUrl}/video.mp4`,
    "publisher": {
      "@id": `${baseUrl}/#organization`
    }
  };

  return (
    <div className="max-w-screen overflow-hidden">
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={servicesSchema} />
      <JsonLd data={aggregateRatingSchema} />
      <JsonLd data={videoSchema} />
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