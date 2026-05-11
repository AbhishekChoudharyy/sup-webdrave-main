"use client";

import { motion } from "framer-motion";
import Word from "./Animation/Word";
import { CountUpNumber } from "./Animation/CountUpNumber";
import Button from "./Animation/Button";
import SwipeUp from "./Animation/SwipeUp";
import WipeLeft from "./Animation/WipeLeft";

export function Stats({ data }: { data: any }) {
  const statsList = data?.items || [];

  return (
    <section className="px-4 sm:px-6 py-10">
      <div className="flex flex-col w-full rounded-[2.5rem] sm:rounded-[4rem] lg:rounded-[6rem] border-t-3 border-primary">
        {/* Top content */}
        <div className="flex flex-col lg:flex-row pt-12 sm:pt-16 lg:pt-20 px-5 sm:px-8 lg:px-10 gap-10 lg:gap-56 w-full">
          {/* Left */}
          <div className="flex gap-2 items-start">
            <SwipeUp delay={0.3}>
              <span className="font-HelveticaNowText text-xs text-number">
                {data?.sectionNumber || "01"}
              </span>
            </SwipeUp>

            <SwipeUp delay={0.3}>
              <p className="text-foreground whitespace-nowrap font-Gilroy font-medium text-xl sm:text-2xl">
                {data?.sectionLabel || "We Bet!"}
              </p>
            </SwipeUp>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-5">
            <SwipeUp delay={0.4}>
              <Word haveBr text={data?.bodyText || ""} />
            </SwipeUp>
            <WipeLeft delay={0.4}>
              <Button
                text={data?.ctaText || "Let's talk"}
                href={data?.ctaLink || "/contact-us"}
                className="mt-4 w-fit"
              />
            </WipeLeft>
          </div>
        </div>

        {/* Stats grid */}
        <div className="px-5 sm:px-8 lg:px-10 pt-16 sm:pt-20 lg:pt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 sm:gap-14 lg:gap-16">
            {statsList.map((stat: any, index: number) => (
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
                  delay: index * 0.15, // faster on scroll
                }}
                className="flex flex-col gap-4">
                {/* Value */}
                <span className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-foreground">
                  <CountUpNumber value={stat.value} />
                </span>

                {/* Divider */}
                <span className="w-full h-0.5 bg-[#B5B5B5]" />

                {/* Label + desc */}
                <div className="flex flex-col gap-1 max-w-[18rem]">
                  <span className="font-Gilroy font-bold text-lg sm:text-xl text-foreground">
                    {stat.label}
                  </span>
                  <span className="font-Gilroy text-xs text-muted-foreground">
                    {stat.desc}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
