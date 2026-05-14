"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import CustomVideo from "./CustomVideo";

const variants = {
  enter: (direction: number) => {
    return {
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      zIndex: 0,
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    };
  },
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

const MediaCarousel = ({
  mediaArray,
  defaultImg,
  defaultAlt,
  layout,
  className = "",
  priority = false,
}: {
  mediaArray: any[];
  defaultImg: string;
  defaultAlt: string;
  layout?: "vertical" | "rectangle";
  className?: string;
  priority?: boolean;
}) => {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isHovered, setIsHovered] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const items = (Array.isArray(mediaArray) ? mediaArray : mediaArray ? [mediaArray] : [])
    .map(item => {
      let normalized = typeof item === "string" ? { type: "image", src: item, thumbnail: "" } : { ...item };
      
      const isExternalVideo = normalized.src && (
        normalized.src.includes("vimeo.com") || 
        normalized.src.includes("youtube.com") || 
        normalized.src.includes("youtu.be")
      );

      const isDirectVideo = normalized.src && (
        normalized.src.toLowerCase().endsWith(".mp4") || 
        normalized.src.toLowerCase().endsWith(".webm") || 
        normalized.src.toLowerCase().endsWith(".ogg") ||
        normalized.src.toLowerCase().includes("video")
      );

      if (isExternalVideo || isDirectVideo) {
        normalized.type = "video";
      }
      
      return normalized;
    });

  const displayItems =
    items.length > 0
      ? items
      : [{ src: defaultImg, alt: defaultAlt, type: "image", _id: "default" }];

  const index =
    ((page % displayItems.length) + displayItems.length) % displayItems.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  useEffect(() => {
    if (displayItems.length <= 1 || isHovered || isVideoPlaying) return;
    const interval = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(interval);
  }, [page, displayItems.length, isHovered, isVideoPlaying]);

  const current = displayItems[index];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gray-50 mix-blend-normal group ${
        layout === "rectangle" ? "aspect-square" : "aspect-[9/16]"
      } ${className || "w-32"}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}>
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidenceThreshold) {
              paginate(1);
            } else if (swipe > swipeConfidenceThreshold) {
              paginate(-1);
            }
          }}
          className={`absolute rounded-2xl overflow-hidden inset-0 cursor-grab active:cursor-grabbing` + (layout === "rectangle" ? " aspect-square" : " aspect-[9/16]")}>
          {current.type === "video" ? (
            <CustomVideo
              src={current.src}
              poster={current.thumbnail}
              className="w-full h-full"
              aspectRatio="aspect-auto"
              autoPlay={false}
              hideControls={true}
              onPlayingChange={setIsVideoPlaying}
            />
          ) : (
            <Image
              src={current.src || defaultImg}
              alt={current.alt || defaultAlt}
              fill
              sizes="(max-width: 768px) 150px, 200px"
              className="object-cover pointer-events-none"
              draggable="false"
              priority={priority}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {displayItems.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              paginate(-1);
            }}
            className="absolute left-1 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-black/30 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-black/50 backdrop-blur-sm text-xs">
            &#10094;
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              paginate(1);
            }}
            className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-black/30 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-black/50 backdrop-blur-sm text-xs">
            &#10095;
          </button>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
            {displayItems.map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  index === i ? "bg-white scale-125" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MediaCarousel;
