"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";

import TextWithCross from "./small/TextWithCross";
import OverlappingImages from "./small/OverlappingImages";
import FloatingVideo from "./small/FloatingVideo";
import CustomVideo from "./small/CustomVideo";

import Magnetic from "./Animation/Magnetic";
import { motion, AnimatePresence } from "framer-motion";
import MediaCarousel from "./small/MediaCarousel";

const HomePage = ({
  data,
  globalBadgeText,
  globalBadges,
}: {
  data: any;
  globalBadgeText?: string;
  globalBadges?: any[];
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: [0.22, 1, 0.36, 1] as const
      }
    }
  };

  const mediaVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1] as const
      }
    }
  };

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-[100dvh] lg:max-h-svh w-full lg:overflow-hidden overflow-x-hidden relative"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-12 min-h-[100dvh] lg:min-h-[90vh]">

        {/* LEFT MEDIA - HIDDEN ON MOBILE */}
        <motion.div
          variants={mediaVariants}
          className="hidden items-center justify-center gap-10 translate-x-5 translate-y-5 lg:flex-col lg:flex w-[20%]">
          <div className=" -translate-x-10">
            <motion.div
              variants={mediaVariants}>
              <Magnetic>
                <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl transform lg:-rotate-6 shadow-lg bg-background">
                  <MediaCarousel
                    mediaArray={data.media1}
                    defaultImg="/images/homepage/first.png"
                    defaultAlt="Left Media"
                    layout={data.media1Layout || "vertical"}
                    priority={true}
                  />
                  {/* Decorative SVG */}
                  <div className="absolute top-10 -left-6">
                    <svg width="35" height="34" viewBox="0 0 35 34" fill="none">
                      <g filter="url(#filter0_f_left)">
                        <path
                          d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z"
                          fill="var(--color-primary)"
                        />
                      </g>
                      <defs>
                        <filter
                          id="filter0_f_left"
                          x="0"
                          y="0"
                          width="34.9751"
                          height="33.3732"
                          filterUnits="userSpaceOnUse">
                          <feGaussianBlur stdDeviation="2" />
                        </filter>
                      </defs>
                    </svg>
                  </div>
                </div>
              </Magnetic>
            </motion.div>
          </div>
          <div className="flex gap-10">
            <div className="translate-x-5">
              <motion.div
                variants={mediaVariants}>
                <Magnetic>
                  <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl transform lg:-rotate-6 shadow-lg bg-background">
                    <MediaCarousel
                      mediaArray={data.media3}
                      defaultImg="/images/homepage/first.png"
                      defaultAlt="Left Media"
                      layout={data.media3Layout || "rectangle"}
                    />
                    {/* Decorative SVG */}
                    <div className="absolute top-10 -left-6">
                      <svg width="35" height="34" viewBox="0 0 35 34" fill="none">
                        <g filter="url(#filter0_f_left)">
                          <path
                            d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z"
                            fill="var(--color-primary)"
                          />
                        </g>
                        <defs>
                          <filter
                            id="filter0_f_left"
                            x="0"
                            y="0"
                            width="34.9751"
                            height="33.3732"
                            filterUnits="userSpaceOnUse">
                            <feGaussianBlur stdDeviation="2" />
                          </filter>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </Magnetic>
              </motion.div>
            </div>
            <div className="translate-x-5">
              <motion.div
                variants={mediaVariants}>
                <Magnetic>
                  <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl transform lg:-rotate-6 shadow-lg bg-background">
                    <MediaCarousel
                      mediaArray={data.media5}
                      defaultImg="/images/homepage/second.png"
                      defaultAlt="Left Media"
                      layout={data.media5Layout || "rectangle"}
                    />
                    {/* Decorative SVG */}
                    <div className="absolute top-10 -left-6">
                      <svg width="35" height="34" viewBox="0 0 35 34" fill="none">
                        <g filter="url(#filter0_f_left)">
                          <path
                            d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z"
                            fill="var(--color-primary)"
                          />
                        </g>
                        <defs>
                          <filter
                            id="filter0_f_left"
                            x="0"
                            y="0"
                            width="34.9751"
                            height="33.3732"
                            filterUnits="userSpaceOnUse">
                            <feGaussianBlur stdDeviation="2" />
                          </filter>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </Magnetic>
              </motion.div>
            </div>
          </div>

        </motion.div>

        {/* CENTER CONTENT */}
        <motion.div
          variants={mediaVariants}
          className="w-full lg:w-[60%] px-2 sm:px-10 lg:px-0 flex flex-col mt-20 sm:mt-24 lg:mt-32 justify-center items-center text-center">
          <motion.div variants={itemVariants}>
            <div className="flex flex-wrap min-h-[2.5rem] items-center justify-center gap-3 sm:gap-4 w-full px-2 lg:px-4 py-2 mb-4 lg:mb-6">
              <h3 className="font-Gilroy font-medium text-[10px] sm:text-base whitespace-nowrap flex items-center h-6 sm:h-10">
                {globalBadgeText || data?.badge || "Experts in"}
              </h3>
              {(globalBadges && globalBadges.length > 0
                ? globalBadges.slice(0, 4)
                : [
                  {
                    imageSrc: data?.badgeImageSrc || "/images/metaLogo.png",
                    imageAlt: data?.badgeImageAlt || "Meta",
                  },
                ]
              ).map(
                (b: any, i: number) =>
                  b.imageSrc && b.imageSrc !== "" && (
                    <Image
                      key={i}
                      src={b.imageSrc}
                      alt={b.imageAlt || "Badge Image"}
                      width={60}
                      height={40}
                      className="h-5 sm:h-9 w-auto object-contain shrink-0"
                    />
                  ),
              )}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h1 className="font-Gilroy font-bold text-[1.5rem] xs:text-[1.75rem] sm:text-4xl md:text-5xl text-center lg:text-7xl lg:leading-20">
              {data.titleLine1}{" "}
              <TextWithCross
                text={data.titleCrossWord}
                top={12}
                left={-2}
                className="font-normal"
              />
              <br />
              <span className="flex items-center justify-center gap-1.5 sm:gap-3">
                {data.titleLine2Parts?.[0] || "Through"}
                <OverlappingImages items={data?.overlappingImages} />
                {data.titleLine2Parts?.[1] || "real"}
              </span>
              {data.titleLine2Parts?.[2] || "experiences"}
            </h1>
          </motion.div>

          <motion.div variants={itemVariants}>
            <p className="mt-6 text-sm sm:text-base tracking-wide max-w-lg font-Gilroy text-center mx-auto opacity-80">
              {data.subtitle}
            </p>
          </motion.div>

          {/* MOBILE FLOATING MEDIA - BELOW TEXT */}
          <div className="lg:hidden flex justify-center items-center gap-3 sm:gap-6 mt-8 sm:mt-16 px-2 max-w-full">
            <motion.div
              variants={mediaVariants}
            >
              <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl -rotate-6 shadow-lg bg-background max-w-[140px] sm:max-w-none">
                <MediaCarousel
                  mediaArray={data.media1}
                  defaultImg="/images/homepage/first.png"
                  defaultAlt="Mobile Work"
                  layout={data.media1Layout || "vertical"}
                  priority={true}
                />
              </div>
            </motion.div>
            <motion.div
              variants={mediaVariants}
            >
              <div className="p-1 border border-primary-2/70 relative rounded-2xl rotate-6 shadow-lg bg-background max-w-[140px] sm:max-w-none">
                <MediaCarousel
                  mediaArray={data.media2}
                  defaultImg="/images/homepage/second.png"
                  defaultAlt="Mobile Work"
                  layout={data.media2Layout || "vertical"}
                  priority={true}
                />
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants}>
            <div
              className="flex justify-center items-center cursor-pointer group mt-8 sm:mt-16 mb-6 sm:mb-10"
              onClick={() =>
                (window.location.href = data.ctaLink || "/contact-us")
              }>
              <button className="p-3 group-hover:text-foreground group-hover:bg-primary px-8 capitalize font-Gilroy tracking-wide text-xs rounded-full bg-foreground text-background transform transition duration-500 ease-in-out ">
                {data.ctaText}
              </button>
              <div className=" bg-primary group-hover:bg-foreground group-hover:stroke-white group-hover:rotate-45 rounded-full flex justify-center items-center h-10 w-10 transform transition duration-500 ease-in-out z-10">
                <svg
                  width="35"
                  height="34"
                  viewBox="0 0 35 34"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M14.4277 10.9598L23.0305 10.9598L23.0305 19.5441"
                    className=" stroke-black group-hover:stroke-white"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10.9839 22.9813L22.9101 11.0807"
                    className=" stroke-black group-hover:stroke-white"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT MEDIA - HIDDEN ON MOBILE */}
        <motion.div
          variants={mediaVariants}
          className="hidden items-center justify-center gap-10 -translate-x-5 translate-y-5 lg:flex-col lg:flex w-[20%]">
          <div className=" translate-x-10">
            <motion.div
              variants={mediaVariants}>
              <Magnetic strength={0.12}>
                <div className="p-1 border border-primary-2/70 relative rounded-2xl transform lg:rotate-6 shadow-lg bg-background">
                  <MediaCarousel
                    mediaArray={data.media2}
                    defaultImg="/images/homepage/second.png"
                    defaultAlt="Right Media"
                    layout={data.media2Layout || "vertical"}
                    priority={true}
                  />
                  {/* Decorative SVG */}
                  <div className="absolute top-10 -right-6 scale-x-[-1]">
                    <svg width="35" height="34" viewBox="0 0 35 34" fill="none">
                      <g filter="url(#filter0_f_right)">
                        <path
                          d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z"
                          fill="var(--color-primary)"
                        />
                      </g>
                      <defs>
                        <filter
                          id="filter0_f_right"
                          x="0"
                          y="0"
                          width="34.9751"
                          height="33.3732"
                          filterUnits="userSpaceOnUse">
                          <feGaussianBlur stdDeviation="2" />
                        </filter>
                      </defs>
                    </svg>
                  </div>
                </div>
              </Magnetic>
            </motion.div>
          </div>
          <div className="flex gap-10">


            <div className=" ">
              <motion.div
                variants={mediaVariants}>
                <Magnetic strength={0.12}>
                  <div className="p-1 border border-primary-2/70 relative rounded-2xl transform lg:rotate-6 shadow-lg bg-background">
                    <MediaCarousel
                      mediaArray={data.media4}
                      defaultImg="/images/homepage/fourth.png"
                      defaultAlt="Right Media"
                      layout={data.media4Layout || "rectangle"}
                    />
                    {/* Decorative SVG */}
                    <div className="absolute top-10 -right-6 scale-x-[-1]">
                      <svg width="35" height="34" viewBox="0 0 35 34" fill="none">
                        <g filter="url(#filter0_f_right)">
                          <path
                            d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z"
                            fill="var(--color-primary)"
                          />
                        </g>
                        <defs>
                          <filter
                            id="filter0_f_right"
                            x="0"
                            y="0"
                            width="34.9751"
                            height="33.3732"
                            filterUnits="userSpaceOnUse">
                            <feGaussianBlur stdDeviation="2" />
                          </filter>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </Magnetic>
              </motion.div>
            </div>
            <div className=" ">
              <motion.div
                variants={mediaVariants}>
                <Magnetic strength={0.12}>
                  <div className="p-1 border border-primary-2/70 relative rounded-2xl transform lg:rotate-6 shadow-lg bg-background">
                    <MediaCarousel
                      mediaArray={data.media6}
                      defaultImg="/images/homepage/fourth.png"
                      defaultAlt="Right Media"
                      layout={data.media6Layout || "rectangle"}
                    />
                    {/* Decorative SVG */}
                    <div className="absolute top-10 -right-6 scale-x-[-1]">
                      <svg width="35" height="34" viewBox="0 0 35 34" fill="none">
                        <g filter="url(#filter0_f_right)">
                          <path
                            d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z"
                            fill="var(--color-primary)"
                          />
                        </g>
                        <defs>
                          <filter
                            id="filter0_f_right"
                            x="0"
                            y="0"
                            width="34.9751"
                            height="33.3732"
                            filterUnits="userSpaceOnUse">
                            <feGaussianBlur stdDeviation="2" />
                          </filter>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </Magnetic>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HomePage;
