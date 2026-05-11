"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WipeRight from "../Animation/WipeRight";
import CustomVideo from "./CustomVideo";

export default function FloatingVideo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {!open && (
        <motion.div
          layoutId="floating-video"
          className="absolute bottom-10 translate-x-1/2 right-1/2 lg:right-15 lg:translate-x-0 z-40 w-87.5 aspect-video cursor-pointer overflow-hidden rounded-2xl shadow-xl"
          onClick={() => setOpen(true)}>
          <WipeRight delay={0.2}>
            <CustomVideo
              src="/video.mp4"
              className="w-full h-full"
              aspectRatio="aspect-auto"
            />
          </WipeRight>
        </motion.div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}>
            <motion.div
              layoutId="floating-video"
              className="w-[80vw] max-w-250 overflow-hidden rounded-3xl"
              onClick={(e) => e.stopPropagation()}>
              <CustomVideo
                src="/video.mp4"
                className="w-full h-auto"
                aspectRatio="aspect-video"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
