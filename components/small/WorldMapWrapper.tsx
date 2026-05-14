"use client";

import { useState, useEffect } from "react";
import { WorldMapDemo } from "./world-map-demo";
import SectionSkeleton from "@/components/skeletons/SectionSkeleton";

export default function WorldMapWrapper() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="world-map-mount-container min-h-[40vh]">
      {mounted ? <WorldMapDemo /> : <SectionSkeleton />}
    </div>
  );
}
