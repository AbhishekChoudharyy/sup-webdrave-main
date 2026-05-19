"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, cubicBezier } from "framer-motion";

/* ----------------------------- types ----------------------------- */

type IconItem = {
  id?: number | string;
  src?: string;
  label?: string;
  bgColor?: string;
};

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

/* ---------------------- responsive config ------------------------ */

const sizes = {
  mobile: {
    item: 40,
    overlap: 22,
    border: 2,
  },
  desktop: {
    item: 72,
    overlap: 42,
    border: 4,
  },
};

/* ----------------------- hooks ---------------------------------- */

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

/* ----------------------- component -------------------------------- */

interface OverlappingImagesProps {
  items?: IconItem[];
}

const OverlappingImages: React.FC<OverlappingImagesProps> = ({ items }) => {
  const isMobile = useIsMobile();
  const config = isMobile ? sizes.mobile : sizes.desktop;

  const displayIcons = items && items.length > 0 ? items : defaultIcons;

  // container width = first item + visible part of remaining items
  const containerWidth =
    config.item +
    (displayIcons.length - 1) * (config.item - config.overlap);

  // We only animate the width on desktop (non-mobile) to avoid layout shifts on mobile
  const parentAnims = isMobile 
    ? {} 
    : {
        initial: { width: sizes.desktop.item },
        animate: { width: containerWidth },
        transition: {
          duration: 2,
          delay: 2.2,
          ease: easing,
        }
      };
  return (
    <motion.div
      className="flex items-end w-auto max-sm:!w-auto"
      {...parentAnims}
    >
      {displayIcons.map((icon, index) => (
        <motion.div
          key={icon.id || index}
          initial={isMobile ? { opacity: 0 } : { opacity: 0, scale: 0, x: -20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            delay: isMobile ? 0.3 + index * 0.05 : 2.2 + index * 0.1,
            duration: 0.5,
            ease: easing,
          }}
          className={`relative flex items-center justify-center rounded-full text-xs font-semibold cursor-pointer w-8 h-8 sm:w-[72px] sm:h-[72px] border-[1.5px] sm:border-[4px] border-white ${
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
              sizes="(max-width: 640px) 48px, 72px"
              className="rounded-full object-cover"
            />
          ) : (
            <span className="text-sm font-semibold text-black">
              {icon.label}
            </span>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default OverlappingImages;