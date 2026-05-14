"use client";

import { motion } from "framer-motion";
import { CountUpNumber } from "./Animation/CountUpNumber";

export default function StatItem({ stat, index }: { stat: any, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 18,
        mass: 0.06,
        delay: index * 0.15,
      }}
      className="flex flex-col gap-4"
    >
      {/* Value */}
      <span className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-foreground">
        <CountUpNumber value={stat.value} />
      </span>

      {/* Divider */}
      <span className="w-full h-0.5 bg-[#B5B5B5]" />

      {/* Label + desc */}
      <div className="flex flex-col gap-1 max-w-[18rem]">
        <span className="font-Gilroy font-bold text-lg sm:text-xl text-foreground">
          {stat.label}
        </span>
        <span className="font-Gilroy text-xs text-muted-foreground">
          {stat.desc}
        </span>
      </div>
    </motion.div>
  );
}
