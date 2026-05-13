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

  const isVid = (src?: string, type?: string) => {
    if (type === "video") return true;
    if (src && (src.includes("vimeo.com") || src.includes("youtube.com") || src.includes("youtu.be"))) return true;
    return false;
  };

  return (
    <div ref={containerRef} className="h-screen relative flex flex-col pt-10 justify-center items-center">
      {/* 1 */}
      <div className="hidden -rotate-6 lg:flex -translate-x-10 absolute top-35 left-30 z-20">
        <Magnetic>
          <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl ">
            {isVid(service?.imageSrc, service?.imageType) ? (
              <CustomVideo
                src={service?.imageSrc}
                className={`rounded-2xl shadow-lg ${service?.imageLayout === 'rectangle' ? 'w-52 h-52' : 'w-32 h-52'}`}
                aspectRatio="aspect-auto"
              />
            ) : (
              <Image
                src={service?.imageSrc || "/images/homepage/first.png"}
                alt={service?.imageAlt || "Phone analytics"}
                width={service?.imageLayout === 'rectangle' ? 208 : 120}
                height={208}
                className={`rounded-2xl object-cover shadow-lg ${service?.imageLayout === 'rectangle' ? 'w-52 h-52' : 'w-32 h-52'}`}
              />
            )}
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
      </div>

      {/* 2 */}
      <div className="hidden -rotate-6 lg:flex -translate-x-10 absolute top-100 left-30 z-20">
        <Magnetic>
          <div className="p-1 border border-primary border-opacity-70 relative rounded-2xl ">
            {isVid(service?.image3Src, service?.image3Type) ? (
              <CustomVideo
                src={service?.image3Src}
                className={`rounded-2xl shadow-lg ${service?.image3Layout === 'vertical' ? 'w-32 h-52' : 'w-52 h-52'}`}
                aspectRatio="aspect-auto"
              />
            ) : (
              <Image
                src={service?.image3Src || "/images/homepage/third.png"}
                alt={service?.image3Alt || "Phone analytics"}
                width={service?.image3Layout === 'vertical' ? 120 : 208}
                height={208}
                className={`rounded-2xl object-cover shadow-lg ${service?.image3Layout === 'vertical' ? 'w-32 h-52' : 'w-52 h-52'}`}
              />
            )}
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
      </div>

      
      {/* 3 */}
      <div className="hidden lg:flex absolute translate-x-10 top-35 rotate-6 right-30 z-10">
        <Magnetic>
          <div className="p-1 border border-primary-2 border-opacity-70 relative rounded-2xl ">
            {isVid(service?.image2Src, service?.image2Type) ? (
              <CustomVideo
                src={service?.image2Src}
                className={`rounded-2xl shadow-lg ${service?.image2Layout === 'vertical' ? 'w-32 h-52' : 'w-52 h-52'}`}
                aspectRatio="aspect-auto"
              />
            ) : (
              <Image
                src={service?.image2Src || "/images/homepage/second.png"}
                alt={service?.image2Alt || "Phone analytics"}
                width={service?.image2Layout === 'vertical' ? 120 : 208}
                height={208}
                className={`rounded-2xl object-cover shadow-lg ${service?.image2Layout === 'vertical' ? 'w-32 h-52' : 'w-52 h-52'}`}
              />
            )}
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
      </div>

      {/* 4 */}
      <div className="hidden lg:flex absolute -translate-x-2 top-100 rotate-6 right-30 z-10">
        <Magnetic>
          <div className="p-1 border border-primary-2 border-opacity-70 relative rounded-2xl ">
            {isVid(service?.image4Src, service?.image4Type) ? (
              <CustomVideo
                src={service?.image4Src}
                className={`rounded-2xl shadow-lg ${service?.image4Layout === 'rectangle' ? 'w-52 h-52' : 'w-32 h-52'}`}
                aspectRatio="aspect-auto"
              />
            ) : (
              <Image
                src={service?.image4Src || "/images/homepage/fourth.png"}
                alt={service?.image4Alt || "Phone analytics"}
                width={service?.image4Layout === 'rectangle' ? 208 : 120}
                height={208}
                className={`rounded-2xl object-cover shadow-lg ${service?.image4Layout === 'rectangle' ? 'w-52 h-52' : 'w-32 h-52'}`}
              />
            )}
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
      </div>


      {/* Animated Looping Headings */}
      <div className="relative w-full h-44 flex items-center justify-center">
        {headings.map((item: any, index: number) => (
          <h3
            key={index}
            ref={(el) => {
              if (el) headingsRef.current[index] = el;
            }}
            className="absolute top-0 left-0 right-0 text-foreground text-4xl text-center font-Gilroy font-bold lg:text-7xl lg:leading-20"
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

     

      <div>
        <SwipeUp delay={0.2}>
          <p className="font-Gilroy pt-10 lg:pt-5 max-w-2xl px-6 text-center lg:text-left">
            {service?.description || "We create authentic, creator-led content that connects with audiences and drives action. Our UGC blends storytelling with strategy, delivering relatable visuals that build credibility and boost engagement across platforms."}
          </p>
        </SwipeUp>

        {/* MOBILE FLOATING MEDIA - BELOW DESCRIPTION */}
        <div className="lg:hidden flex justify-center items-center gap-6 mt-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 0.95, opacity: 1, rotate: -8 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex-shrink-0"
            >
              <div className="p-1 border border-primary border-opacity-70 rounded-2xl bg-background">
                {service?.imageSrc ? (
                    isVid(service?.imageSrc, service?.imageType) ? (
                      <CustomVideo
                        src={service?.imageSrc}
                        className="rounded-2xl w-24 h-40 shadow-lg"
                        aspectRatio="aspect-auto"
                      />
                    ) : (
                      <Image src={service.imageSrc} alt="Work" width={96} height={160} className="rounded-2xl w-24 h-40 object-cover" />
                    )
                ) : (
                    <div className="w-24 h-40 bg-gray-200 rounded-2xl animate-pulse" />
                )}
              </div>
            </motion.div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 0.95, opacity: 1, rotate: 8 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex-shrink-0"
            >
              <div className="p-1 border border-primary-2 border-opacity-70 rounded-2xl bg-background">
                {service?.image2Src ? (
                    isVid(service?.image2Src, service?.image2Type) ? (
                      <CustomVideo
                        src={service?.image2Src}
                        className="rounded-2xl w-24 h-40 shadow-lg"
                        aspectRatio="aspect-auto"
                      />
                    ) : (
                      <Image src={service.image2Src} alt="Work" width={96} height={160} className="rounded-2xl w-24 h-40 object-cover" />
                    )
                ) : (
                    <div className="w-24 h-40 bg-gray-200 rounded-2xl animate-pulse" />
                )}
              </div>
            </motion.div>
        </div>

        <WipeLeft delay={0.2}>
          <div className="flex group w-full justify-center lg:justify-start my-10">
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
    </div>
  );
};

export default HeroService;
