"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";

import TextWithCross from "./small/TextWithCross";
import OverlappingImages from "./small/OverlappingImages";
import FloatingVideo from "./small/FloatingVideo";
import CustomVideo from "./small/CustomVideo";

import Magnetic from "./Animation/Magnetic";
import SwipeUp from "./Animation/SwipeUp";
import WipeLeft from "./Animation/WipeLeft";
import { motion, AnimatePresence } from "framer-motion";

const variants = {
  enter: (direction: number) => {
    return {
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      zIndex: 0,
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    };
  },
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

const MediaCarousel = ({
  mediaArray,
  defaultImg,
  defaultAlt,
  layout,
}: {
  mediaArray: any[];
  defaultImg: string;
  defaultAlt: string;
  layout?: "vertical" | "rectangle";
}) => {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isHovered, setIsHovered] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const items = (Array.isArray(mediaArray) ? mediaArray : mediaArray ? [mediaArray] : [])
    .map(item => {
      let normalized = typeof item === "string" ? { type: "image", src: item, thumbnail: "" } : { ...item };
      
      const isExternalVideo = normalized.src && (
        normalized.src.includes("vimeo.com") || 
        normalized.src.includes("youtube.com") || 
        normalized.src.includes("youtu.be")
      );

      if (isExternalVideo) {
        normalized.type = "video";
      }
      
      return normalized;
    });

  const displayItems =
    items.length > 0
      ? items
      : [{ src: defaultImg, alt: defaultAlt, type: "image", _id: "default" }];

  const index =
    ((page % displayItems.length) + displayItems.length) % displayItems.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  useEffect(() => {
    if (displayItems.length <= 1 || isHovered || isVideoPlaying) return;
    const interval = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(interval);
  }, [page, displayItems.length, isHovered, isVideoPlaying]);

  const current = displayItems[index];

  return (
    <div
      className={`w-32 relative overflow-hidden rounded-2xl bg-gray-50 mix-blend-normal group` + (layout === "rectangle" ? " aspect-square" : " aspect-[9/16]")}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}>
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidenceThreshold) {
              paginate(1);
            } else if (swipe > swipeConfidenceThreshold) {
              paginate(-1);
            }
          }}
          className={`absolute rounded-2xl overflow-hidden inset-0 cursor-grab active:cursor-grabbing` + (layout === "rectangle" ? " aspect-square" : " aspect-[9/16]")}>
          {current.type === "video" ? (
            <CustomVideo
              src={current.src}
              poster={current.thumbnail}
              className="w-full h-full"
              aspectRatio="aspect-auto"
              autoPlay={false}
              hideControls={true}
              onPlayingChange={setIsVideoPlaying}
            />
          ) : (
            <Image
              src={current.src || defaultImg}
              alt={current.alt || defaultAlt}
              fill
              className="object-cover pointer-events-none"
              draggable="false"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {displayItems.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              paginate(-1);
            }}
            className="absolute left-1 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-black/30 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-black/50 backdrop-blur-sm text-xs">
            &#10094;
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              paginate(1);
            }}
            className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-black/30 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-black/50 backdrop-blur-sm text-xs">
            &#10095;
          </button>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
            {displayItems.map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  index === i ? "bg-white scale-125" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const HomePage = ({
  data,
  globalBadgeText,
  globalBadges,
}: {
  data: any;
  globalBadgeText?: string;
  globalBadges?: any[];
}) => {
  return (
    <section className="max-h-svh w-full overflow-hidden relative">
      <div className="flex flex-col lg:flex-row items-center justify-between px-6 lg:px-12 min-h-[90vh]">
        
        {/* LEFT MEDIA - HIDDEN ON MOBILE */}
        <div className="hidden items-center justify-center gap-10 translate-x-5 translate-y-5 lg:flex-col lg:flex w-[20%]">
          <div className=" -translate-x-10">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.5,
              }}>
              <Magnetic>
                <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl transform lg:-rotate-6 shadow-lg bg-background">
                  <MediaCarousel
                    mediaArray={data.media1}
                    defaultImg="/images/homepage/first.png"
                    defaultAlt="Left Media"
                    layout={data.media1Layout || "vertical"}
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
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.5,
              }}>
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
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.5,
              }}>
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
        
        </div>

        {/* CENTER CONTENT */}
        <div className="w-full lg:w-[60%] px-6 sm:px-10 lg:px-0 flex flex-col mt-16 lg:mt-24 justify-center items-center text-center">
          <WipeLeft delay={0.2}>
            <div className="flex flex-wrap min-h-[2.5rem] items-center justify-center gap-3 sm:gap-4 w-full px-2 lg:px-4 py-2">
              <h3 className="font-Gilroy font-medium text-sm sm:text-base whitespace-nowrap flex items-center h-8 sm:h-10">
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
                  b.imageSrc && (
                    <Image
                      key={i}
                      src={b.imageSrc}
                      alt={b.imageAlt || "Badge Image"}
                      width={60}
                      height={40}
                      className="h-7 sm:h-9 w-auto object-contain shrink-0"
                    />
                  ),
              )}
            </div>
          </WipeLeft>

          <SwipeUp delay={0.2}>
            <h1 className="font-Gilroy font-bold leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              {data.titleLine1}{" "}
              <TextWithCross
                text={data.titleCrossWord}
                top={12}
                left={-2}
                className="font-normal"
              />
              <br />
              <span className="flex items-center justify-center gap-3 flex-wrap">
                {data.titleLine2Parts?.[0] || "Through"}
                <OverlappingImages items={data?.overlappingImages} />
                {data.titleLine2Parts?.[1] || "real"}
              </span>
              {data.titleLine2Parts?.[2] || "experiences"}
            </h1>
          </SwipeUp>

          <SwipeUp delay={0.2}>
            <p className="mt-6 text-xs sm:text-sm tracking-wide max-w-lg font-Gilroy text-center mx-auto opacity-80">
              {data.subtitle}
            </p>
          </SwipeUp>

          {/* MOBILE FLOATING MEDIA - BELOW TEXT */}
          <div className="lg:hidden flex justify-center items-center gap-6 mt-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 0.95, opacity: 1, rotate: -8 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <MediaCarousel
                mediaArray={data.media1}
                defaultImg="/images/homepage/first.png"
                defaultAlt="Mobile Work"
                layout={data.media1Layout || "vertical"}
              />
            </motion.div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 0.95, opacity: 1, rotate: 8 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <MediaCarousel
                mediaArray={data.media2}
                defaultImg="/images/homepage/second.png"
                defaultAlt="Mobile Work"
                layout={data.media2Layout || "vertical"}
              />
            </motion.div>
          </div>

          <WipeLeft delay={0.2}>
            <div
              className="flex justify-center items-center cursor-pointer group my-10"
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
          </WipeLeft>
        </div>

        {/* RIGHT MEDIA - HIDDEN ON MOBILE */}
          <div className="hidden items-center justify-center gap-10 -translate-x-5 translate-y-5 lg:flex-col lg:flex w-[20%]">
        <div className=" translate-x-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.8,
            }}>
            <Magnetic strength={0.12}>
              <div className="p-1 border border-primary-2/70 relative rounded-2xl transform lg:rotate-6 shadow-lg bg-background">
                <MediaCarousel
                  mediaArray={data.media2}
                  defaultImg="/images/homepage/second.png"
                  defaultAlt="Right Media"
                  layout={data.media2Layout || "vertical"}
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
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.8,
            }}>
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
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.8,
            }}>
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
        </div>
      </div>
    </section>
  );
};

export default HomePage;
