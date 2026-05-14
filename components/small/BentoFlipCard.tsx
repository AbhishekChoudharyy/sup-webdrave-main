"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface BentoFlipCardProps {
  category: string;
  title: string;
  description: string;
  accentColor?: string;
  badge?: string;
}

export default function BentoFlipCard({
  category,
  title,
  description,
  accentColor = "#000000",
  badge,
}: BentoFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-full font-Gilroy max-w-[320px] aspect-square cursor-pointer group perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full duration-500 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] as const }}
      >
        {/* Front Side */}
        <div className="absolute inset-0 backface-hidden">
          <div className="h-full bg-white border-2 border-gray-100 rounded-[20px] sm:rounded-[32px] flex flex-col items-center justify-center p-4 sm:p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] group-hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-all duration-500">
            {badge && (
               <div 
                className="absolute top-3 left-3 sm:top-6 sm:left-6 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-bold uppercase tracking-widest bg-gray-50 text-gray-400 border border-gray-100"
              >
                {badge}
              </div>
            )}
            <h2 className="text-xl sm:text-4xl font-bold font-Gilroy text-center text-black tracking-tight leading-tight px-2">
              {title}
            </h2>
            <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-300 group-hover:text-black group-hover:border-black transition-all">
              <span className="text-lg sm:text-xl">+</span>
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <div 
            className="h-full flex flex-col items-center justify-center p-4 sm:p-8 rounded-[20px] sm:rounded-[32px] border-2 border-gray-100 shadow-2xl overflow-hidden relative bg-white"
          >
            {/* Glow Effect */}
            <div 
              className="absolute inset-0 opacity-80"
              style={{ 
                background: `radial-gradient(circle at 50% 50%, ${accentColor} 0%, transparent 100%)`,
                filter: 'blur(20px)'
              }} 
            />
            
            <p className="text-[10px] sm:text-lg font-bold text-center font-Inter leading-relaxed relative z-10 text-black px-1">
              {description}
            </p>
            
            <div className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-black/40 z-10">
              {category}
            </div>
          </div>
        </div>


      </motion.div>

      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
