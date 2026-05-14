"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CustomVideoProps {
  src: string;
  className?: string;
  poster?: string;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  aspectRatio?: string;
  autoPlay?: boolean;
  hideControls?: boolean;
  preload?: "auto" | "metadata" | "none";
  onPlayingChange?: (isPlaying: boolean) => void;
}

export default function CustomVideo({
  src,
  className = "",
  poster = "",
  loop = true,
  muted = true,
  playsInline = true,
  aspectRatio = "aspect-video",
  autoPlay = false,
  hideControls = false,
  preload = "metadata",
  onPlayingChange,
}: CustomVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(muted);
  const [showControls, setShowControls] = useState(!hideControls);
  const [isHovered, setIsHovered] = useState(false);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Video Platform Detection
  const videoInfo = useMemo(() => {
    if (!src) return { type: "direct", id: null };
    
    // Robust Vimeo ID extraction
    const vimeoMatch = src.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(?:.*\/)?(\d+)/);
    if (vimeoMatch) return { type: "vimeo", id: vimeoMatch[1] };
    
    // Robust YouTube ID extraction
    const ytMatch = src.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    if (ytMatch) return { type: "youtube", id: ytMatch[1] };
    
    return { type: "direct", id: null };
  }, [src]);

  const isExternal = videoInfo.type !== "direct";

  const onPlayingChangeRef = useRef(onPlayingChange);
  useEffect(() => {
    onPlayingChangeRef.current = onPlayingChange;
  }, [onPlayingChange]);

  useEffect(() => {
    onPlayingChangeRef.current?.(isPlaying);
    return () => {
      if (isPlaying) {
        onPlayingChangeRef.current?.(false);
      }
    };
  }, [isPlaying]);

  // Handle Autoplay for Direct Video
  useEffect(() => {
    if (autoPlay && !isExternal && videoRef.current) {
      // Force muted for autoplay to work
      videoRef.current.muted = true;
      videoRef.current.play().catch(err => {
        console.warn("Autoplay failed:", err);
        // Sometimes play() needs to be triggered after a short timeout if the source is still swapping
        setTimeout(() => {
          videoRef.current?.play().catch(() => {});
        }, 100);
      });
    }
  }, [autoPlay, isExternal, src]); // Added src to dependencies to re-trigger on source change

  // Handle Play/Pause for External Iframes
  useEffect(() => {
    if (!isExternal || !iframeRef.current) return;

    const message = isPlaying 
      ? (videoInfo.type === "vimeo" ? '{"method":"play"}' : '{"event":"command","func":"playVideo","args":""}')
      : (videoInfo.type === "vimeo" ? '{"method":"pause"}' : '{"event":"command","func":"pauseVideo","args":""}');
    
    // Add a small delay if it's the initial load
    const timeout = setTimeout(() => {
      iframeRef.current?.contentWindow?.postMessage(message, "*");
    }, 500);

    return () => clearTimeout(timeout);
  }, [isPlaying, isExternal, videoInfo.type]);

  // Handle Mute for External Iframes
  useEffect(() => {
    if (!isExternal || !iframeRef.current) return;

    if (videoInfo.type === "vimeo") {
      // Vimeo expects boolean for setMuted and 0-1 for setVolume
      const muteMsg = `{"method":"setMuted", "value":${isMuted}}`;
      const volMsg = `{"method":"setVolume", "value":${isMuted ? 0 : 1}}`;
      
      // Send both to be safe
      const win = iframeRef.current.contentWindow;
      win?.postMessage(muteMsg, "*");
      win?.postMessage(volMsg, "*");
    } else if (videoInfo.type === "youtube") {
      const message = isMuted 
        ? '{"event":"command","func":"mute","args":""}'
        : '{"event":"command","func":"unMute","args":""}';
      iframeRef.current.contentWindow?.postMessage(message, "*");
    }
  }, [isMuted, isExternal, videoInfo.type]);

  const handleContainerClick = (e: React.MouseEvent) => {
    if (hideControls) {
      togglePlay(e);
      return;
    }; 
    if (!showControls && isPlaying) {
      setShowControls(true);
      resetControlsTimeout();
      return;
    }
    togglePlay(e);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isExternal) {
      setIsPlaying(!isPlaying);
    } else if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
    setShowControls(true);
    resetControlsTimeout();
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isExternal && videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
    resetControlsTimeout();
  };

  const resetControlsTimeout = () => {
    if (hideControls) return;
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  };

  const handleMouseMove = () => {
    if (hideControls) return;
    if (!showControls) {
      setShowControls(true);
    }
    resetControlsTimeout();
  };

  useEffect(() => {
    if (isPlaying) {
      handleMouseMove();
    }
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlaying]);

  // Stabilize iframe URLs to prevent reload on state change
  const iframeSrc = useMemo(() => {
    if (!isExternal) return "";
    
    if (videoInfo.type === "vimeo") {
      return `https://player.vimeo.com/video/${videoInfo.id}?autoplay=${autoPlay ? 1 : 0}&muted=${muted ? 1 : 0}&controls=0&loop=${loop ? 1 : 0}&autopause=0&playsinline=1&api=1`;
    } else if (videoInfo.type === "youtube") {
      return `https://www.youtube.com/embed/${videoInfo.id}?autoplay=${autoPlay ? 1 : 0}&loop=${loop ? 1 : 0}&playlist=${videoInfo.id}&mute=${(autoPlay || muted) ? 1 : 0}&controls=0&playsinline=1&enablejsapi=1`;
    }
    return "";
  }, [videoInfo.id, videoInfo.type, autoPlay, loop, muted, isExternal]);

  return (
    <div 
      className={`relative group overflow-hidden bg-black ${aspectRatio} ${className} ${hideControls ? "cursor-default" : "cursor-pointer"} rounded-xl`}
      onMouseMove={handleMouseMove}
      onClick={handleContainerClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {videoInfo.type === "vimeo" ? (
        <iframe
          ref={iframeRef}
          src={iframeSrc}
          className="w-full h-full object-cover scale-[1.02]"
          allow="autoplay; fullscreen; picture-in-picture"
          style={{ pointerEvents: "none" }}
        />
      ) : videoInfo.type === "youtube" ? (
        <iframe
          ref={iframeRef}
          src={iframeSrc}
          className="w-full h-full object-cover scale-[1.02]"
          allow="autoplay; fullscreen; picture-in-picture"
          style={{ pointerEvents: "none" }}
        />
      ) : (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          loop={loop}
          muted={isMuted}
          autoPlay={autoPlay}
          playsInline={playsInline}
          preload={preload}
          onLoadedData={() => {
            if (autoPlay && videoRef.current) {
              videoRef.current.muted = isMuted; // Use actual state
              videoRef.current.play().catch(() => {});
            }
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="w-full h-full object-cover"
        />
      )}

      {/* 0. Manual Thumbnail Overlay (Show if not playing and poster exists) */}
      <AnimatePresence>
        {!isPlaying && poster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[5] pointer-events-none"
          >
            <Image 
              src={poster} 
              alt="Thumbnail" 
              fill
              sizes="(max-width: 1200px) 100vw, 800px"
              className="object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>


      {/* 2. SIMPLE FLOATING BUTTONS (When standard controls are hidden OR when video is paused) */}
      <AnimatePresence>
        {(hideControls || !isPlaying) && (isHovered || !isPlaying) && (
          <>
            {/* Play/Pause on Left */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 z-20"
            >
              <button 
                type="button"
                onClick={togglePlay}
                className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-black/60 transition-all active:scale-90"
              >
                {isPlaying ? <Pause size={14} className="sm:w-[18px] sm:h-[18px]" fill="white" /> : <Play size={14} className="sm:w-[18px] sm:h-[18px] ml-0.5" fill="white" />}
              </button>
            </motion.div>

            {/* Mute on Right */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 z-20"
            >
              <button 
                type="button"
                onClick={toggleMute}
                className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-black/60 transition-all active:scale-90"
              >
                {isMuted ? <VolumeX size={14} className="sm:w-[18px] sm:h-[18px]" /> : <Volume2 size={14} className="sm:w-[18px] sm:h-[18px]" />}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

