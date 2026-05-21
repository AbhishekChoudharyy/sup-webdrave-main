import Navbar from '@/components/navbar';
import BackgroundLines from '@/components/small/BackgroundLines';
import InfiniteLogos from '@/components/small/InfiniteLogos';
import React from 'react';
import Testimonials from "@/components/Testimonials";
import StackCards from '@/components/Animation/StackCards';
import BlogList from '@/components/BlogList';
import { getHomepageContent, getMarqueeLogos, getTestimonials, getBlogs, getServices } from '@/lib/content';
import Services from '@/components/Services';

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const homepage = await getHomepageContent();
  return {
    title: homepage?.blogsSeo?.metaTitle || "Insights & Updates | SUP",
    description: homepage?.blogsSeo?.metaDescription || "Dive into our latest strategies, industry trends, and creative insights to help your brand grow authentically.",
    openGraph: {
      title: homepage?.blogsSeo?.metaTitle || "Insights & Updates | SUP",
      description: homepage?.blogsSeo?.metaDescription || "Dive into our latest strategies, industry trends, and creative insights to help your brand grow authentically.",
      images: [{ url: "/SUP_logo.png" }],
    },
    twitter: {
      title: homepage?.blogsSeo?.metaTitle || "Insights & Updates | SUP",
      description: homepage?.blogsSeo?.metaDescription || "Dive into our latest strategies, industry trends, and creative insights to help your brand grow authentically.",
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

  return (
    <div className='w-full overflow-x-hidden'>
      <Navbar activePage='blogs' />

      <BackgroundLines>
        <BlogList blogs={allBlogs} />
      </BackgroundLines>

      <InfiniteLogos logosList={marqueeLogos} />
      
      <Services sectionNumber="01" data={homepage?.services} services={services} />

      <Testimonials sectionNumber="02" data={homepage?.testimonials} testimonialsList={testimonials} />

      <StackCards sectionNumber="03" data={homepage} />
    </div>
  );
}
