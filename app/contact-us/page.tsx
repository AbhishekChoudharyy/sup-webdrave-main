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
  const title = content?.seo?.metaTitle || "Contact Us | SUP";
  const description = content?.seo?.metaDescription || "Get in touch with Social Up Marketing to scale your brand with high-performing UGC and organic social strategies.";
  const url = "https://www.socialupmarketing.in/contact-us";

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
  const [contactContent, marqueeLogos, faqsData, homepage] = await Promise.all([
    getContactContent(),
    getMarqueeLogos(),
    getFAQs("contact"),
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
        "name": "Contact Us",
        "item": `${baseUrl}/contact-us`
      }
    ]
  };

  const defaultFaqs = [
    {
      question: "What services do you offer?",
      answer: "We specialize in UGC content creation and social media marketing, helping brands grow through authentic content and performance-driven social strategies."
    },
    {
      question: "Who do you work with?",
      answer: "We work with brands of all sizes across various industries - from early-stage startups looking to build their social presence, to established companies aiming to scale their content strategy and audience engagement."
    },
    {
      question: "How long does it take to see results?",
      answer: "While timelines vary depending on your goals and current position, most clients start seeing meaningful engagement improvements within the first 30-60 days. Sustained growth typically builds over 3-6 months of consistent strategy execution."
    },
    {
      question: "Is your approach organic or paid?",
      answer: "We primarily focus on organic growth strategies through authentic content creation and community building. However, we can integrate paid amplification when it aligns with your goals and budget to accelerate results."
    },
    {
      question: "How do we get started?",
      answer: "Getting started is simple - fill out the contact form above or schedule a strategy call. We will discuss your brand, goals, and current challenges to create a customized plan that fits your needs."
    },
    {
      question: "Do you work with creators or influencers?",
      answer: "Yes! We have a network of 3K+ active creators across various niches. We match brands with the right creators to produce authentic, high-performing content that resonates with target audiences."
    }
  ];

  const rawFaqs = faqsData && faqsData.length > 0 ? faqsData : defaultFaqs;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": rawFaqs.map((faq: any) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="max-w-screen overflow-hidden">
        <JsonLd data={breadcrumbSchema} />
        <JsonLd data={faqSchema} />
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