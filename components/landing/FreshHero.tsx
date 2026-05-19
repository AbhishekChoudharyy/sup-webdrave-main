"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Small components
import Magnetic from "../Animation/Magnetic";
import TextWithCross from "../small/TextWithCross";
import OverlappingImages from "../small/OverlappingImages";
import BackgroundLines from "../small/BackgroundLines";
import CustomVideo from "../small/CustomVideo";

/* ------------------ VARIANTS ------------------ */

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    zIndex: 0
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 100 : -100,
    opacity: 0
  })
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

/* ------------------ MEDIA CAROUSEL ------------------ */

const MediaCarousel = ({ 
  mediaArray, 
  defaultImg, 
  defaultAlt, 
  displayMode = "vertical",
  autoPlay = false,
  hideControls = false,
  priority = false,
}: { 
  mediaArray: any[], 
  defaultImg: string, 
  defaultAlt: string,
  displayMode?: "vertical" | "square",
  autoPlay?: boolean,
  hideControls?: boolean,
  priority?: boolean;
}) => {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isHovered, setIsHovered] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const items = (Array.isArray(mediaArray) ? mediaArray : (mediaArray ? [mediaArray] : []))
    .map(item => {
      let normalized = typeof item === "string" ? { type: "image", src: item } : { ...item };
      
      const isExternalVideo = normalized.src && (
        normalized.src.includes("vimeo.com") || 
        normalized.src.includes("youtube.com") || 
        normalized.src.includes("youtu.be")
      );

      if (isExternalVideo) {
        normalized.type = "video";
      }
      
      return { ...normalized, thumbnail: normalized.thumbnail || "" };
    });
  const displayItems = items.length > 0 ? items : [{ src: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop", alt: defaultAlt, type: "image", _id: "default" }];

  const index = ((page % displayItems.length) + displayItems.length) % displayItems.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  useEffect(() => {
    if (displayItems.length <= 1 || isHovered || !autoPlay || isVideoPlaying) return;
    const interval = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(interval);
  }, [page, displayItems.length, isHovered, autoPlay, isVideoPlaying]);

  const current = displayItems[index];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gray-50 mix-blend-normal group border border-slate-100 shadow-sm transition-all duration-500 ${
        displayMode === "square" ? "w-32 h-32 lg:w-40 lg:h-40" : "w-24 lg:w-32 aspect-[9/16]"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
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
            opacity: { duration: 0.2 }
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
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          {current.type === "video" ? (
            <CustomVideo
              src={current.src}
              poster={current.thumbnail}
              className="w-full h-full"
              aspectRatio="aspect-auto"
              autoPlay={autoPlay}
              hideControls={hideControls}
              onPlayingChange={setIsVideoPlaying}
            />
          ) : (
            <Image
              src={current.src || defaultImg}
              alt={current.alt || defaultAlt}
              fill
              sizes="(max-width: 1024px) 128px, 160px"
              className="object-cover pointer-events-none"
              draggable="false"
              priority={priority}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {displayItems.length > 1 && !hideControls && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); paginate(-1); }}
            className="absolute left-1 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-black/30 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-black/50 backdrop-blur-sm text-xs"
          >
            &#10094;
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); paginate(1); }}
            className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-black/30 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-black/50 backdrop-blur-sm text-xs"
          >
            &#10095;
          </button>
        </>
      )}
    </div>
  );
};

/* ------------------ FRESH HERO (HOMEPAGE MIRROR) ------------------ */

interface FreshHeroProps {
  data?: any;
  titleLine1?: string;
  titleCrossWord?: string;
  titleLine2Parts?: string[];
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  globalBadgeText?: string;
  globalBadges?: any[];
  media1?: any[];
  media1Mode?: "vertical" | "square";
  media2?: any[];
  media2Mode?: "vertical" | "square";
  media3?: any[];
  media3Mode?: "vertical" | "square";
  media4?: any[];
  media4Mode?: "vertical" | "square";
  overlappingImages?: any[];
  autoPlay?: boolean;
  hideControls?: boolean;
}

export default function FreshHero({
  data,
  titleLine1,
  titleCrossWord,
  titleLine2Parts,
  subtitle,
  ctaText,
  ctaLink = "#contact-section",
  secondaryCtaText,
  secondaryCtaLink = "#contact-section",
  globalBadgeText,
  globalBadges,
  media1,
  media1Mode,
  media2,
  media2Mode,
  media3,
  media3Mode,
  media4,
  media4Mode,
  overlappingImages,
  autoPlay = false,
  hideControls = false,
}: FreshHeroProps) {
  // Prefer direct props, fallback to data (homepage)
  const displayTitle1 = titleLine1 || data?.titleLine1 || "We Build";
  const displayCrossWord = titleCrossWord || data?.titleCrossWord || "Brands";
  const displayTitle2Parts = titleLine2Parts || data?.titleLine2Parts || ["Through", "real", "experiences"];
  const displaySubtitle = subtitle || data?.subtitle || "Scale your brand with authentic content.";
  const displayCtaText = ctaText || data?.ctaText || "Get Started";
  const displayCtaLink = ctaLink || data?.ctaLink || "#contact-section";
  const displaySecondaryCtaText = secondaryCtaText || data?.secondaryCtaText;
  const displaySecondaryCtaLink = secondaryCtaLink || data?.secondaryCtaLink || "#contact-section";

  const scrollToContact = () => {
    const targetId = displayCtaLink.startsWith("#") ? displayCtaLink.substring(1) : "contact-section";
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/contact-us";
    }
  };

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
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1] as const
        }
      }
    };

  return (
    <div className="relative bg-white overflow-hidden">
      <BackgroundLines>
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="relative"
        >
          {/* Neon Gradient Glow Background */}
          <div className="absolute top-[20%] left-[10%] w-[50%] h-[50%] bg-primary/20 blur-[150px] rounded-full pointer-events-none z-0" />
          <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] bg-primary-2/20 blur-[130px] rounded-full pointer-events-none z-0" />
          <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none z-0" />

          <div className="flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 md:px-16 lg:px-12 lg:min-h-[80vh] min-h-[80dvh] relative z-10 pt-6 md:pt-12 lg:pt-[140px] overflow-x-hidden">
            <motion.div
                variants={itemVariants}
                className="hidden lg:flex flex-col w-[20%] items-center justify-center">
              <motion.div
                variants={itemVariants}>
                <Magnetic strength={0.1}>
                  <div className="p-1 border border-primary/70 relative rounded-2xl transform lg:-rotate-6 shadow-lg bg-background">
                    <MediaCarousel 
                      mediaArray={media1 || data?.media1} 
                      displayMode={media1Mode || data?.media1Mode}
                      defaultImg="/images/homepage/first.png" 
                      defaultAlt="Left Media Top" 
                      autoPlay={autoPlay}
                      hideControls={hideControls}
                      priority={true}
                    />
                    <div className="absolute top-10 -left-6">
                      <svg width="35" height="34" viewBox="0 0 35 34" fill="none">
                        <g filter="url(#filter-glow-left)">
                          <path d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z" fill="var(--color-primary)" />
                        </g>
                        <defs><filter id="filter-glow-left" x="0" y="0" width="35" height="34" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="2" /></filter></defs>
                      </svg>
                    </div>
                  </div>
                </Magnetic>
              </motion.div>

              {/* Media 3 - Bottom Left */}
              <motion.div
                variants={itemVariants}
                className="mt-12"
              >
                <Magnetic>
                  <div className="p-1 border border-primary/70 relative rounded-2xl transform lg:-rotate-12 shadow-lg bg-background">
                    <MediaCarousel 
                      mediaArray={media3 || data?.media3} 
                      displayMode={media3Mode || data?.media3Mode}
                      defaultImg="/images/homepage/third.png" 
                      defaultAlt="Left Media Bottom" 
                      autoPlay={autoPlay}
                      hideControls={hideControls}
                    />
                  </div>
                </Magnetic>
              </motion.div>
            </motion.div>

            {/* 2. CENTER CONTENT (60%) */}
            <motion.div 
              variants={itemVariants}
              className="w-full lg:w-[60%] px-2 sm:px-10 lg:px-0 flex flex-col mt-16 lg:mt-0 lg:pt-0 sm:mt-0 justify-center items-center text-center">
              <motion.div variants={itemVariants}>
                <div className="flex flex-wrap min-h-[2.5rem] items-center justify-center gap-2 md:gap-3 lg:gap-4 w-full px-4 lg:px-4 py-2">
                  <h3 className="font-Gilroy font-medium text-xs sm:text-base whitespace-nowrap flex items-center h-8 sm:h-10">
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
              </motion.div>



              <motion.div variants={itemVariants}>
                <h1 className="font-Gilroy font-bold leading-[1.1] text-[1.5rem] xs:text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl mt-4 sm:mt-6">
                  <span className="inline-block">
                    {displayTitle1}{" "}
                    <TextWithCross
                      text={displayCrossWord}
                      top={12}
                      left={-2}
                      className="font-normal"
                    />
                  </span>
                  <br className="hidden sm:block" />
                  <span className="flex items-center justify-center gap-1.5 sm:gap-3 flex-wrap">
                    <span className="whitespace-nowrap">{displayTitle2Parts[0]}</span>
                    <OverlappingImages items={overlappingImages || data?.overlappingImages} />
                    {displayTitle2Parts[1] && <span className="whitespace-nowrap">{displayTitle2Parts[1]}</span>}
                  </span>
                  {displayTitle2Parts[2] && (
                    <span className="block sm:inline whitespace-nowrap">{displayTitle2Parts[2]}</span>
                  )}
                </h1>
              </motion.div>


              <motion.div variants={itemVariants}>
                <p className="mt-6 text-sm sm:text-base tracking-wide max-w-lg font-Gilroy text-center mx-auto opacity-80">
                  {displaySubtitle}
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-10 mb-6 w-full px-6 sm:px-0">
                  <div onClick={scrollToContact} className="flex justify-center items-center cursor-pointer group w-full sm:w-auto">
                    <button className="p-3 group-hover:text-foreground group-hover:bg-primary px-8 capitalize font-Gilroy tracking-wide text-xs rounded-full bg-foreground text-background transform transition duration-500 ease-in-out">
                      {displayCtaText}
                    </button>
                    <div className="flex bg-primary group-hover:bg-foreground group-hover:stroke-white group-hover:rotate-45 rounded-full justify-center items-center h-10 w-10 transform transition duration-500 ease-in-out z-10 -ml-2 sm:ml-0">
                      <svg width="35" height="34" viewBox="0 0 35 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.4277 10.9598L23.0305 10.9598L23.0305 19.5441" className="stroke-black group-hover:stroke-white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M10.9839 22.9813L22.9101 11.0807" className="stroke-black group-hover:stroke-white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>

                  {displaySecondaryCtaText && (
                    <div onClick={() => { 
                      const targetId = displaySecondaryCtaLink.startsWith("#") ? displaySecondaryCtaLink.substring(1) : "contact-section";
                      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" }) 
                    }} className="flex justify-center items-center cursor-pointer group w-full sm:w-auto">
                      <button className="p-[15px] px-8 capitalize font-Gilroy tracking-wide text-xs rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transform transition duration-500 ease-in-out">
                        {displaySecondaryCtaText}
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* MOBILE ONLY MEDIA ROW (Side-by-side Videos) - PLACED AFTER BUTTONS */}
              <div className="flex lg:hidden justify-center items-center gap-3 sm:gap-6 mt-6 mb-10 px-2 max-w-full">
                <motion.div
                  variants={itemVariants}
                >
                  <div className="p-1 border border-primary/70 relative rounded-2xl -rotate-6 shadow-lg bg-background max-w-[130px] sm:max-w-none">
                    <MediaCarousel 
                      mediaArray={media1 || data?.media1} 
                      displayMode={media1Mode || data?.media1Mode}
                      defaultImg="/images/homepage/first.png" 
                      defaultAlt="Mobile Left" 
                      autoPlay={autoPlay}
                      hideControls={hideControls}
                    />
                  </div>
                </motion.div>
                <motion.div
                  variants={itemVariants}
                >
                  <div className="p-1 border border-primary-2/70 relative rounded-2xl rotate-6 shadow-lg bg-background max-w-[130px] sm:max-w-none">
                    <MediaCarousel 
                      mediaArray={media2 || data?.media2} 
                      displayMode={media2Mode || data?.media2Mode}
                      defaultImg="/images/homepage/second.png" 
                      defaultAlt="Mobile Right" 
                      autoPlay={autoPlay}
                      hideControls={hideControls}
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* 3. RIGHT MEDIA (20%) */}
            <motion.div 
              variants={itemVariants}
              className="hidden lg:flex flex-col w-[20%] items-center justify-center">
              <motion.div
                variants={itemVariants}>
                <Magnetic strength={0.12}>
                  <div className="p-1 border border-primary-2/70 relative rounded-2xl transform lg:rotate-6 shadow-lg bg-background">
                    <MediaCarousel 
                      mediaArray={media2 || data?.media2} 
                      displayMode={media2Mode || data?.media2Mode}
                      defaultImg="/images/homepage/second.png" 
                      defaultAlt="Right Media Top" 
                      autoPlay={autoPlay}
                      hideControls={hideControls}
                      priority={true}
                    />
                    <div className="absolute top-10 -right-6 scale-x-[-1]">
                      <svg width="35" height="34" viewBox="0 0 35 34" fill="none">
                        <g filter="url(#filter-glow-right)">
                          <path d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z" fill="var(--color-primary)" />
                        </g>
                        <defs><filter id="filter-glow-right" x="0" y="0" width="35" height="34" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="2" /></filter></defs>
                      </svg>
                    </div>
                  </div>
                </Magnetic>
              </motion.div>

              {/* Media 4 - Bottom Right */}
              <motion.div
                variants={itemVariants}
                className="mt-12"
              >
                <Magnetic strength={0.12}>
                  <div className="p-1 border border-primary-2/70 relative rounded-2xl transform lg:rotate-12 shadow-lg bg-background">
                    <MediaCarousel 
                      mediaArray={media4 || data?.media4} 
                      displayMode={media4Mode || data?.media4Mode}
                      defaultImg="/images/homepage/fourth.png" 
                      defaultAlt="Right Media Bottom" 
                      autoPlay={autoPlay}
                      hideControls={hideControls}
                    />
                  </div>
                </Magnetic>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      </BackgroundLines>
    </div>
  );
}
