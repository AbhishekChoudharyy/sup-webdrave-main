"use client";

import React from "react";
import SwipeUp from "../Animation/SwipeUp";
import BackgroundLines from "../small/BackgroundLines";
import { motion } from "framer-motion";

interface MockupHeroProps {
  data?: any;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  globalBadgeText?: string;
  globalBadges?: any[];
}

export default function MockupHero({
  data,
  titleLine1,
  titleLine2,
  subtitle,
  ctaText,
  ctaLink = "#contact-section",
  secondaryCtaText = "Know More",
  globalBadgeText,
}: MockupHeroProps) {
  const displayTitle1 = titleLine1 || data?.titleLine1 || "Your Smartest Marketer,";
  const displayTitle2 = titleLine2 || data?.titleLine2 || "Built Into a Single Prompt";
  const displaySubtitle = subtitle || data?.subtitle || "Bring together what's happening in your store, with your competitors, and in your market in a single prompt.";
  const displayCtaText = ctaText || data?.ctaText || "Ask from $59/mo";

  const scrollToContact = () => {
    const selector = ctaLink.startsWith("#") ? ctaLink.substring(1) : "contact-section";
    document.getElementById(selector)?.scrollIntoView({ behavior: "smooth" });
  };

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
    <div className="relative bg-white overflow-hidden pt-20 pb-12 lg:pt-32 lg:pb-24">
      {/* Decorative Glows */}
      <div className="absolute top-[20%] left-[10%] w-[40%] h-[40%] bg-slate-100 blur-[120px] rounded-full pointer-events-none z-0" />
      
      <BackgroundLines>
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-center overflow-x-hidden"
        >
          
          {/* Badge */}
          <SwipeUp delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white/50 backdrop-blur-sm shadow-[0_2px_10px_rgba(0,0,0,0.02)] mb-8">
              <span className="text-xs sm:text-sm font-medium text-slate-700 font-Gilroy">
                {globalBadgeText || data?.badge || "Trusted by 10,000+ eCommerce brands worldwide."}
              </span>
            </div>
          </SwipeUp>

          {/* Heading */}
          <SwipeUp delay={0.2}>
            <h1 className="font-Gilroy font-bold text-center text-[1.75rem] xs:text-3xl sm:text-4xl md:text-5xl lg:text-[72px] leading-[1.1] text-slate-900 max-w-4xl mx-auto tracking-tight">
              {displayTitle1} <br/> {displayTitle2}
            </h1>
          </SwipeUp>

          {/* Subtitle */}
          <SwipeUp delay={0.3}>
            <p className="mt-6 text-base sm:text-lg text-slate-500 font-Gilroy text-center max-w-2xl mx-auto leading-relaxed">
              {displaySubtitle}
            </p>
          </SwipeUp>

          {/* Buttons */}
          <SwipeUp delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
              <button 
                onClick={scrollToContact}
                className="group flex items-center gap-3 px-8 py-4 px-6 bg-slate-950 hover:bg-slate-800 text-white rounded-full font-Gilroy text-sm font-medium transition-all shadow-xl hover:shadow-2xl"
              >
                <span>{displayCtaText}</span>
                <div className="bg-white text-slate-950 rounded-full w-6 h-6 flex justify-center items-center group-hover:translate-x-1 transition-transform">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </button>
              
              {secondaryCtaText && (
                <button 
                  onClick={scrollToContact}
                  className="px-6 py-4 text-slate-900 font-Gilroy font-bold text-sm tracking-wide rounded-full hover:bg-slate-50 transition-colors"
                >
                  {secondaryCtaText}
                </button>
              )}
            </div>
          </SwipeUp>

          {/* Bottom Mockup Graphical Elements */}
          <SwipeUp delay={0.5}>
            <div className="w-full max-w-4xl mx-auto mt-12 sm:mt-24 relative h-[220px] xs:h-[260px] sm:h-[400px] md:h-[450px]">
              
              {/* Left Tilted Card (Bar Chart) */}
              <div className="absolute top-1/4 -left-2 sm:left-0 w-[42%] sm:w-[35%] h-[65%] bg-white rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-100 z-0 transform -rotate-12 p-3 sm:p-4 flex flex-col justify-between">
                 <div>
                    <div className="text-[10px] sm:text-xs font-Gilroy font-medium text-slate-400 mb-1">CPU Spike</div>
                    <div className="text-xl sm:text-3xl font-Gilroy font-bold text-slate-900 mb-4">+32%</div>
                 </div>
                 
                 {/* Bar Chart Mockup */}
                 <div className="w-full flex-1 flex items-end gap-1.5 sm:gap-2 mb-4 justify-between px-2">
                    <div className="w-1/5 h-[40%] bg-blue-100 rounded-t-md"></div>
                    <div className="w-1/5 h-[60%] bg-blue-100 rounded-t-md"></div>
                    <div className="w-1/5 h-[90%] bg-blue-400 rounded-t-md shadow-[0_0_15px_rgba(96,165,250,0.5)]"></div>
                    <div className="w-1/5 h-[50%] bg-blue-100 rounded-t-md"></div>
                    <div className="w-1/5 h-[30%] bg-blue-100 rounded-t-md"></div>
                 </div>

                 {/* Labels */}
                 <div className="flex justify-between px-2 text-[8px] text-slate-400 font-Gilroy font-medium">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span>
                 </div>
                 <div className="mt-2 text-[8px] font-Gilroy flex items-center gap-1.5 text-slate-500">
                    <span className="w-2 h-2 rounded bg-blue-100 block"></span> Audience Overlap
                 </div>
                 <div className="mt-1 pb-1 text-[8px] font-Gilroy flex items-center gap-1.5 text-slate-500 border-b border-slate-50">
                    <span className="w-2 h-2 rounded bg-blue-400 block"></span> Budget Reallocation
                 </div>
              </div>

              {/* Center Main Card (Line Chart) */}
              <div className="absolute left-1/2 top-4 -translate-x-1/2 w-[88%] sm:w-[90%] h-full bg-white rounded-2xl sm:rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.08)] border border-slate-100 z-10 p-4 sm:p-8 flex flex-col">
                <div className="w-full flex justify-between items-start mb-6">
                   <div>
                      <h3 className="font-Gilroy text-xl sm:text-2xl font-bold text-slate-900">Revenue over time</h3>
                      <p className="font-Gilroy text-sm text-slate-400 mt-1">Content Performance</p>
                   </div>
                   <div className="flex bg-slate-50 rounded-lg p-1 text-xs font-Gilroy">
                      <span className="text-blue-500 bg-white shadow-sm px-3 py-1.5 rounded-md font-medium">Revenue</span>
                      <span className="text-slate-500 px-3 py-1.5 rounded-md">Orders</span>
                   </div>
                </div>
                
                {/* Fake Graph */}
                <div className="flex-1 relative w-full pt-10">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex flex-col justify-between">
                     <div className="w-full h-[1px] bg-transparent"></div>
                     <div className="w-full h-[1px] bg-slate-100 border-t border-dashed border-slate-200"></div>
                     <div className="w-full h-[1px] bg-transparent pt-4">
                        {/* X-axis ticks */}
                        <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-Gilroy">
                           <span>08</span><span>15</span><span>22</span><span>28</span>
                        </div>
                     </div>
                  </div>
                  {/* Line SVG */}
                  <svg className="w-full h-full relative z-10" preserveAspectRatio="none" viewBox="0 0 100 50">
                    <path d="M0 45 Q 10 38, 20 30 T 40 25 T 60 18 T 80 15 T 100 5" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
                    
                    {/* Glowing highlight circle */}
                    <circle cx="20" cy="30" r="1.5" fill="#60A5FA" />
                    <circle cx="20" cy="30" r="4" fill="none" stroke="#BFDBFE" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>

              {/* Right Tilted floating speech bubble */}
              <div className="absolute bottom-4 sm:bottom-8 sm:-right-8 right-0 w-[50%] sm:w-[45%] bg-white rounded-xl sm:rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] border border-slate-100 z-20 transform -rotate-6 p-3 sm:p-6 pb-6 sm:pb-8">
                 <p className="text-xs sm:text-sm font-Gilroy text-slate-500 leading-relaxed tracking-wide">
                   Meta shares fell as investors worried about rising AI spending, margin pressure, and a broader tech sell-off last week globally.
                 </p>
                 {/* Speech bubble tail pointer */}
                 <div className="absolute left-6 -top-3 w-6 h-6 bg-white border-l border-t border-slate-100 transform rotate-45 z-[-1]"></div>
              </div>

            </div>
          </SwipeUp>

        </motion.section>
      </BackgroundLines>
    </div>
  );
}
