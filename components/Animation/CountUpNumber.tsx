"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from "framer-motion";
import { useEffect, useRef } from "react";

type CountUpNumberProps = {
  value: string; // "100+", "1B+", etc.
};

export function CountUpNumber({ value }: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  // ✅ mobile-safe inView detection
  const isInView = useInView(ref, {
    once: true,
    amount: 0.5, // 50% visible = reliable on mobile
  });

  const hasNumber = /\d/.test(value);
  const numericString = value.replace(/[^\d.]/g, "");
  const numeric = Number(numericString);
  const suffix = value.replace(/[\d.]/g, "");

  const count = useMotionValue(0);

  // ✅ convert to string explicitly (Safari fix)
  const display = useTransform(count, (latest) =>
    Math.floor(latest).toString()
  );

  useEffect(() => {
    if (!isInView || !hasNumber) return;

    const controls = animate(count, numeric, {
      duration: 1.2,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [isInView, numeric, count, hasNumber]);

  if (!hasNumber) {
    return <span>{value}</span>;
  }

  return (
    <span ref={ref}>
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}