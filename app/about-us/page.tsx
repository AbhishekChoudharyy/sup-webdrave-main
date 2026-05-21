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
  return {
    title: content?.seo?.metaTitle || "About Us",
    description: content?.seo?.metaDescription || "Learn about the team behind SUP Webdrave.",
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

export default async function Page() {
  const [aboutData, teamMembers, marqueeLogos, homepage] = await Promise.all([
    getAboutContent(),
    getTeamMembers(),
    getMarqueeLogos(),
    getHomepageContent(),
  ]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://socialupmarketing.in"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About Us",
        "item": "https://socialupmarketing.in/about-us"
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
