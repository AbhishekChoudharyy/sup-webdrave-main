"use client";

import React from "react";
import { motion } from "framer-motion";
import { CountUpNumber } from "@/components/Animation/CountUpNumber";
import SwipeUp from "@/components/Animation/SwipeUp";

interface StatItem {
  value: string;
  label: string;
}

interface WhyUsStripProps {
  stats: StatItem[];
  sectionNumber?: string;
}

export default function WhyUsStrip({ stats, sectionNumber = "03" }: WhyUsStripProps) {
  return (
    <section className="px-4 sm:px-6 py-16 sm:py-20">
      <div className="flex flex-col w-full rounded-[2.5rem] sm:rounded-[4rem] border-t-3 border-primary">
        {/* Header */}
        <div className="flex gap-2 items-start pt-10 sm:pt-14 px-5 sm:px-8 lg:px-10">
          <SwipeUp delay={0.2}>
            <span className="font-HelveticaNowText text-xs text-number">{sectionNumber}</span>
          </SwipeUp>
          <SwipeUp delay={0.2}>
            <p className="text-foreground whitespace-nowrap font-Gilroy font-medium text-xl sm:text-2xl">
              Why Us
            </p>
          </SwipeUp>
        </div>

        {/* Stats grid */}
        <div className="px-5 sm:px-8 lg:px-10 pt-10 sm:pt-14 pb-10 sm:pb-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-14 lg:gap-16">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 18,
                  mass: 0.06,
                  delay: index * 0.15,
                }}
                className="flex flex-col gap-4"
              >
                <span className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-foreground">
                  <CountUpNumber value={stat.value} />
                </span>
                <span className="w-full h-0.5 bg-[#B5B5B5]" />
                <span className="font-Gilroy font-bold text-lg sm:text-xl text-foreground">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
