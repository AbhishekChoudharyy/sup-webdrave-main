"use client";

import React from "react";
import SwipeUp from "@/components/Animation/SwipeUp";
import WipeLeft from "@/components/Animation/WipeLeft";
import { motion } from "framer-motion";
import { Link } from "lucide-react";

interface LandingHeroProps {
  headline: string;
  subtext: string;
  ctaPrimary?: { text: string; href: string };
  ctaSecondary?: { text: string; href: string } | null;
}

export default function LandingHero({ headline, subtext, ctaPrimary, ctaSecondary }: LandingHeroProps) {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("contact-section")?.scrollIntoView({ behavior: "smooth" });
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
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-[100dvh] relative flex flex-col pt-16 sm:pt-20 justify-center items-center px-4 sm:px-6 overflow-x-hidden"
    >
      {/* Badge */}
      <SwipeUp delay={0.1}>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/5 mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-Gilroy text-xs tracking-wide">Meta Ads Landing</span>
        </div>
      </SwipeUp>

      {/* Headline */}
      <SwipeUp delay={0.2}>
        <h1 className="text-foreground text-center font-Gilroy font-bold text-[1.75rem] xs:text-3xl sm:text-4xl md:text-5xl lg:text-7xl lg:leading-20 max-w-4xl">
          {headline}
        </h1>
      </SwipeUp>

      {/* Subtext */}
      <SwipeUp delay={0.3}>
        <p className="font-Gilroy pt-6 lg:pt-8 max-w-2xl text-center text-sm sm:text-base leading-relaxed text-muted-foreground">
          {subtext}
        </p>
      </SwipeUp>

      {/* CTAs */}
      <WipeLeft delay={0.4}>
        <div className="flex group w-full justify-center gap-4 my-8">
          {ctaPrimary && (
            <a
              href={ctaPrimary.href}
              onClick={scrollToContact}
              className="p-3 px-6 capitalize font-Gilroy tracking-wide text-xs rounded-full bg-foreground text-background hover:bg-primary hover:text-foreground transform transition duration-500 ease-in-out cursor-pointer"
            >
              {ctaPrimary.text}
            </a>
          )}
          {ctaSecondary && (
            <Link
              href={ctaSecondary.href}
              className="p-3 px-6 capitalize font-Gilroy tracking-wide text-xs rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transform transition duration-500 ease-in-out flex items-center gap-1"
            >
              {ctaSecondary.text}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          )}
        </div>
      </WipeLeft>
    </motion.div>
  );
}
