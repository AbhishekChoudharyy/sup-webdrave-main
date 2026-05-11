"use client";

import gsap from "gsap";
import React, { useEffect, useMemo, useRef } from "react";

const journey = [
  {
    date: "Aug, 2024",
    title: "Started Content Creating",
    image: "/images/journey/journey1.png",
    rotate: -3.85,
    translate: "0px",
  },
  {
    date: "Dec, 2024",
    title: "Reel Got Viral",
    image: "/images/journey/journey2.png",
    rotate: 2.28,
    translate: "0px",
  },
  {
    date: "March, 2025",
    title: "Started Our Agency!",
    image: "/images/journey/journey3.png",
    rotate: -3.29,
    translate: "50px",
  },
  {
    date: "Nov, 2025",
    title: "Reached 1B Organic Views",
    image: "/images/journey/journey4.png",
    rotate: 3.43,
    translate: "0px",
  },
  {
    date: "Jan, 2026",
    title: "Served 100+ Brands",
    image: "/images/journey/journey5.png",
    rotate: -4.17,
    translate: "30px",
  },
];

const getRandomLineHeight = () => Math.floor(Math.random() * 40) + 60;

const Journey = ({ data }: { data?: any }) => {
  const journeyItems = data?.items?.length ? data.items : journey;
  const lineCount = journeyItems.length * 5;

  const lineHeights = useMemo(
    () =>
      Array.from({ length: lineCount }, getRandomLineHeight),
    [lineCount],
  );

  return (
    <section className="py-20 sm:py-28 lg:py-32">
      {/* Header */}
      <div className="text-center space-y-3 mb-16 lg:mb-20 px-4">
        <WipeLeft delay={0.2}>
        <div className="flex justify-center gap-1">
          <span className="text-xs font-medium text-primary">{data?.sectionNumber || "02"}</span>
          <p className="text-base sm:text-lg font-semibold">{data?.sectionLabel || "Our Journey"}</p>
        </div>
        </WipeLeft>

        <SwipeUp delay={0.2}>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-Gilroy font-bold">
          {data?.headingLine1 || "How It"} <span className="font-heading font-normal">{data?.headingItalicWord || "All"}</span> {data?.headingLine2 || "Started"}
        </h2>
        </SwipeUp>
      </div>

      {/* Desktop Timeline */}
      <div className="relative mx-auto max-w-7xl hidden lg:block">
        {/* Vertical lines */}
        <div className="absolute inset-0 flex justify-between px-12 pointer-events-none">
          {lineHeights.map((height, i) => (
            <span
              key={i}
              className="w-px bg-gray-200 self-end"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>

        {/* Cards */}
        <div className="relative grid grid-cols-5 gap-24 px-12">
          {journeyItems.map((item: any) => (
            <JourneyCard key={item.date} {...item} />
          ))}
        </div>
      </div>

      {/* Mobile / Tablet Timeline */}
      <div className="lg:hidden px-5 sm:px-10 max-w-2xl mx-auto">
        <div className="space-y-14 border-l border-gray-200 pl-6">
          {journeyItems.map((item: any) => (
            <JourneyCard
              key={item.date}
              {...item}
              mobile
            />
          ))}
        </div>
      </div>
    </section>
  );
};

import Image from "next/image";
import WipeLeft from "./Animation/WipeLeft";
import SwipeUp from "./Animation/SwipeUp";

type Props = {
  date: string;
  title: string;
  image: string;
  rotate: number;
  translate: string;
  mobile?: boolean;
};

const JourneyCard = ({
  date,
  title,
  image,
  rotate,
  translate,
  mobile = false,
}: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (mobile) return;

    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
        },
      });

      gsap.from(imageRef.current, {
        y: 30,
        ease: "none",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.from(dotRef.current, {
        scale: 0,
        duration: 0.4,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 80%",
        },
      });
    });

    return () => ctx.revert();
  }, [mobile]);

  return (
    <div
      ref={cardRef}
      className={`relative flex flex-col items-center ${
        mobile ? "items-start" : ""
      }`}
      style={
        mobile
          ? {}
          : { transform: `rotate(${rotate}deg) translateY(${translate})` }
      }
    >
      {/* Date */}
      <p
        className={`mb-4 text-sm sm:text-base text-[#212121] ${
          mobile ? "" : "mb-10"
        }`}
        style={mobile ? {} : { transform: `rotate(${-rotate}deg)` }}
      >
        {date}
      </p>

      {/* Dot */}
      <span
        ref={dotRef}
        className={`${
          mobile
            ? "absolute -left-7.25 top-2"
            : "absolute top-8"
        } h-3 w-3 bg-primary`}
        style={mobile ? {} : { transform: `rotate(${-rotate}deg)` }}
      />

      {/* Image */}
      <div
        ref={imageRef}
        className="relative z-10 border-4 border-background mb-3 will-change-transform"
      >
        <Image
          src={image}
          alt={title}
          width={180}
          height={260}
          className="object-cover"
        />
      </div>

      {/* Caption */}
      <p className="text-sm font-medium font-Gilroy text-gray-700">
        {title}
      </p>
    </div>
  );
};

export default Journey;