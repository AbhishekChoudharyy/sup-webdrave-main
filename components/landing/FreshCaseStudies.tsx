"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SwipeUp from "../Animation/SwipeUp";
import { motion } from "framer-motion";
import { CountUpNumber } from "../Animation/CountUpNumber";
import Buttondot from "../Animation/ButtonDot";

interface CaseStudy {
  brandName: string;
  imageSrc: string;
  description: string;
  link: string;
  category?: string;
  results?: { label: string; value: string }[];
}

interface FreshCaseStudiesProps {
  caseStudies?: CaseStudy[];
  sectionNumber?: string;
  sectionLabel?: string;
  heading?: string;
  subtext?: string;
  ctaText?: string;
}

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile;
};

export default function FreshCaseStudies({
  caseStudies,
  sectionNumber = "03",
  sectionLabel = "Success Stories",
  heading = "Real Impact. <span class='font-heading'>Real</span> <span class='text-primary-2'>Growth.</span>",
  subtext = "",
  ctaText = "View All Success Stories",
}: FreshCaseStudiesProps) {
  const isMobile = useIsMobile();
  // We use the first case study as the foundation for the singular bento section
  const mainCase = caseStudies?.[0] || {
    brandName: "UGC (Socialites) by SUP",
    description: "We partner with growing brands to strengthen their social presence and expand organic reach through relatable, performance-focused content. Everything we create is built around achieving measurable outcomes and deep brand connection.",
    imageSrc: "/images/UGC%20(Socialites)%20by%20SUP.jpg",
    link: "/case-studies",
    category: "Case Studies",
    results: [
      { label: "Assets Delivered", value: "1000+" },
      { label: "Growth Achieved", value: "90%+" }
    ]
  };

  return (
    <section className="mt-24 sm:mt-32 overflow-hidden w-full relative">
      {/* Subtle Background Accent */}
      <div className="absolute top-[10%] right-[-5%] w-[30%] h-[30%] bg-primary/3 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 px-6 lg:px-20">
        <div className="flex flex-col items-start text-left gap-3 mb-16 sm:mb-24">
          <div className="flex gap-2 items-start flex-wrap sm:flex-nowrap">
            <SwipeUp delay={0.2}>
              <span className="font-HelveticaNowText text-xs text-number shrink-0 mt-1 sm:mt-2">
                {sectionNumber}
              </span>
            </SwipeUp>
            <SwipeUp delay={0.2}>
              <p className="font-Gilroy font-medium text-base sm:text-2xl text-foreground leading-snug">
                {sectionLabel}
              </p>
            </SwipeUp>
          </div>

          {heading && (
            <SwipeUp delay={0.2}>
              <h3 className="font-Gilroy font-bold text-4xl sm:text-5xl lg:text-7xl leading-tight max-w-4xl" dangerouslySetInnerHTML={{ __html: heading }} />
            </SwipeUp>
          )}
        </div>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-3 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-10 items-stretch">

          {/* 1. PRIMARY NARRATIVE (Main Card Foundation) — Original Theme Tone */}
          <div className="col-span-3 lg:col-span-8 p-8 lg:p-12 rounded-3xl bg-[#F7F7F799] backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] flex flex-col justify-between group transition-all duration-500">
            <div>
              <div className="mb-4">
                <p className="text-5xl lg:text-7xl uppercase tracking-wider font-heading leading-none stroke-text text-transparent opacity-80 group-hover:opacity-100 transition-opacity">
                  {mainCase.category?.split(' • ')?.[0] || "CASE"}
                </p>
              </div>
              <h3 className="font-Gilroy font-bold text-3xl sm:text-5xl text-foreground leading-tight mb-8">
                {mainCase.brandName}
              </h3>
              <p className="font-Gilroy text-sm sm:text-base text-foreground leading-relaxed max-w-xl opacity-80 mb-12">
                {mainCase.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-auto">
              <Buttondot
                text="Read All Case Studies"
                href={mainCase.link}
                className="bg-white"
                textblack
              />
            </div>
          </div>

          {/* 2. FEATURED MEDIA BLOCK */}
          <a 
            href={mainCase.link}
            className="col-span-2 row-span-2 lg:col-span-4 lg:row-span-1 border-10 border-background relative rounded-3xl overflow-hidden group aspect-[4/5] lg:aspect-auto shadow-[0_20px_60px_rgba(0,0,0,0.08)] bg-white cursor-pointer"
          >
            <Image
              src={mainCase.imageSrc}
              alt={mainCase.brandName}
              fill
              sizes="(max-width: 1024px) 66vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </a>

          {/* 3. STAT BLOCK A — Premium Neon Accents */}
          <div className="col-span-1 lg:col-span-3 rounded-3xl bg-white p-4 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] flex flex-col justify-center items-center text-center group hover:scale-[1.02] transition-transform duration-500">
            <span className="font-Gilroy font-bold text-xl sm:text-3xl lg:text-4xl text-foreground mb-2 group-hover:drop-shadow-[0_0_15px_rgba(var(--color-primary),0.3)]">
              <CountUpNumber value={mainCase.results?.[0]?.value || "100+"} />
            </span>
            <span className="font-Gilroy text-[8px] sm:text-[10px] font-bold text-[#373737] uppercase tracking-[0.2em]">
              {mainCase.results?.[0]?.label || "Success Metric"}
            </span>
          </div>

          {/* 4. STAT BLOCK B — Neon Themes */}
          <div className="col-span-1 lg:col-span-3 rounded-3xl bg-primary p-4 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] flex flex-col justify-center items-center text-center group hover:scale-[1.02] transition-transform duration-500">
            <span className="font-Gilroy font-bold text-xl sm:text-3xl lg:text-4xl text-black mb-2">
              <CountUpNumber value={mainCase.results?.[1]?.value || "90%↑"} />
            </span>
            <span className="font-Gilroy text-[8px] sm:text-[10px] font-bold text-[#202020]/70 uppercase tracking-[0.2em]">
              {mainCase.results?.[1]?.label || "Impact Delivered"}
            </span>
          </div>

          {/* 5. REDIRECT BLOCK — Neon style */}
          <div className="col-span-3 lg:col-span-6 rounded-3xl bg-primary p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(var(--color-primary),0.2)] flex flex-row items-center justify-between gap-6 lg:gap-8 transition-all duration-500 hover:scale-[1.01]">
            <div className="flex flex-col items-start">
              <h4 className="text-black font-Gilroy font-bold text-lg sm:text-2xl mb-1">Want more?</h4>
              <p className="text-black/60 font-Gilroy text-[8px] sm:text-xs uppercase tracking-widest font-bold">Full portfolio</p>
            </div>
            <Buttondot
              text={isMobile ? "View" : ctaText}
              href="/case-studies"
              className="bg-black !text-white !w-auto mt-0 scale-90 sm:scale-100"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
