import CaseStudies from '@/components/CaseStudies';
import JsonLd from "@/components/SEO/JsonLd";
import AboutBrand from '@/components/CaseStudyDetail/AboutBrand';
import CampaignObjective from '@/components/CaseStudyDetail/CampaignObjective';
import Hero from '@/components/CaseStudyDetail/Hero';
import Results from '@/components/CaseStudyDetail/Results';
import WhatWeDid from '@/components/CaseStudyDetail/WhatWeDid';
import { ContactUs } from '@/components/ContactUs';
import { Footer } from '@/components/Footer';
import Navbar from '@/components/navbar';
import BackgroundLines from '@/components/small/BackgroundLines';
import InfiniteLogos from '@/components/small/InfiniteLogos';
import React from 'react';
import { getCaseStudyBySlug, getMarqueeLogos, getCaseStudies, getHomepageContent } from '@/lib/content';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: { case_name: string };
}): Promise<Metadata> {
  const { case_name } = await params;
  const caseStudy = await getCaseStudyBySlug(case_name);
  if (!caseStudy) return { title: "Case Study Not Found" };

  const url = `https://www.socialupmarketing.in/case-studies/${caseStudy.slug}`;
  const title = caseStudy.seo?.metaTitle || `${caseStudy.brandName} - Case Study`;
  const description = caseStudy.seo?.metaDescription || caseStudy.description;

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
      images: caseStudy.imageSrc ? [{ url: caseStudy.imageSrc }] : [{ url: "/SUP_logo.png" }],
    },
    twitter: {
      title,
      description,
      images: caseStudy.imageSrc ? [caseStudy.imageSrc] : ["/SUP_logo.png"],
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
  params: { case_name: string };
}) {
  const { case_name } = await params;
  const [caseStudy, marqueeLogos, allCases, homepage] = await Promise.all([
    getCaseStudyBySlug(case_name),
    getMarqueeLogos(),
    getCaseStudies(),
    getHomepageContent(),
  ]);

  if (!caseStudy) {
    notFound();
  }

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
        "name": "Case Studies",
        "item": `${baseUrl}#case-studies`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": caseStudy.brandName,
        "item": `${baseUrl}/case-studies/${caseStudy.slug}`
      }
    ]
  };

  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": `${caseStudy.brandName} - Social Growth & UGC Case Study`,
    "description": caseStudy.description || caseStudy.aboutBrand,
    "creator": {
      "@type": "Organization",
      "name": "Social Up Marketing",
      "url": baseUrl
    },
    "url": `${baseUrl}/case-studies/${caseStudy.slug}`
  };

  return (
    <div className="max-w-screen overflow-hidden">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={creativeWorkSchema} />
      <Navbar activePage="case-studies" />

      <BackgroundLines>
        <Hero
          brandtype={caseStudy.title || ""}
          brandName={caseStudy.brandName || ""}
          serviceName={caseStudy.serviceName || ""}
          description={caseStudy.description || ""}
          images={caseStudy.images || []}
          card1={caseStudy.card1 || ""}
          card1Number={caseStudy.card1Number || ""}
          card2={caseStudy.card2 || ""}
          card2Number={caseStudy.card2Number || ""}
          card3={caseStudy.card3 || ""}
          card3Number={caseStudy.card3Number || ""}
          card4={caseStudy.card4 || ""}
          card4Number={caseStudy.card4Number || ""}
        />
      </BackgroundLines>

      <InfiniteLogos logosList={marqueeLogos} />

      <AboutBrand aboutBrand={caseStudy.aboutBrand || ""} />

      <CampaignObjective campaignObjective={caseStudy.campaignObjective || ""} />

      <WhatWeDid whatWeDid={caseStudy.whatWeDid || ""} images={caseStudy.images || []} />

      <Results
        results={caseStudy.results || ""}
        resultscard1={caseStudy.resultscard1 || ""}
        resultscard1Number={caseStudy.resultscard1Number || ""}
        resultscard2={caseStudy.resultscard2 || ""}
        resultscard2Number={caseStudy.resultscard2Number || ""}
      />

      <CaseStudies data={{ sectionLabel: "More Case Studies", sectionNumber: "05" }} caseStudies={allCases} />

      <ContactUs sectionNumber="06" data={homepage?.contactUs} />

      <Footer data={homepage?.globalBadges} globalBadgeText={homepage?.globalBadgeText} footerData={homepage?.footer} />
    </div>
  );
}