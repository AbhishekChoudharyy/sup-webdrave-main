"use client"
import Image from 'next/image'
import React from 'react'

import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import TextWithCross from './TextWithCross'
import CustomVideo from './CustomVideo';

interface MediaItem {
  type: 'image' | 'video'
  src: string
  alt?: string
  thumbnail?: string
}

const ServiceReelGrid = ({
  media,
  sectionNumber = "01",
  title1 = "Why",
  titleCross = "Us?",
  label = "Results",
  autoPlay = false,
  hideControls = false,
  preload = "metadata",
}: {
  media: (string | MediaItem)[];
  sectionNumber?: string;
  title1?: string;
  titleCross?: string;
  label?: string;
  autoPlay?: boolean;
  hideControls?: boolean;
  preload?: "auto" | "metadata" | "none";
}) => {
  const [swiper, setSwiper] = React.useState<any>(null);
  const [playingVideos, setPlayingVideos] = React.useState<Set<number>>(new Set());
  const [isInView, setIsInView] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const handlePlayingChange = React.useCallback((index: number, isPlaying: boolean) => {
    setPlayingVideos(prev => {
      if (isPlaying && prev.has(index)) return prev;
      if (!isPlaying && !prev.has(index)) return prev;
      
      const next = new Set(prev);
      if (isPlaying) {
        next.add(index);
      } else {
        next.delete(index);
      }
      return next;
    });
  }, []);

  const isAnyVideoPlaying = playingVideos.size > 0;

  React.useEffect(() => {
    if (swiper && swiper.autoplay) {
      if (isAnyVideoPlaying || !isInView) {
        swiper.autoplay.stop();
        // Force-disable autoplay in params as well
        if (swiper.params.autoplay) {
          swiper.params.autoplay.enabled = false;
        }
      } else {
        // Only start if the component is configured for autoplay
        if (!autoPlay) {
          if (swiper.params.autoplay) {
            swiper.params.autoplay.enabled = true;
          }
          swiper.autoplay.start();
        }
      }
    }
  }, [isAnyVideoPlaying, swiper, autoPlay, isInView]);

  const normalizeMedia = (item: string | MediaItem): MediaItem => {
    let normalized: MediaItem;
    if (typeof item === 'string') {
      normalized = { type: 'image', src: item, thumbnail: "" };
    } else {
      normalized = { ...item, thumbnail: (item as any).thumbnail || "" };
    }

    // Auto-detect video type for external platforms
    if (normalized.src && (normalized.src.includes("vimeo.com") || normalized.src.includes("youtube.com") || normalized.src.includes("youtu.be"))) {
      normalized.type = "video";
    }
    
    return normalized;
  }

  return (
    <div ref={containerRef} className='w-full h-full flex flex-col justify-center items-center'>
      <div className="flex justify-end gap-1">
        <span className="text-xs font-medium text-primary">{sectionNumber}</span>
        <p className="text-lg md:text-xl font-semibold">{label}</p>
      </div>
        <h3 className="text-foreground font-Gilroy font-bold text-4xl sm:text-5xl lg:text-6xl">
          {title1}{" "}
          <TextWithCross
            text={titleCross}
            top={32}
            left={-4}
            className="font-normal"
          />
        </h3>
      <div className="relative w-full max-w-7xl mt-10 rounded-3xl border border-[#A6A6A6] p-3 overflow-hidden">
        {/* Center divider (desktop only) */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 pointer-events-none z-20 hidden md:block">
          <div className="flex h-full gap-72">
            <span className="w-px bg-[#A6A6A6]" />
            <span className="w-px bg-[#A6A6A6]" />
          </div>
        </div>

        {/* Edge fades - disabled pointer events to allow dragging */}
        <div className="absolute left-0 top-0 h-full w-16 md:w-32 bg-linear-to-r from-white via-white/80 to-transparent z-30 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-16 md:w-32 bg-linear-to-l from-white via-white/80 to-transparent z-30 pointer-events-none" />

        {/* Navigation Arrows */}
        <div className="absolute inset-y-0 left-1/2 flex items-center z-40" style={{ transform: 'translateX(-50%) translateX(-9rem)' }}>
          <button 
            onClick={() => swiper?.slidePrev()}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/50 backdrop-blur-md border border-gray-200 flex items-center justify-center text-black hover:bg-primary cursor-pointer transition-all shadow-xl active:scale-90"
          >
            <ChevronLeft size={24} />
          </button>
        </div>
        <div className="absolute inset-y-0 right-1/2 flex items-center z-40" style={{ transform: 'translateX(50%) translateX(9rem)' }}>
          <button 
            onClick={() => swiper?.slideNext()}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/50 backdrop-blur-md border border-gray-100 flex items-center justify-center text-black hover:bg-primary cursor-pointer transition-all shadow-xl active:scale-90"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Swiper */}
        <Swiper
          onSwiper={setSwiper}
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView="auto"
          centeredSlides
          initialSlide={media.length > 2 ? 2 : (media.length > 1 ? 1 : 0)}
          spaceBetween={16}
          pagination={{ clickable: true, el: ".giva-pagination" }}
          autoplay={!isInView ? false : (isAnyVideoPlaying ? false : (autoPlay ? false : { delay: 5000, disableOnInteraction: false }))}
          grabCursor={true}
          className="giva-swiper"
        >
          {media.map((item, index) => {
            const mediaItem = normalizeMedia(item)
            return (
              <SwiperSlide
                key={index}
                className="w-40! sm:w-48! md:w-56! flex items-center"
              >
                <div className="phone-card w-full aspect-9/16 flex items-center justify-center overflow-hidden rounded-xl bg-gray-100 shadow-2xl">
                  {mediaItem.type === 'image' ? (
                    <Image
                      width={260}
                      height={520}
                      src={mediaItem.src}
                      alt={mediaItem.alt || `slide ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <CustomVideo
                      src={mediaItem.src}
                      poster={mediaItem.thumbnail}
                      className="w-full h-full"
                      aspectRatio="aspect-auto"
                      autoPlay={autoPlay}
                      hideControls={hideControls}
                      preload={preload}
                      onPlayingChange={(playing) => handlePlayingChange(index, playing)}
                    />
                  )}
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>

        <div className="giva-pagination mt-4 flex justify-center" />
      </div>
    </div>
  )
}


export default ServiceReelGrid