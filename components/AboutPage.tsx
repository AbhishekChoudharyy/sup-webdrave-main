"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import TextWithCross from "./small/TextWithCross";
import SwipeUp from "./Animation/SwipeUp";
import WipeLeft from "./Animation/WipeLeft";
import Magnetic from "./Animation/Magnetic";
import CustomVideo from "./small/CustomVideo";

export const AboutPage = ({ data }: { data?: any }) => {
  const hero = data?.hero || {};

  return (
    <section className="min-h-[90vh] w-full overflow-hidden flex items-center justify-center relative">
      <div className="flex flex-col items-center justify-center px-6 lg:px-12 w-full max-w-5xl mx-auto min-h-[80vh]">
        {/* CENTER CONTENT */}
        <div className="w-full px-4 sm:px-10 lg:px-0 flex flex-col justify-center items-center text-center mx-auto">
          <SwipeUp delay={0.2}>
            <div className="flex items-center justify-center w-full mb-4">
              <h3 className="font-Gilroy font-medium text-sm sm:text-base whitespace-nowrap px-4 py-2 rounded-full border border-primary/20 bg-primary/5">
                {hero.badge || "About Us"}
              </h3>
            </div>
          </SwipeUp>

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
            <p className="text-sm sm:text-base lg:text-lg font-Gilroy tracking-wide max-w-xl mx-auto opacity-80 leading-relaxed text-[#3D3D3D] mt-6">
              {hero.subtitle || "Helping brands grow through authentic storytelling and performance-driven strategies defined for today's digital audience."}
            </p>
          </SwipeUp>
        </div>
      </div>
    </section>
  );
};
