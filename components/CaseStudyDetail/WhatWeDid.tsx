"use client";
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import WipeLeft from "../Animation/WipeLeft";
import SwipeUp from "../Animation/SwipeUp";
import CustomVideo from "../small/CustomVideo";

interface MediaItem {
  type: 'image' | 'video'
  src: string
  alt?: string
}

interface WhatWeDidProps {
  whatWeDid: string;
  images: (string | MediaItem)[];
}

const WhatWeDid = ({ whatWeDid, images }: WhatWeDidProps) => {
  const [swiper, setSwiper] = useState<any>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    if (swiper) {
      if (isVideoPlaying) {
        swiper.disable();
      } else {
        swiper.enable();
      }
    }
  }, [isVideoPlaying, swiper]);

  const normalizeMedia = (item: string | MediaItem): MediaItem => {
    let normalized: MediaItem;
    if (typeof item === 'string') {
      normalized = { type: 'image', src: item };
    } else {
      normalized = { ...item };
    }

    // Auto-detect video type for external platforms
    if (normalized.src && (normalized.src.includes("vimeo.com") || normalized.src.includes("youtube.com") || normalized.src.includes("youtu.be"))) {
      normalized.type = "video";
    }

    return normalized;
  }

  const normalizedMedia = images.map(normalizeMedia);
  const imageItems = normalizedMedia.filter(item => item.type === 'image');
  const videoItems = normalizedMedia.filter(item => item.type === 'video');

  return (
    <section className="mt-20 md:mt-24 flex flex-col items-center px-4 md:px-6">
      {/* Header */}

      <WipeLeft delay={0.2}>
      <div className="flex gap-1">
        <span className="font-HelveticaNowText text-xs text-primary">
          03
        </span>
        <p className="font-Gilroy font-medium text-xl md:text-2xl text-foreground">
          What We Did
        </p>
      </div>
      </WipeLeft>

      {/* Description */}
      <SwipeUp delay={0.2}>
      <p className="mt-5 max-w-5xl text-center font-Gilroy font-medium text-base md:text-xl text-foreground">
        {whatWeDid}
      </p>
      </SwipeUp>

      {/* Images Slider Container */}
      {imageItems.length > 0 && (
        <div className="relative w-full max-w-7xl mt-10 rounded-3xl border border-[#A6A6A6] p-3 overflow-hidden">
          {/* Edge fades */}
          <div className="absolute left-0 top-0 h-full w-16 md:w-24 bg-linear-to-r from-white to-transparent z-30 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-16 md:w-24 bg-linear-to-l from-white to-transparent z-30 pointer-events-none" />
 <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 pointer-events-none z-20 hidden md:block">
            <div className="flex h-full gap-110">
              <span className="w-px bg-[#A6A6A6]" />
              <span className="w-px bg-[#A6A6A6]" />
            </div>
          </div>

          {/* Swiper */}
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView="auto"
            centeredSlides
            initialSlide={Math.floor(imageItems.length / 2)}
            spaceBetween={16}
            pagination={{ clickable: true, el: ".image-pagination" }}
            className="giva-swiper-images"
          >
            {imageItems.map((mediaItem, index) => (
              <SwiperSlide
                key={index}
                className="w-[280px]! sm:w-[400px]! flex items-center"
              >
                <div className="w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                  <Image
                    width={400}
                    height={400}
                    src={mediaItem.src}
                    alt={mediaItem.alt || `image slide ${index + 1}`}
                    className="w-full h-auto max-h-[400px] object-contain"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="image-pagination mt-4 flex justify-center" />
        </div>
      )}

      {/* Videos Slider Container */}
      {videoItems.length > 0 && (
        <div className="relative w-full max-w-7xl mt-10 rounded-3xl border border-[#A6A6A6] p-3 overflow-hidden">
          {/* Center divider (desktop only) */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 pointer-events-none z-20 hidden md:block">
            <div className="flex h-full gap-72">
              <span className="w-px bg-[#A6A6A6]" />
              <span className="w-px bg-[#A6A6A6]" />
            </div>
          </div>

          {/* Edge fades */}
          <div className="absolute left-0 top-0 h-full w-16 md:w-24 bg-linear-to-r from-white to-transparent z-30 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-16 md:w-24 bg-linear-to-l from-white to-transparent z-30 pointer-events-none" />

          {/* Swiper */}
          <Swiper
            onSwiper={setSwiper}
            modules={[Navigation, Pagination]}
            slidesPerView="auto"
            centeredSlides
            initialSlide={Math.floor(videoItems.length / 2)}
            spaceBetween={16}
            pagination={{ clickable: true, el: ".video-pagination" }}
            className="giva-swiper-videos"
          >
            {videoItems.map((mediaItem, index) => (
              <SwiperSlide
                key={index}
                className="w-45! sm:w-55! md:w-65! flex items-center"
              >
                <div className="phone-card w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                    <CustomVideo
                      src={mediaItem.src}
                      className="w-full h-full"
                      aspectRatio="aspect-9/16"
                      onPlayingChange={(playing) => setIsVideoPlaying(playing)}
                    />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="video-pagination mt-4 flex justify-center" />
        </div>
      )}
    </section>
  );
};

export default WhatWeDid;