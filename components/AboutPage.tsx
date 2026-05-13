"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import TextWithCross from "./small/TextWithCross";
import SwipeUp from "./Animation/SwipeUp";
import WipeLeft from "./Animation/WipeLeft";
import Magnetic from "./Animation/Magnetic";
import CustomVideo from "./small/CustomVideo";

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    zIndex: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 100 : -100,
    opacity: 0,
  }),
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => Math.abs(offset) * velocity;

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
  const displayItems = items.length > 0 ? items : [{ src: defaultImg, alt: defaultAlt, type: "image", thumbnail: "", _id: "default" }];

  const index = ((page % displayItems.length) + displayItems.length) % displayItems.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  useEffect(() => {
    if (displayItems.length <= 1 || isHovered) return;
    const interval = setInterval(() => paginate(1), 4000);
    return () => clearInterval(interval);
  }, [page, displayItems.length, isHovered]);

  const current = displayItems[index];

  return (
    <div
      className={`w-32 relative overflow-hidden rounded-2xl bg-gray-50 mix-blend-normal group` + (layout === "rectangle" ? " aspect-square" : " aspect-[9/16]")}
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
            opacity: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidenceThreshold) paginate(1);
            else if (swipe > swipeConfidenceThreshold) paginate(-1);
          }}
          className={`absolute rounded-2xl overflow-hidden inset-0 cursor-grab active:cursor-grabbing` + (layout === "rectangle" ? " aspect-square" : " aspect-[9/16]")}
        >
          {current.type === "video" ? (
            <CustomVideo src={current.src} poster={current.thumbnail} className="w-full h-full" aspectRatio="aspect-auto" autoPlay={false} hideControls={true} />
          ) : (
            <Image src={current.src || defaultImg} alt={current.alt || defaultAlt} fill className="object-cover pointer-events-none" draggable="false" />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export const AboutPage = ({ data }: { data?: any }) => {
  const hero = data?.hero || {};
  
  // Dynamic media slots
  const media1 = [{ src: hero.media1 || "/images/khushi.png", alt: "Founder", type: hero.media1Type || "image", thumbnail: hero.media1Thumbnail || "" }];
  const media2 = [{ src: hero.media2 || "/images/aman.png", alt: "Co-Founder", type: hero.media2Type || "image", thumbnail: hero.media2Thumbnail || "" }];
  const media3 = [{ src: hero.media3 || "/images/homepage/first.png", alt: "Work", type: hero.media3Type || "image", thumbnail: hero.media3Thumbnail || "" }];
  const media4 = [{ src: hero.media4 || "/images/homepage/second.png", alt: "Work", type: hero.media4Type || "image", thumbnail: hero.media4Thumbnail || "" }];

  return (
    <section className="min-h-[90vh] w-full overflow-hidden flex items-center justify-center relative">
      <div className="flex flex-col lg:flex-row items-center justify-between px-6 lg:px-12 w-full max-w-[94vw] mx-auto min-h-[80vh]">
        
        {/* LEFT MEDIA - HIDDEN ON MOBILE */}
        <div className="hidden items-center justify-center gap-10 translate-x-5 translate-y-5 lg:flex-col lg:flex w-[20%]">
          <div className="-translate-x-10">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
            >
              <Magnetic>
                <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl transform lg:-rotate-6 shadow-lg bg-background">
                  <MediaCarousel mediaArray={media1} defaultImg="/images/khushi.png" defaultAlt="Founder" layout={hero.media1Layout || "vertical"} />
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
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              >
                <Magnetic>
                  <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl transform lg:-rotate-6 shadow-lg bg-background">
                    <MediaCarousel mediaArray={media3} defaultImg="/images/homepage/first.png" defaultAlt="Work" layout={hero.media3Layout || "rectangle"} />
                  </div>
                </Magnetic>
              </motion.div>
            </div>
          </div>
        </div>


        {/* CENTER CONTENT */}
        <div className="w-full lg:w-[60%] px-6 sm:px-10 lg:px-0 flex flex-col mt-24 justify-center items-center text-center">
          <WipeLeft delay={0.2}>
            <div className="flex flex-wrap min-h-[2.5rem] items-center justify-center gap-3 sm:gap-4 w-full px-2 lg:px-4 py-2">
              <h3 className="font-Gilroy font-medium text-sm sm:text-base whitespace-nowrap flex items-center h-8 sm:h-10">
                {hero.badge || "About Us"}
              </h3>
            </div>
          </WipeLeft>

          <SwipeUp delay={0.2}>
            <h1 className="font-Gilroy font-bold leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              {hero.headingLine1 || "The"}{" "}
              <TextWithCross
                text={hero.headingAccentWord || "Story"}
                top={12}
                left={-2}
                className="font-normal"
              />
              <br />
              {hero.headingLine2 || "Behind"} {hero.headingLine3 || "Social Up"}
            </h1>
          </SwipeUp>

          <SwipeUp delay={0.3}>
            <p className="text-sm md:text-base lg:text-lg font-Gilroy tracking-wide max-w-xl mx-auto opacity-80 leading-relaxed text-[#3D3D3D]">
              {hero.subtitle || "Helping brands grow through authentic storytelling and performance-driven strategies defined for today's digital audience."}
            </p>
          </SwipeUp>

          {/* MOBILE FLOATING MEDIA - BELOW TEXT */}
          <div className="lg:hidden flex justify-center items-center gap-6 mt-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 0.95, opacity: 1, rotate: -8 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <MediaCarousel mediaArray={media1} defaultImg="/images/khushi.png" defaultAlt="Mobile Founder" layout={hero.media1Layout || "vertical"} />
            </motion.div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 0.95, opacity: 1, rotate: 8 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <MediaCarousel mediaArray={media2} defaultImg="/images/aman.png" defaultAlt="Mobile Founder" layout={hero.media2Layout || "vertical"} />
            </motion.div>
          </div>

          <WipeLeft delay={0.4}>
            <div
              className="flex justify-center items-center cursor-pointer group my-10"
              onClick={() => document.getElementById("founder-section")?.scrollIntoView({ behavior: "smooth" })}
            >
              <button className="p-3 group-hover:text-foreground group-hover:bg-primary px-8 capitalize font-Gilroy tracking-wide text-xs rounded-full bg-foreground text-background transform transition duration-500 ease-in-out">
                Our Founders
              </button>
              <div className="bg-primary group-hover:bg-foreground group-hover:stroke-white group-hover:rotate-45 rounded-full flex justify-center items-center h-10 w-10 transform transition duration-500 ease-in-out z-10">
                <svg width="35" height="34" viewBox="0 0 35 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.4277 10.9598L23.0305 10.9598L23.0305 19.5441" className="stroke-black group-hover:stroke-white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10.9839 22.9813L22.9101 11.0807" className="stroke-black group-hover:stroke-white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </WipeLeft>
        </div>

        {/* RIGHT MEDIA */}
        <div className="hidden items-center justify-center gap-10 -translate-x-5 translate-y-5 lg:flex-col lg:flex w-[20%]">
          <div className="translate-x-10">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
            >
              <Magnetic strength={0.12}>
                <div className="p-1 border border-primary-2/70 relative rounded-2xl transform lg:rotate-6 shadow-lg bg-background">
                  <MediaCarousel mediaArray={media2} defaultImg="/images/aman.png" defaultAlt="Founder" layout={hero.media2Layout || "vertical"} />
                </div>
              </Magnetic>
            </motion.div>
          </div>
          <div className="flex gap-10">
            <div className="">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
              >
                <Magnetic strength={0.12}>
                  <div className="p-1 border border-primary-2/70 relative rounded-2xl transform lg:rotate-6 shadow-lg bg-background">
                    <MediaCarousel mediaArray={media4} defaultImg="/images/homepage/second.png" defaultAlt="Work" layout={hero.media4Layout || "rectangle"} />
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
