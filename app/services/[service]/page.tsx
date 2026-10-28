import StackCards from "@/components/Animation/StackCards";
import JsonLd from "@/components/SEO/JsonLd";
import CategoryCases from "@/components/CategoryCases";
import Navbar from "@/components/navbar";
import HeroService from "@/components/services/HeroService";
import BackgroundLines from "@/components/small/BackgroundLines";
import InfiniteLogos from "@/components/small/InfiniteLogos";
import { getServiceBySlug, getMarqueeLogos, getCaseStudies, getHowWeWork, getHomepageContent } from "@/lib/content";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import ServiceTextSection from "@/components/small/ServiceTextSection";
import ServiceReelGrid from "@/components/small/ServiceReelGrid";
import ZigZagTimeline from "@/components/Animation/ZigZagTimeline";

export interface TimelineStep {
    step: string;
    title: string;
    description: string;
}

const processSteps: TimelineStep[] = [
  {
    step: "01",
    title: "Research",
    description:
      "Understanding trends and audience insights to lay the foundation for an impactful strategy.",
  },
  {
    step: "02",
    title: "Branding",
    description:
      "Building the identity and voice that resonates with your audience and sets you apart.",
  },
  {
    step: "03",
    title: "Content Strategy",
    description:
      "Planning engaging social media content that tells your story and drives meaningful engagement.",
  },
  {
    step: "04",
    title: "Growth",
    description:
      "Scaling reach and conversions through data-driven optimization and authentic connections.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: { service: string };
}): Promise<Metadata> {
  const { service } = await params;
  const serviceData = await getServiceBySlug(service);
  if (!serviceData) return { title: "Service Not Found" };

  const url = `https://www.socialupmarketing.in/services/${serviceData.slug}`;
  const title = serviceData.seo?.metaTitle || serviceData.name;
  const description = serviceData.seo?.metaDescription || serviceData.description;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      images: serviceData.imageSrc ? [{ url: serviceData.imageSrc }] : [{ url: "/SUP_logo.png" }],
    },
    twitter: {
      title,
      description,
      images: serviceData.imageSrc ? [serviceData.imageSrc] : ["/SUP_logo.png"],
    },
    icons: {
      icon: "/SUP_logo_black.png",
      shortcut: "/SUP_logo_black.png",
      apple: "/SUP_logo_black.png",
    }
  };
}

export default async function Page({
  params,
}: {
  params: { service: string };
}) {
  const { service } = await params;
  const [homepage, serviceData, marqueeLogos, caseStudies, howWeWorkSteps] = await Promise.all([
    getHomepageContent(),
    getServiceBySlug(service),
    getMarqueeLogos(),
    getCaseStudies(),
    getHowWeWork(),
  ]);
  if (!serviceData) notFound();
  
  const baseUrl = "https://www.socialupmarketing.in";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": `${baseUrl}#services`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": serviceData.name,
        "item": `${baseUrl}/services/${serviceData.slug}`
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceData.name,
    "description": serviceData.description,
    "provider": {
      "@type": "Organization",
      "name": "Social Up Marketing",
      "url": baseUrl
    },
    "areaServed": {
      "@type": "Country",
      "name": "India"
    },
    "url": `${baseUrl}/services/${serviceData.slug}`
  };

  const filteredCaseStudies = caseStudies.filter((cs: any) => {
    const csSvc = (cs.serviceName || "").toLowerCase();
    const reqSvc = service.toLowerCase();
    return csSvc === reqSvc || 
      ((reqSvc === "social-media-marketing" || reqSvc === "smm") && (csSvc === "smm" || csSvc === "social-media-marketing"));
  });

  return (
    <div className="max-w-screen overflow-hidden">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <Navbar activePage="services" />
      <BackgroundLines>
        {/* Hero Section - Dynamic */}
        <HeroService service={serviceData} />
      </BackgroundLines>
      <InfiniteLogos logosList={marqueeLogos} />

{serviceData.reelGrid && serviceData.reelGrid.length > 0 && (
  <ServiceReelGrid 
    sectionNumber="01" 
    media={serviceData.reelGrid} 
    title1={serviceData.reelGridTitleLine1}
    titleCross={serviceData.reelGridTitleCrossWord}
    label={serviceData.reelGridLabel}
  />
)}

      <ServiceTextSection serviceData={serviceData} />

      <ZigZagTimeline steps={howWeWorkSteps?.length ? howWeWorkSteps : processSteps} />

      <CategoryCases caseStudies={filteredCaseStudies} />

      <StackCards data={homepage} />
    </div>
  );
}
