import CategoryCases from '@/components/CategoryCases'
import CaseStudyPage from '@/components/CaseStudyPage'
import Navbar from '@/components/navbar'
import BackgroundLines from '@/components/small/BackgroundLines'
import InfiniteLogos from '@/components/small/InfiniteLogos'
import React from 'react'
import Testimonials from "@/components/Testimonials";
import StackCards from '@/components/Animation/StackCards'
import { getHomepageContent, getMarqueeLogos, getTestimonials, getCaseStudies } from '@/lib/content'

import { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const homepage = await getHomepageContent();
  return {
    title: homepage?.caseStudiesSeo?.metaTitle || "Success Stories & Case Studies | SUP",
    description: homepage?.caseStudiesSeo?.metaDescription || "Read how we partner with brands to scale their social presence and deliver high-performance UGC.",
    openGraph: {
      title: homepage?.caseStudiesSeo?.metaTitle || "Success Stories & Case Studies | SUP",
      description: homepage?.caseStudiesSeo?.metaDescription || "Read how we partner with brands to scale their social presence and deliver high-performance UGC.",
    },
    twitter: {
      title: homepage?.caseStudiesSeo?.metaTitle || "Success Stories & Case Studies | SUP",
      description: homepage?.caseStudiesSeo?.metaDescription || "Read how we partner with brands to scale their social presence and deliver high-performance UGC.",
    }
  };
}

async function page() {
    const [homepage, testimonials, marqueeLogos, allCases] = await Promise.all([
      getHomepageContent(),
      getTestimonials(),
      getMarqueeLogos(),
      getCaseStudies(),
    ]);
  return (
    <div className='w-full overflow-hidden'>
        
        <Navbar activePage='case-studies' />

        
        <BackgroundLines>
            <CaseStudyPage caseStudies={allCases} />
            <div className="h-12 sm:h-20" />
        </BackgroundLines>

        <InfiniteLogos logosList={marqueeLogos}  />

        <CategoryCases sectionNumber="01" caseStudies={allCases} />

      <Testimonials sectionNumber="02" data={homepage?.testimonials} testimonialsList={testimonials} />

        <StackCards data={homepage} sectionNumber="03" />
    </div>
  )
}

export default page