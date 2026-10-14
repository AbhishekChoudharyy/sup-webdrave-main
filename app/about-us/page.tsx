import { AboutPage } from "@/components/AboutPage";
import { ContactUs } from "@/components/ContactUs";
import { Footer } from "@/components/Footer";
import Founders from "@/components/Founders";
import Journey from "@/components/Journey";
import Navbar from "@/components/navbar";
import BackgroundLines from "@/components/small/BackgroundLines";
import InfiniteLogos from "@/components/small/InfiniteLogos";
import Vision from "@/components/Vision";
import JsonLd from "@/components/SEO/JsonLd";
import React from "react";

import { getAboutContent, getTeamMembers, getMarqueeLogos, getHomepageContent } from "@/lib/content";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getAboutContent();
  const title = content?.seo?.metaTitle || "About Us | Social Up Marketing";
  const description = content?.seo?.metaDescription || "Learn about Social Up Marketing (SUP), India's leading UGC & social media marketing agency.";
  const url = "https://www.socialupmarketing.in/about-us";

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
    },
    twitter: {
      title,
      description,
    }
  };
}

export default async function Page() {
  const [aboutData, teamMembers, marqueeLogos, homepage] = await Promise.all([
    getAboutContent(),
    getTeamMembers(),
    getMarqueeLogos(),
    getHomepageContent(),
  ]);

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
        "name": "About Us",
        "item": `${baseUrl}/about-us`
      }
    ]
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <Navbar activePage="about" />

      <BackgroundLines>
          <AboutPage data={aboutData} />
      </BackgroundLines>
      
      <InfiniteLogos logosList={marqueeLogos} />

      <Founders data={aboutData.foundersSection} teamList={teamMembers} />

      {/* <Journey data={aboutData.journey} /> */}

      <Vision data={aboutData.vision} />

      <ContactUs sectionNumber="03" data={homepage?.contactUs} />

      <Footer data={homepage?.globalBadges} globalBadgeText={homepage?.globalBadgeText} footerData={homepage?.footer} />
    </>
  );
}
