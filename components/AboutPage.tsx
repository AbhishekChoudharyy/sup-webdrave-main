"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import TextWithCross from "./small/TextWithCross";
import SwipeUp from "./Animation/SwipeUp";
import WipeLeft from "./Animation/WipeLeft";
import Magnetic from "./Animation/Magnetic";
import CustomVideo from "./small/CustomVideo";

import MediaCarousel from "./small/MediaCarousel";

export const AboutPage = ({ data }: { data?: any }) => {
  const hero = data?.hero || {};
  
  // Dynamic media slots
  // Dynamic media slots - support both arrays (new) and single fields (legacy)
  const media1 = Array.isArray(hero.media1) && hero.media1.length > 0
    ? hero.media1
    : [{ src: typeof hero.media1 === "string" ? hero.media1 : "/images/khushi.png", alt: "Founder", type: hero.media1Type || "image", thumbnail: hero.media1Thumbnail || "" }];
    
  const media2 = Array.isArray(hero.media2) && hero.media2.length > 0
    ? hero.media2
    : [{ src: typeof hero.media2 === "string" ? hero.media2 : "/images/aman.png", alt: "Co-Founder", type: hero.media2Type || "image", thumbnail: hero.media2Thumbnail || "" }];
    
  const media3 = Array.isArray(hero.media3) && hero.media3.length > 0
    ? hero.media3
    : [{ src: typeof hero.media3 === "string" ? hero.media3 : "/images/homepage/first.png", alt: "Work", type: hero.media3Type || "image", thumbnail: hero.media3Thumbnail || "" }];
    
  const media4 = Array.isArray(hero.media4) && hero.media4.length > 0
    ? hero.media4
    : [{ src: typeof hero.media4 === "string" ? hero.media4 : "/images/homepage/second.png", alt: "Work", type: hero.media4Type || "image", thumbnail: hero.media4Thumbnail || "" }];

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
            <p className="text-sm sm:text-base lg:text-lg font-Gilroy tracking-wide max-w-xl mx-auto opacity-80 leading-relaxed text-[#3D3D3D]">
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
