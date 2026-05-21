"use client";
import { Dot } from "lucide-react";
import Image from "next/image";
import Magnetic from "./Animation/Magnetic";

export function CTA({ data }: { data?: any }) {
  return (
    <>
      {/* Images Section with Center Content */}
      <section className="relative min-h-screen flex flex-col justify-center items-center bg-primary py-16 sm:py-24 md:py-32 text-center overflow-hidden">
        <div
          className="flex flex-col md:flex-row w-fulljustify-between items-center px-4 sm:px-8 md:px-12 lg:px-24 gap-8 md:gap-6 lg:gap-8 mx-auto"
        >
          {/* Left Image - Khushi with Magnetic */}
          {/* <Magnetic>
            <div className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 aspect-square rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 mx-auto">
              {(!data?.media1?.type || data?.media1?.type === "image") ? (
                <Image
                  src={data?.media1?.src || "/images/khushi.png"}
                  alt="CTA Media 1"
                  width={250}
                  height={250}
                  className="object-cover w-full h-full"
                  priority={false}
                />
              ) : (
                <video
                  src={data?.media1?.src}
                  loop
                  muted
                  playsInline
                  className="object-cover w-full h-full"
                />
              )}
            </div>
          </Magnetic> */}

          {/* Center Content */}
          <section className="relative flex flex-col justify-center items-center flex-shrink-0 py-8 md:py-0 w-full md:w-auto">
            <h2 className="text-4xl xs:text-5xl sm:text-6xl lg:text-[96px] pointer-events-none font-Gilroy font-bold leading-none text-black">
              {data?.headingLine1 || "READY TO"}
              <br />
              {data?.headingLine2 || "GROW YOUR"}
              <br />
              {data?.headingLine3 || "BRAND?"}
            </h2>

            {/* Eyes */}
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-[150%] flex gap-8 sm:gap-12 md:gap-20 pointer-events-none z-10">
              <Eye />
              <Eye />
            </div>

            <CTAButton text={data?.ctaText || "Book a Call on Topmate"} href={data?.ctaLink || "/contact-us"} />
          </section>

          {/* Right Image - Aman with Magnetic */}
          {/* <Magnetic>
            <div className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 aspect-square rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 mx-auto">
              {(!data?.media2?.type || data?.media2?.type === "image") ? (
                <Image
                  src={data?.media2?.src || "/images/aman.png"}
                  alt="CTA Media 2"
                  width={250}
                  height={250}
                  className="object-cover w-full h-full"
                  priority={false}
                />
              ) : (
                <video
                  src={data?.media2?.src}
                  loop
                  muted
                  playsInline
                  className="object-cover w-full h-full"
                />
              )}
            </div>
          </Magnetic> */}
        </div>
      </section>
    </>
  );
}


import { useRouter } from "next/navigation";

export default function CTAButton({
  text,
  href,
}: {
  text: string;
  href: string;
}) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(href)}
      className="group mt-12 relative cursor-pointer px-16 py-3 rounded-2xl font-Gilroy flex gap-2 text-white justify-center items-center overflow-hidden bg-black"
    >
      {/* Base */}
      <span className="absolute inset-0 z-0" />

      {/* Wipe animation */}
      <span
        className="
        absolute inset-0 bg-white 
        -translate-y-full
        transition-transform duration-300 ease-out
        group-hover:translate-y-0
        z-0
      "
      />

      {/* Content */}
      <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-black">

        {/* Dot left */}
        <Dot
          className="
          transition-all duration-300
          -translate-x-2
          group-hover:opacity-0
          group-hover:scale-75
          group-hover:translate-x-0
        "
        />

        <span
          className="
          whitespace-nowrap
          transition-all duration-500
          translate-x-2
          group-hover:-translate-x-2
        "
        >
          {text}
        </span>

        {/* Dot right */}
        <Dot
          className="
          opacity-0
          transition-all duration-300
          -translate-x-10
          group-hover:opacity-100
          group-hover:translate-x-2
        "
        />
      </span>
    </button>
  );
}

import { useEffect, useRef } from "react";

function Eye() {
  const eyeRef = useRef<HTMLDivElement>(null);
  const pupilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      if (!eyeRef.current || !pupilRef.current) return;

      const eye = eyeRef.current.getBoundingClientRect();
      const eyeCenterX = eye.left + eye.width / 2;
      const eyeCenterY = eye.top + eye.height / 2;

      const angle = Math.atan2(
        e.clientY - eyeCenterY,
        e.clientX - eyeCenterX
      );

      const maxDistance = eye.width < 80 ? 12 : 25; // smaller movement on small screens
      const x = Math.cos(angle) * maxDistance;
      const y = Math.sin(angle) * maxDistance;

      pupilRef.current.style.transform = `translate(${x}px, ${y}px)`;
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={eyeRef}
      className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-white flex items-center justify-center"
    >
      <div className="w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 relative rounded-full bg-[#212121] flex items-center justify-center">
        <div
          ref={pupilRef}
          className="w-2 h-2 rounded-full bg-white transition-transform duration-75"
        />
      </div>
    </div>
  );
}
