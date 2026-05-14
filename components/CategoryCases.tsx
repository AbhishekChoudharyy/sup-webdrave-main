"use client";

import React, { useState } from "react";
import TextWithCross from "./small/TextWithCross";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Scrollbar } from "swiper/modules";

import "swiper/css";
import "swiper/css/scrollbar";

type Category =
  | "Products Based"
  | "Food & Beverages"
  | "Electronics & Hardware"
  | "Jewellery"
  | "Clothing"
  | "Playarea"
  | "Gaming Apps/Communities"
  | "Travel & Tourism"
  | "Interior & Real Estate"
  | "Fintech"
  | "Miscellaneous";

const categories: Category[] = [
  "Products Based",
  "Food & Beverages",
  "Electronics & Hardware",
  "Jewellery",
  "Clothing",
  "Playarea",
  "Gaming Apps/Communities",
  "Travel & Tourism",
  "Interior & Real Estate",
  "Fintech",
  "Miscellaneous",
];

const logos: string[] = [
  "/images/category/1.png",
  "/images/category/2.png",
  "/images/category/2.png",
  "/images/category/2.png",
  "/images/category/3.png",
  "/images/category/3.png",
  "/images/category/4.png",
  "/images/category/5.png",
  "/images/category/5.png",
  "/images/category/6.png",
  "/images/category/7.png",
  "/images/category/7.png",
];

const CategoryCases = ({ caseStudies, sectionNumber = "01" }: { caseStudies: any[], sectionNumber?: string }) => {
  const availableCategories = React.useMemo(() => 
    categories.filter((cat) => caseStudies.some((c) => c.category === cat)),
    [caseStudies]
  );

  const [activeCategory, setActiveCategory] = useState<Category>(
    availableCategories[0] || "Products Based"
  );

  React.useEffect(() => {
    if (availableCategories.length > 0 && !availableCategories.includes(activeCategory)) {
      setActiveCategory(availableCategories[0]);
    }
  }, [availableCategories, activeCategory]);

  return (
    <section className="mt-20 md:mt-24 mb-12 md:mb-20 flex flex-col items-center px-4 md:px-6">
      {/* Header */}
      <div className="flex gap-1">
        <span className="font-HelveticaNowText text-xs text-primary">{sectionNumber}</span>
        <p className="font-Gilroy font-medium text-xl md:text-2xl text-foreground">
          Case Studies
        </p>
      </div>

      <h3 className="mt-3 text-center font-Gilroy font-bold text-3xl md:text-5xl lg:text-7xl text-foreground leading-tight">
        Browse{" "}
        <TextWithCross
          text="Case"
          top={24}
          left={-5}
          className="font-normal"
        />{" "}
        Studies by Category
      </h3>

      {/* Categories */}
      <div className="mt-8 md:mt-10  flex flex-wrap justify-center gap-2 md:gap-3 max-w-7xl">
        {availableCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 md:px-5 py-2 rounded-full border text-xs md:text-sm font-Gilroy transition-all
              ${
                activeCategory === cat
                  ? "bg-primary border-primary text-white"
                  : "border-primary hover:bg-primary/80 hover:border-primary"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Logo Slider */}
      <div className="mt-12 md:mt-20 w-full min-h-[140px]">
        {caseStudies?.filter(c => c.category === activeCategory).length > 0 ? (
          <Swiper
            modules={[Autoplay, Scrollbar]}
            loop={caseStudies.filter(c => c.category === activeCategory).length > 3}
            slidesPerView="auto"
            spaceBetween={32}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            speed={6000}
            className="pb-8 max-w-7xl"
          >
            {caseStudies
              .filter(c => c.category === activeCategory)
              .map((item, index) => (
                <SwiperSlide
                  key={item._id || index}
                  className="w-auto! flex justify-center"
                >
                  <Link 
                    href={`/case-studies/${item.slug}`} 
                    className="block w-20 h-10 md:w-32 md:h-16 flex items-center justify-center transition-opacity duration-300 hover:opacity-70 flex-shrink-0"
                  >
                    {item.logoSrc ? (
                      <div className="relative w-full h-full p-1">
                        <Image
                          src={item.logoSrc}
                          alt={item.brandName}
                          fill
                          sizes="(max-width: 768px) 80px, 120px"
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{item.brandName}</span>
                    )}
                  </Link>
                </SwiperSlide>
              ))}
          </Swiper>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 opacity-30 grayscale italic">
            <p className="text-sm font-medium">No brands featured in this category yet</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryCases;