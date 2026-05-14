"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type WipeLeftProps = {
  children: ReactNode;
  duration?: number;
  delay?: number;
};

export default function WipeRight({
  children,
  duration = 0.8,
  delay = 0,
}: WipeLeftProps) {
  return (
    <div className="relative w-full h-full inline-block overflow-hidden">
      {/* Wipe mask */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1] as const,
        }}
        className="absolute inset-0 z-10"
      />

      {/* Content */}
      <motion.div
        initial={{ x: "100%", opacity: 1 }}
        animate={{ x: "0%", opacity: 1 }}
        transition={{
          duration: duration * 0.75,
          delay: delay + 0.1,
          ease: [0.16, 1, 0.3, 1] as const,
        }}
        className="relative w-full h-full z-0"
      >
        {children}
      </motion.div>
    </div>
  );
}
