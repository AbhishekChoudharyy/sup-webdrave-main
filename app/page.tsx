import BackgroundLines from "@/components/small/BackgroundLines";
import HomePage from "@/components/HomePage";
import Navbar from "@/components/navbar";
import { Stats } from "@/components/stats";
import InfiniteLogos from "@/components/small/InfiniteLogos";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import StackCards from "@/components/Animation/StackCards";
import JsonLd from "@/components/SEO/JsonLd";

import { 
  getHomepageContent, 
  getServices, 
  getCaseStudies, 
  getTestimonials, 
  getMarqueeLogos 
} from "@/lib/content";
import { Metadata } from "next";
import ShowcaseGrid from "@/components/ShowcaseGrid";
import { WorldMapDemo } from "@/components/small/world-map-demo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomepageContent();
  return {
    title: content?.seo?.metaTitle || "SUP | Social Media Marketing Agency",
    description: content?.seo?.metaDescription || "We help brands grow through authentic UGC and social media strategies.",
    openGraph: {
      title: content?.seo?.metaTitle,
      description: content?.seo?.metaDescription,
    },
    twitter: {
      title: content?.seo?.metaTitle,
      description: content?.seo?.metaDescription,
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
    "name": "SUP Webdrave",
    "url": "https://supwebdrave.com",
    "logo": "https://supwebdrave.com/images/metaLogo.png",
    "sameAs": [
      "https://www.instagram.com/",
      "https://www.linkedin.com/"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "SUP Webdrave",
    "url": "https://supwebdrave.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://supwebdrave.com/search?q={search_term_string}",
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
      <ShowcaseGrid />
      <Stats data={homepage?.stats} />
      <InfiniteLogos logosList={marqueeLogos} />
      <Services data={homepage?.services} services={services} />
      <CaseStudies data={homepage?.caseStudies} caseStudies={caseStudies} />
      <Testimonials data={homepage?.testimonials} testimonialsList={testimonials} />
      <WorldMapDemo />
      <StackCards data={homepage} />
    </div>
  );
}