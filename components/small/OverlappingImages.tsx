"use client";

import React from "react";
import Image from "next/image";
import { motion, cubicBezier } from "framer-motion";

/* ----------------------------- types ----------------------------- */

type IconItem = {
  id?: number | string;
  src?: string;
  label?: string;
  bgColor?: string;
};

interface OverlappingImagesProps {
  items?: IconItem[];
}

/* ----------------------------- data ------------------------------ */

const defaultIcons: IconItem[] = [
  { id: 1, src: "/images/overlapping/overlap1.png", bgColor: "#ffffff" },
  { id: 2, src: "/images/overlapping/overlap2.png", bgColor: "#F97316" },
  { id: 3, src: "/images/overlapping/overlap3.png", bgColor: "#000000" },
  { id: 4, src: "/images/overlapping/overlap4.png", bgColor: "#1E40AF" },
  { id: 5, src: "/images/overlapping/overlap5.png", bgColor: "#1E40AF" },
  { id: 6, label: "1K+", bgColor: "var(--color-primary)" },
];

/* ------------------------- animation ----------------------------- */

const easing = cubicBezier(0.16, 1, 0.3, 1);

/* ----------------------- component -------------------------------- */

const OverlappingImages: React.FC<OverlappingImagesProps> = ({ items }) => {
  const displayIcons = items && items.length > 0 ? items : defaultIcons;

  return (
    <div className="flex items-center w-auto shrink-0 select-none">
      {displayIcons.map((icon, index) => (
        <motion.div
          key={icon.id || index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: index * 0.05,
            duration: 0.4,
            ease: easing,
          }}
          className={`relative flex items-center justify-center rounded-full text-xs font-semibold cursor-pointer w-8 h-8 sm:w-[72px] sm:h-[72px] border-[1.5px] sm:border-[4px] border-white shrink-0 ${
            index === 0 ? "ml-0" : "-ml-[18px] sm:-ml-[42px]"
          }`}
          whileHover={{ 
            scale: 1.1, 
            zIndex: 100,
            transition: { duration: 0.2 }
          }}
          style={{
            backgroundColor: icon.bgColor || "#ffffff",
            zIndex: index + 1,
          }}
        >
          {icon.src ? (
            <Image
              src={icon.src}
              alt=""
              fill
              sizes="(max-width: 640px) 32px, 72px"
              className="rounded-full object-cover"
              priority
            />
          ) : (
            <span className="text-[10px] sm:text-sm font-semibold text-black">
              {icon.label}
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default OverlappingImages;