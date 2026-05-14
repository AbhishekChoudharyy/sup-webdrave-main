"use client";

import React from "react";
import Image from "next/image";
import TextWithCross from "./small/TextWithCross";
import ConnectButton from "./Animation/ConnectButton";
import SwipeUp from "./Animation/SwipeUp";
import { InstagramIcon, LinkedinIcon, XIcon } from "lucide-react";
import { usePathname } from "next/navigation";

const Founders = ({ data, teamList }: { data?: any; teamList?: any[] }) => {
  const pathname = usePathname();
  const displayFounders = teamList?.length ? teamList : founders;

  return (
    <section
      key={pathname}
      id="founder-section"
      className="relative w-full px-4 md:px-16 lg:px-10 py-16 max-w-[94vw] mx-auto"
    >
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:justify-between gap-6 mb-12">
        <div className="flex gap-1 items-center">
          <SwipeUp delay={0.2}>
            <span className="text-xs text-primary">{data?.sectionNumber || "01"}</span>
          </SwipeUp>
          <SwipeUp delay={0.2}>
            <p className="font-Gilroy font-medium text-lg sm:text-xl">
              {data?.sectionLabel || "Founders"}
            </p>
          </SwipeUp>
        </div>

        <SwipeUp delay={0.2}>
          <h3 className="font-Gilroy font-bold leading-[1.1] text-4xl sm:text-5xl lg:text-7xl">
            {data?.headingLine1 || "The"}{" "}
            <TextWithCross text={data?.headingCrossWord || "People"} top={20} left={0} />{" "}
            {data?.headingLine2 || "Behind"} <br />
            {data?.headingLine3 || "the"}{" "}
            <span className="bg-primary-2 text-background px-2 inline-block">
              {data?.headingAccentWord || "Brand"}
            </span>
          </h3>
        </SwipeUp>
      </div>

      {/* FOUNDERS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        {displayFounders.map((founder, i) => (
          <div key={founder.name} className="flex flex-col lg:flex-row lg:gap-8 items-start">
            <div className="relative w-full lg:w-1/2 aspect-square overflow-hidden rounded-[2rem] bg-gray-100 mb-6 lg:mb-0 border-violet-100 shadow-sm transition-all duration-700 hover:shadow-xl group flex-shrink-0">
              {founder.image ? (
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-gray-200 uppercase">
                  {founder.name?.charAt(0)}
                </div>
              )}
            </div>

            <div className="flex flex-col w-full">
              <div className="flex justify-between items-end mb-2">
                <h4 className="text-3xl md:text-4xl lg:text-4xl font-heading leading-tight transition-colors duration-500 hover:text-primary">
                  <span className="text-transparent stroke-text text-xl lg:text-2xl">0{i + 1}</span>
                  <br />
                  {founder.name}
                </h4>
              </div>
              
              <div className="text-sm font-Gilroy text-[#2E2E2E] mb-4">
                <p className="font-bold">{founder.role}</p>
                {founder.subtitle && (
                  <p className="text-xs opacity-70">
                    {founder.subtitle}
                  </p>
                )}
              </div>

              <span className="block h-px w-full bg-violet-200 mb-4" />

              <p className="text-sm lg:text-base leading-relaxed font-Gilroy text-[#4D4D4D] mb-6">
                {founder.description}
              </p>

              <div className="mt-auto">
                <ConnectButton socials={founder.socials} href={founder.connectLink || "/contact-us"} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Founders;

export const founders = [
  {
    index: "01",
    name: "Khushi",
    role: "Founder & CEO",
    subtitle: "Content Creator",
    image: "/images/khushi.png",
    description:
      "Khushi brings the creative vision behind Social Up Marketing. With a strong understanding of content, branding, and audience behavior, she focuses on crafting authentic narratives that connect brands with people. Her approach blends creativity with clarity, ensuring every piece of content feels real, relevant.",
    socials: [
      { icon: <InstagramIcon size={20} /> as React.ReactNode, href: "https://www.instagram.com/aditya_bansal.10/" },
      { icon: <LinkedinIcon size={20} /> as React.ReactNode, href: "https://www.linkedin.com/in/aditya-bansal7/" },
      { icon: <XIcon size={20} /> as React.ReactNode, href: "https://x.com/aditya_bansal_7" },
    ],
  },
  {
    index: "02",
    name: "Aman",
    role: "Co-Founder & CTO",
    subtitle: "Social Media Strategist",
    image: "/images/aman.png",
    description:
      "Aman leads strategy and performance at Social Up Marketing. With a results-driven mindset, he specializes in building social systems that scale visibility and engagement. From planning to execution, his focus is on turning ideas into measurable growth through smart strategy and consistent execution.",
    socials: [],
  },
];
