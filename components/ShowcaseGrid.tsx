import React from 'react'
import BentoFlipCard from './small/BentoFlipCard';
import { getShowcase } from '@/lib/content';

const ShowcaseGrid = async () => {
  const showcaseData = await getShowcase();

  if (!showcaseData || showcaseData.length === 0) {
    return null;
  }

  return (
    <div className="pt-12 pb-20 px-4 sm:px-12 lg:px-20 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8 md:gap-10 lg:gap-12 items-start">
        {showcaseData.map((data: any, idx: number) => (
          <div key={idx} className="flex justify-center w-full">
            <BentoFlipCard 
              {...data} 
              accentColor={idx % 2 === 0 ? "#985AFF" : "#B6F65B"} 
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default ShowcaseGrid