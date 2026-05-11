import Navbar from '@/components/navbar';
import BackgroundLines from '@/components/small/BackgroundLines';
import InfiniteLogos from '@/components/small/InfiniteLogos';
import React from 'react';
import Testimonials from "@/components/Testimonials";
import StackCards from '@/components/Animation/StackCards';
import BlogList from '@/components/BlogList';
import { getHomepageContent, getMarqueeLogos, getTestimonials, getBlogs, getServices } from '@/lib/content';
import Services from '@/components/Services';

export const metadata = {
  title: "Insights & Updates | SUP Webdrave",
  description: "Dive into our latest strategies, industry trends, and creative insights to help your brand grow authentically.",
};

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
