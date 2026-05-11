"use client";

import React from "react";
import Image from "next/image";
import SwipeUp from "../Animation/SwipeUp";
import { motion } from "framer-motion";

/* ------------------ TYPES ------------------ */

type Testimonial = {
  name: string;
  role: string;
  image: string;
  rating: number;
  content: string;
  gradient: "purple" | "green";
};

/* ------------------ TESTIMONIAL DATA (FALLBACK) ------------------ */

const fallbackTestimonials: Testimonial[] = [
  {
    name: "Aman Modan",
    role: "Founder of Animeal",
    image: "/images/testimonial/person.png",
    rating: 5,
    content: "Working with this team completely changed how our brand performs on social. The content felt natural, creator-led, and perfectly aligned with our audience.",
    gradient: "purple",
  },
  {
    name: "Sarah Chen",
    role: "Marketing Director at ZenPet",
    image: "/images/testimonial/person.png",
    rating: 5,
    content: "The ROI we've seen since launching our UGC campaign with SUP has been phenomenal. Their ability to tell a brand story through real people is unmatched.",
    gradient: "green",
  },
  {
    name: "James Wilson",
    role: "CEO of BarkBox",
    image: "/images/testimonial/person.png",
    rating: 5,
    content: "Minimalist design, maximum impact. The landing pages they built for our Meta Ads traffic increased our conversion rate by 40% in the first month.",
    gradient: "purple",
  }
];

/* ------------------ MAIN COMPONENT ------------------ */

export default function FreshTestimonials({
  data,
  testimonialsList,
  sectionNumber = "04",
  sectionLabel = "Testimonials",
  heading = "Client <span class='font-heading font-light'>Voices.</span>",
  subtext = "",
}: {
  data?: any;
  testimonialsList?: any[];
  sectionNumber?: string;
  sectionLabel?: string;
  heading?: string;
  subtext?: string;
}) {
  const displayList = (testimonialsList && testimonialsList.length > 0) ? testimonialsList : fallbackTestimonials;

  return (
    <section className="px-6 lg:px-20 mt-24 sm:mt-32 overflow-hidden relative w-full">
      <div className="w-full">
        <div className="flex flex-col items-start text-left gap-3 mb-16 sm:mb-24">
          <div className="flex justify-start gap-1 items-center">
            <SwipeUp delay={0.1}>
              <span className="text-xs font-medium text-number">{sectionNumber}</span>
            </SwipeUp>
            <SwipeUp delay={0.1}>
              <p className="text-xl font-semibold text-foreground">
                {sectionLabel}
              </p>
            </SwipeUp>
          </div>
          <SwipeUp delay={0.2}>
            <h2 className="mt-2 text-5xl font-medium leading-tight text-foreground" dangerouslySetInnerHTML={{ __html: heading }} />
          </SwipeUp>
          {subtext && (
            <SwipeUp delay={0.3}>
              <p className="mt-4 text-sm sm:text-base font-Gilroy text-foreground max-w-lg leading-relaxed opacity-80" dangerouslySetInnerHTML={{ __html: subtext }} />
            </SwipeUp>
          )}
        </div>

        {/* INFINITE HORIZONTAL MARQUEE */}
        <div className="relative flex overflow-hidden py-10">
          <motion.div
            className="flex gap-8 lg:gap-12"
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              duration: 30,
              ease: "linear",
              repeat: Infinity,
            }}
            style={{ width: "fit-content" }}
          >
            {/* Double the list to create infinite effect */}
            {[...displayList, ...displayList].map((t: any, i: number) => (
              <div key={i} className="flex-shrink-0">
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </motion.div>

          {/* Masking Gradients for seamless edges */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}

/* ------------------ TESTIMONIAL CARD ------------------ */

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { name, role, image, rating, content, gradient } = testimonial;

  return (
    <div
      className={`relative rounded-3xl p-8 w-80 shadow-[0_15px_45px_rgba(0,0,0,0.05)] ${gradient == "purple" ? "text-background" : "text-foreground"}`}
      style={{
        backgroundImage:
          gradient == "purple"
            ? "radial-gradient(58.32% 58.32% at 50% 50%, #985AFF 0%, rgba(152, 90, 255, 0.5) 100%)"
            : "radial-gradient(58.32% 58.32% at 50% 50%, #B6F65B 0%, rgba(182, 246, 91, 0.53) 100%)",
      }}>
      <div className="absolute top-4">
        <svg
          width="74"
          height="48"
          viewBox="0 0 152 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <path
            opacity="0.5"
            d="M76.3373 96L116.434 0H151.518L130.699 96H76.3373ZM0 96L39.7108 0H75.1807L54.3614 96H0Z"
            fill="white"
          />
        </svg>
      </div>
      {/* Content */}
      <p className="font-Gilroy text-sm leading-relaxed mb-6 font-medium line-clamp-4">{content}</p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        {/* User */}
        <div className="flex items-center gap-3">
          <Image
            src={image}
            width={40}
            height={40}
            alt={name}
            className="w-10 h-10 rounded-full object-cover border border-white/20"
          />
          <div>
            <p className="text-sm font-Gilroy font-bold">{name}</p>
            <p className="text-[9px] font-Gilroy opacity-80 uppercase tracking-tighter">{role}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              className={`w-3 h-3 ${i < rating ? (gradient == "purple" ? "fill-[#B6F65B]" : "fill-white") : "fill-white/20"}`}
              viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.122-6.545L.488 6.91l6.561-.954L10 0l2.951 5.956 6.561.954-4.756 4.635 1.122 6.545z" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}

