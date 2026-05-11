"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger);

type Props = {
  serviceData: any;
};

export default function StickyScrollText({ serviceData }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLHeadingElement>(null);
  const scrollIndicatorRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    if (!text1Ref.current || !text2Ref.current) return;

    const split1 = new SplitText(text1Ref.current, {
      type: "lines",
      mask: "lines",
    });

    const split2 = new SplitText(text2Ref.current, {
      type: "lines",
      mask: "lines",
    });

    const lines1 = split1.lines;
    const lines2 = split2.lines;

    // start both texts below
    gsap.set(lines1, { yPercent: 120 });
    gsap.set(lines2, { yPercent: 120 });
    gsap.set(scrollIndicatorRef.current, { opacity: 0.7 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=200%",
        scrub: true,
        pin: true,
      },
    });

    // TEXT 1 ENTER
    tl.to(lines1, {
      yPercent: 0,
      stagger: 0.12,
      ease: "power4.out",
      duration: 0.5,
    });

    // TEXT 1 EXIT (masked upward)
    tl.to(lines1, {
      yPercent: -120,
      stagger: 0.12,
      ease: "power4.in",
      duration: 0.5,
    });

    // TEXT 2 ENTER
    tl.to(
      lines2,
      {
        yPercent: 0,
        stagger: 0.12,
        ease: "power4.out",
        duration: 0.5,
      }
    );

    // TEXT 2 EXIT & SCROLL INDICATOR FADE OUT
    tl.to(
      lines2,
      {
        yPercent: -120,
        stagger: 0.12,
        ease: "power4.out",
        duration: 0.5,
      }
    ).to(
      scrollIndicatorRef.current,
      {
        opacity: 0,
        duration: 0.3,
      },
      "<" // Start at the same time as Text 2 exit
    );

    ScrollTrigger.refresh();
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative h-[100vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">

        {/* TEXT 1 */}
        <h3
          ref={text1Ref}
          className="absolute text-center font-Gilroy font-bold text-4xl lg:text-7xl"
        >
          <span className="block">
            {serviceData.p2titleLine1}{" "}
            <span className="font-normal">
              {serviceData.p2titleCrossWord}
            </span>{" "}
            <span className="text-background px-2 bg-primary">
              {serviceData.p2titleWithBackground}
            </span>
          </span>

          <span className="block">{serviceData.p2titleLine2}</span>
        </h3>

        {/* TEXT 2 */}
        <h3
          ref={text2Ref}
          className="absolute text-center font-Gilroy font-bold text-4xl lg:text-7xl"
        >
          <span className="block">
            {serviceData.p3titleLine1}{" "}
            <span className="font-normal">
              {serviceData.p3titleCrossWord}
            </span>{" "}
            {serviceData.p3titleLine2}{" "}
            <span className="text-background px-2 bg-primary">
              {serviceData.p3titleWithBackground}
            </span>
          </span>

          <span className="block">
            {serviceData.p3titleLine3}{" "}
            <span className="font-normal">
              {serviceData.p3titleCrossWord2}
            </span>{" "}
            {serviceData.p3titleLine4}
          </span>
        </h3>

        <p ref={scrollIndicatorRef} className="absolute bottom-10 text-sm opacity-70">
          {"{ Scroll For More }"}
        </p>

      </div>
    </section>
  );
}