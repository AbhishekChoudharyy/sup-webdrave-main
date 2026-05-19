"use client";
import React from "react";
import TextWithCross from "../small/TextWithCross";
import Image from "next/image";
import CustomVideo from "../small/CustomVideo";
import { motion } from "framer-motion";
import Magnetic from "../Animation/Magnetic";
import SwipeUp from "../Animation/SwipeUp";
import WipeUp from "../Animation/WipeUp";
import WipeLeft from "../Animation/WipeLeft";
import Link from "next/link";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import MediaCarousel from "../small/MediaCarousel";

gsap.registerPlugin(SplitText);

const HeroService = ({ service }: { service?: any }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingsRef = useRef<HTMLHeadingElement[]>([]);

  // Use the array or fallback to legacy individual fields
  const headings = service?.heroHeadings && service.heroHeadings.length > 0
    ? service.heroHeadings
    : [
        {
          titleLine1: service?.titleLine1 || "Authentic",
          titleWithBackground: service?.titleWithBackground || "Content",
          titleCrossWord: service?.titleCrossWord || "That",
          titleLine2: service?.titleLine2 || "Performs",
        },
      ];

  useGSAP(() => {
    if (!headingsRef.current.length) return;

    // Set initial position: all headings hidden below
    headingsRef.current.forEach((el) => {
      const split = new SplitText(el, { type: "lines", mask: "lines" });
      gsap.set(split.lines, { yPercent: 120 });
      // Attach the split instance to the element so we can grab lines
      (el as any)._split = split;
    });

    const masterTl = gsap.timeline({ repeat: -1 });

    headingsRef.current.forEach((el, index) => {
      const split = (el as any)._split;
      const lines = split.lines;

      const tl = gsap.timeline();

      // Enter animation
      tl.to(lines, {
        yPercent: 0,
        stagger: 0.12,
        ease: "power4.out",
        duration: 0.5,
      });

      // Stay visible for 3 seconds
      tl.to({}, { duration: 3 });

      // Exit animation upwards
      tl.to(lines, {
        yPercent: -120,
        stagger: 0.12,
        ease: "power4.in",
        duration: 0.5,
      });

      // Reset to bottom for the next cycle
      tl.set(lines, { yPercent: 120 });

      masterTl.add(tl);
    });
    
    // Cleanup split text
    return () => {
      headingsRef.current.forEach((el) => {
        if ((el as any)._split) {
          (el as any)._split.revert();
        }
      });
    }
  }, { scope: containerRef });



  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1] as const
      }
    }
  };

  return (
    <motion.div 
      ref={containerRef} 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-[100dvh] lg:h-screen relative flex flex-col pt-20 pb-8 sm:pt-24 sm:pb-12 lg:pt-10 lg:pb-0 justify-center items-center overflow-x-hidden px-4 sm:px-6 lg:px-0"
    >
      {/* 1 */}
      <motion.div 
        variants={itemVariants}
        className="hidden -rotate-6 lg:flex -translate-x-10 absolute top-35 left-30 z-20">
        <Magnetic>
          <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl ">
              <MediaCarousel
                mediaArray={service?.media1 && service.media1.length > 0 ? service.media1 : [{ src: service?.imageSrc, alt: service?.imageAlt, type: service?.imageType }]}
                defaultImg="/images/homepage/first.png"
                defaultAlt="Left Media"
                layout={service?.imageLayout || "vertical"}
                className={service?.imageLayout === 'rectangle' ? 'w-44' : 'w-28'}
                priority={true}
              />
            <div className="absolute top-10 -left-4">
              <svg
                width="35"
                height="34"
                viewBox="0 0 35 34"
                fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_f_174_3029)">
                  <path
                    d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z"
                    fill="var(--color-primary)"
                  />
                </g>
                <defs>
                  <filter
                    id="filter0_f_174_3029"
                    x="0"
                    y="0"
                    width="34.9751"
                    height="33.3732"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="2"
                      result="effect1_foregroundBlur_174_3029"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </Magnetic>
      </motion.div>

      {/* 2 */}
      <motion.div 
        variants={itemVariants}
        className="hidden -rotate-6 lg:flex -translate-x-10 absolute top-100 left-30 z-20">
        <Magnetic>
          <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl ">
            <MediaCarousel
              mediaArray={service?.media3 && service.media3.length > 0 ? service.media3 : [{ src: service?.image3Src, alt: service?.image3Alt, type: service?.image3Type }]}
              defaultImg="/images/homepage/third.png"
              defaultAlt="Left Media"
              layout={service?.image3Layout || "rectangle"}
              className={service?.image3Layout === 'rectangle' ? 'w-44' : 'w-28'}
            />
            <div className="absolute top-10 -left-4">
              <svg
                width="35"
                height="34"
                viewBox="0 0 35 34"
                fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_f_174_3029)">
                  <path
                    d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z"
                    fill="var(--color-primary)"
                  />
                </g>
                <defs>
                  <filter
                    id="filter0_f_174_3029"
                    x="0"
                    y="0"
                    width="34.9751"
                    height="33.3732"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="2"
                      result="effect1_foregroundBlur_174_3029"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </Magnetic>
      </motion.div>

      
      {/* 3 */}
      <motion.div 
        variants={itemVariants}
        className="hidden lg:flex absolute translate-x-10 top-35 rotate-6 right-30 z-10">
        <Magnetic>
          <div className="p-1 border border-primary-2 border-opacity-70 relative rounded-2xl ">
            <MediaCarousel
              mediaArray={service?.media2 && service.media2.length > 0 ? service.media2 : [{ src: service?.image2Src, alt: service?.image2Alt, type: service?.image2Type }]}
              defaultImg="/images/homepage/second.png"
              defaultAlt="Right Media"
              layout={service?.image2Layout || "vertical"}
              className={service?.image2Layout === 'rectangle' ? 'w-44' : 'w-28'}
            />
            <div className="absolute top-10 -left-4">
              <svg
                width="35"
                height="34"
                viewBox="0 0 35 34"
                fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_f_174_3029)">
                  <path
                    d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z"
                    fill="var(--color-primary-2)"
                  />
                </g>
                <defs>
                  <filter
                    id="filter0_f_174_3029"
                    x="0"
                    y="0"
                    width="34.9751"
                    height="33.3732"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="2"
                      result="effect1_foregroundBlur_174_3029"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </Magnetic>
      </motion.div>

      {/* 4 */}
      <motion.div 
        variants={itemVariants}
        className="hidden lg:flex absolute -translate-x-2 top-100 rotate-6 right-30 z-10">
        <Magnetic>
          <div className="p-1 border border-primary-2 border-opacity-70 relative rounded-2xl ">
            <MediaCarousel
              mediaArray={service?.media4 && service.media4.length > 0 ? service.media4 : [{ src: service?.image4Src, alt: service?.image4Alt, type: service?.image4Type }]}
              defaultImg="/images/homepage/fourth.png"
              defaultAlt="Right Media"
              layout={service?.image4Layout || "vertical"}
              className={service?.image4Layout === 'rectangle' ? 'w-44' : 'w-28'}
            />
            <div className="absolute top-10 -left-4">
              <svg
                width="35"
                height="34"
                viewBox="0 0 35 34"
                fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#filter0_f_174_3029)">
                  <path
                    d="M18.6403 21.0418C16.1531 21.2604 12.1258 26.6872 10.4231 29.3732C13.6273 22.8316 13.4275 18.7596 12.9271 17.5412C12.7889 15.3096 6.91816 10.9563 4.00005 9.05861C6.94704 10.4472 13.5302 13.0229 16.2867 12.2169C19.0432 11.411 23.0086 6.40316 24.6467 4.00002C21.753 9.20238 21.459 13.2483 21.6737 14.6209C21.4455 17.2729 27.7796 22.1584 30.9752 24.2696C24.496 20.6435 20.0523 20.6069 18.6403 21.0418Z"
                    fill="var(--color-primary-2)"
                  />
                </g>
                <defs>
                  <filter
                    id="filter0_f_174_3029"
                    x="0"
                    y="0"
                    width="34.9751"
                    height="33.3732"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="2"
                      result="effect1_foregroundBlur_174_3029"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </Magnetic>
      </motion.div>


      {/* Animated Looping Headings */}
      <div className="relative w-full h-24 sm:h-32 lg:h-44 flex items-center justify-center">
        {headings.map((item: any, index: number) => (
          <h3
            key={index}
            ref={(el) => {
              if (el) headingsRef.current[index] = el;
            }}
            className="absolute top-0 left-0 right-0 text-foreground text-2xl xs:text-3xl sm:text-4xl text-center font-Gilroy font-bold lg:text-7xl lg:leading-20 px-2"
          >
            {item.titleLine1}{" "}
            <span className="text-background px-2 bg-primary">
              {item.titleWithBackground}
            </span>{" "}
            <br />
            <TextWithCross
              text={item.titleCrossWord}
              top={30}
              left={-5}
              className="font-normal"
            />{" "}
            {item.titleLine2}
          </h3>
        ))}
      </div>

     

      <div className="flex flex-col items-center w-full">
        <SwipeUp delay={0.2}>
          <p className={`font-Gilroy text-xs sm:text-sm lg:text-lg opacity-80 leading-relaxed max-w-xl text-center lg:text-left pt-4 lg:pt-5 px-2 sm:px-0`}>
            {service?.description || "We create authentic, creator-led content that connects with audiences and drives action. Our UGC blends storytelling with strategy, delivering relatable visuals that build credibility and boost engagement across platforms."}
          </p>
        </SwipeUp>

        {/* MOBILE FLOATING MEDIA - BELOW DESCRIPTION */}
        <div className="lg:hidden flex justify-center items-center gap-3 sm:gap-6 mt-8 sm:mt-16 max-w-full px-2">
            <motion.div
              variants={itemVariants}
              className="flex-shrink-0"
            >
              <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl -rotate-6 shadow-lg bg-background max-w-[130px] sm:max-w-none">
                <MediaCarousel
                  mediaArray={service?.media1 && service.media1.length > 0 ? service.media1 : [{ src: service?.imageSrc, alt: service?.imageAlt, type: service?.imageType }]}
                  defaultImg="/images/homepage/first.png"
                  defaultAlt="Mobile Work"
                  layout={service?.imageLayout || "vertical"}
                />
              </div>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="flex-shrink-0"
            >
              <div className="p-1 border border-primary-2 border-opacity-70 relative rounded-2xl rotate-6 shadow-lg bg-background max-w-[130px] sm:max-w-none">
                <MediaCarousel
                  mediaArray={service?.media2 && service.media2.length > 0 ? service.media2 : [{ src: service?.image2Src, alt: service?.image2Alt, type: service?.image2Type }]}
                  defaultImg="/images/homepage/second.png"
                  defaultAlt="Mobile Work"
                  layout={service?.image2Layout || "vertical"}
                />
              </div>
            </motion.div>
        </div>

        <WipeLeft delay={0.2}>
          <div className="flex group justify-center my-10">
            <Link href={service?.callButtonLink || "/contact-us"} className="p-3 group-hover:text-foreground group-hover:bg-primary px-6 capitalize font-Gilroy tracking-wide text-xs rounded-full bg-foreground text-background transform transition duration-500 ease-in-out ">
              {service?.callButtonText || "Schedule a call"}
            </Link>
            
            <div className=" bg-primary group-hover:bg-foreground group-hover:stroke-white group-hover:rotate-45 rounded-full flex justify-center items-center h-10 w-10 transform transition duration-500 ease-in-out">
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
    </motion.div>
  );
};

export default HeroService;
