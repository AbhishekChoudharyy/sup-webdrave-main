import Navbar from '@/components/navbar';
import BackgroundLines from '@/components/small/BackgroundLines';
import InfiniteLogos from '@/components/small/InfiniteLogos';
import React from 'react';
import Testimonials from "@/components/Testimonials";
import StackCards from '@/components/Animation/StackCards';
import BlogList from '@/components/BlogList';
import JsonLd from "@/components/SEO/JsonLd";
import { getHomepageContent, getMarqueeLogos, getTestimonials, getBlogs, getServices } from '@/lib/content';
import Services from '@/components/Services';
import { Footer } from "@/components/Footer";

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const homepage = await getHomepageContent();
  const url = "https://www.socialupmarketing.in/blogs";
  const title = homepage?.blogsSeo?.metaTitle || "Social Up Marketing Blogs | Insights & UGC Strategies - SUP";
  const description = homepage?.blogsSeo?.metaDescription || "Explore the official Social Up Marketing (SUP) blog for actionable UGC strategies, creator playbooks, social media management trends, and performance creative insights.";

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
      images: [{ url: "/SUP_logo.png" }],
    },
    twitter: {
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

export default async function Page() {
  const [homepage, testimonials, marqueeLogos, services, allBlogs] = await Promise.all([
    getHomepageContent(),
    getTestimonials(),
    getMarqueeLogos(),
    getServices(),
    getBlogs(),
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
        "name": "Social Up Marketing Blogs",
        "item": `${baseUrl}/blogs`
      }
    ]
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Social Up Marketing Blog Articles",
    "description": "Latest marketing articles, UGC playbooks, and brand strategy guides from Social Up Marketing.",
    "numberOfItems": (allBlogs || []).length,
    "itemListElement": (allBlogs || []).map((blog: any, index: number) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": blog.title,
      "url": `${baseUrl}/blogs/${blog.slug}`
    }))
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Social Up Marketing Blogs & Insights",
    "description": "Explore authentic UGC marketing strategies, social media trends, and creator playbooks from Social Up Marketing (SUP).",
    "url": `${baseUrl}/blogs`,
    "mainEntity": itemListSchema,
    "publisher": {
      "@type": "Organization",
      "name": "Social Up Marketing",
      "url": baseUrl
    }
  };

  return (
    <div className='w-full overflow-x-hidden'>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={collectionSchema} />
      <JsonLd data={itemListSchema} />
      <Navbar activePage='blogs' />

      <BackgroundLines>
        <BlogList blogs={allBlogs} />
      </BackgroundLines>

      <InfiniteLogos logosList={marqueeLogos} />
      
      <Services sectionNumber="01" data={homepage?.services} services={services} />

      <Testimonials sectionNumber="02" data={homepage?.testimonials} testimonialsList={testimonials} />

      <StackCards sectionNumber="03" data={homepage} />

      <Footer data={homepage?.globalBadges} globalBadgeText={homepage?.globalBadgeText} footerData={homepage?.footer} />
    </div>
  );
}
