import { ContactUs } from '@/components/ContactUs'
import { Faqs } from '@/components/Faq'
import { Footer } from '@/components/Footer'
import Navbar from '@/components/navbar'
import InfiniteLogos from '@/components/small/InfiniteLogos'
import JsonLd from "@/components/SEO/JsonLd";
import React from 'react'

import { getContactContent, getMarqueeLogos, getFAQs, getHomepageContent } from '@/lib/content'
import { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContactContent();
  return {
    title: content?.seo?.metaTitle || "Contact Us",
    description: content?.seo?.metaDescription || "Get in touch with our team.",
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
  const [contactContent, marqueeLogos, faqsData, homepage] = await Promise.all([
    getContactContent(),
    getMarqueeLogos(),
    getFAQs("contact"),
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
        "name": "Contact Us",
        "item": "https://socialupmarketing.in/contact-us"
      }
    ]
  };

  return (
    <div className="max-w-screen overflow-hidden">
        <JsonLd data={breadcrumbSchema} />
        <Navbar activePage="contact" />

        <div className="pt-16 lg:pt-24">
          <ContactUs data={contactContent} sectionNumber="01" />
        </div>

        <div className="py-10">
          <InfiniteLogos logosList={marqueeLogos} />
        </div>

        <Faqs faqsList={faqsData} />

        <Footer data={homepage?.globalBadges} globalBadgeText={homepage?.globalBadgeText} footerData={homepage?.footer} />
    </div>
  )
}