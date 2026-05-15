"use client";

import React from "react";
import Image from "next/image";
import SwipeUp from "../Animation/SwipeUp";
import { CountUpNumber } from "../Animation/CountUpNumber";

interface StatItem {
  value: string;
  label: string;
}

interface FreshWhyUsProps {
  stats: StatItem[];
  sectionNumber?: string;
  sectionLabel?: string;
  heading?: string;
  subtext?: string;
  image?: string;
}

export default function FreshWhyUs({
  stats,
  sectionNumber = "02",
  sectionLabel = "Why Choose Us",
  heading = "Performance <span class='font-heading font-normal'>Without</span> <span class='text-primary-2'>Compromise.</span>",
  subtext = "We combine strategic insight with creative excellence to deliver measurable growth for the world's most ambitious brands.",
  image,
}: FreshWhyUsProps) {
  return (
    <section className="px-6 lg:px-20 mt-16 sm:mt-24 overflow-hidden w-full">
      <div className="w-full text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Content Left — Filling the gap */}
          <div className="lg:col-span-6 flex flex-col items-start pr-0 lg:pr-10">
            <div className="flex gap-2 items-start flex-wrap sm:flex-nowrap mb-6">
              <SwipeUp delay={0.2}>
                <span className="font-HelveticaNowText text-xs text-number shrink-0 mt-1.5 sm:mt-2.5">{sectionNumber}</span>
              </SwipeUp>
              <SwipeUp delay={0.2}>
                <p className="font-Gilroy font-medium text-lg sm:text-2xl text-foreground leading-snug">
                  {sectionLabel}
                </p>
              </SwipeUp>
            </div>

            <SwipeUp delay={0.2}>
              <h3
                className="font-Gilroy font-bold text-4xl sm:text-5xl lg:text-7xl leading-tight text-foreground mb-8 text-left"
                dangerouslySetInnerHTML={{ __html: heading }}
              />
            </SwipeUp>

            <SwipeUp delay={0.3}>
              <p className="text-sm sm:text-base font-Gilroy text-foreground max-w-lg leading-relaxed opacity-80 text-left" dangerouslySetInnerHTML={{ __html: subtext }} />
            </SwipeUp>
          </div>

          {/* Stats Right — Bento Layout for Mobile */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-6 sm:gap-8 lg:pt-10">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className={`flex items-start justify-between min-h-[160px] sm:min-h-[200px] p-6 lg:p-10 rounded-[2rem] bg-white shadow-[10px_10px_30px_rgba(0,0,0,0.05),-10px_-10px_30px_rgba(255,255,255,1)] border border-white/50 transition-all duration-500 hover:shadow-[15px_15px_40px_rgba(0,0,0,0.08),-15px_-15px_40px_rgba(255,255,255,1)] group animate-in fade-in slide-in-from-bottom-4 ${
                  idx === 0 ? "col-span-2 flex-row" : "col-span-1 flex-col"
                }`}
              >
                <div className="flex flex-col h-full justify-between">
                  <div className="flex flex-col">
                    <span className="font-Gilroy font-bold text-4xl sm:text-5xl lg:text-7xl text-primary leading-none transition-transform duration-500 group-hover:drop-shadow-[0_0_15px_rgba(var(--color-primary),0.3)]">
                      <CountUpNumber value={stat.value} />
                    </span>
                    <span className="mt-4 font-Gilroy text-[10px] sm:text-xs text-[#373737]/60 font-bold uppercase tracking-[0.2em]">
                      {stat.label}
                    </span>
                  </div>
                  <div className="mt-6 w-10 h-1 bg-primary/20 rounded-full transition-all duration-500 group-hover:w-20 group-hover:bg-primary"></div>
                </div>

                {idx === 0 && (
                  <div className="h-24 w-24 sm:h-36 sm:w-36 lg:h-44 lg:w-44 shrink-0 ml-4 relative bg-white rounded-2xl shadow-[8px_8px_20px_rgba(0,0,0,0.05),-8px_-8px_20px_rgba(255,255,255,1)] border border-white overflow-hidden">
                    <Image 
                      src={image || "/images/landing/stat-icon.png"} 
                      alt="Stat Icon"
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

