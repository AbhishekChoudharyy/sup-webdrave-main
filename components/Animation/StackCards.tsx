"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ContactUs } from "@/components/ContactUs";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function StackCards({ data, sectionNumber = "05" }: { data: any, sectionNumber?: string }) {
  const stackRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const isFormActiveRef = useRef(false);

  useEffect(() => {
    const sections = gsap.utils.toArray<HTMLElement>(".stack-section");
    const footerHeight = footerRef.current?.offsetHeight || 0;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stackRef.current,
        start: "bottom bottom",
        end: () => `+=${isFormActiveRef.current ? window.innerHeight * 4.5 + footerHeight : window.innerHeight * 2 + footerHeight}`,
        scrub: true,
        pin: true,
      },
    });

    // CTA slides up from below the container after an initial delay (duration: 5.4, offset: +=1.8)
    tl.fromTo(
      sections[1],
      { yPercent: 100 },
      { yPercent: 0, duration: 5.4 },
      "+=1.8"
    );

    // Footer slides up by its own height (duration: 1.8)
    tl.fromTo(
      sections[2],
      { y: footerHeight },
      { y: 0, duration: 1.8 }
    );

    // Dynamic Form Activity detection to make scrolling slower when interacting
    const handleCheck = () => {
      if (!stackRef.current) return;
      const inputs = stackRef.current.querySelectorAll("input, textarea");
      let active = false;
      inputs.forEach((input) => {
        const el = input as HTMLInputElement | HTMLTextAreaElement;
        if (el.value.trim() !== "" || document.activeElement === el) {
          active = true;
        }
      });
      
      if (isFormActiveRef.current !== active) {
        isFormActiveRef.current = active;
        ScrollTrigger.refresh();
      }
    };

    const container = stackRef.current;
    container?.addEventListener("input", handleCheck);
    container?.addEventListener("focusin", handleCheck);
    container?.addEventListener("focusout", handleCheck);

    return () => {
      tl.kill();
      container?.removeEventListener("input", handleCheck);
      container?.removeEventListener("focusin", handleCheck);
      container?.removeEventListener("focusout", handleCheck);
    };
  }, []);

  return (
    <div ref={stackRef} className="relative w-full bg-white overflow-hidden">
      {/* 1. ContactUs dictates the container's natural height and flows normally */}
      <section className="stack-section relative z-10 w-full bg-white">
        <ContactUs data={data?.contactUs} sectionNumber={sectionNumber} />
      </section>

      {/* 2. CTA is pinned to the bottom of the container, ready to slide up */}
      <section className="stack-section absolute bottom-0 left-0 right-0 z-20 w-full bg-white h-[100svh] lg:h-screen">
        <CTA data={data?.ctaSection} />
      </section>

      {/* 3. Footer sits at the bottom, ready to slide up last */}
      <section
        ref={footerRef}
        className="stack-section absolute bottom-0 left-0 right-0 z-30 w-full"
      >
        <Footer data={data?.globalBadges} globalBadgeText={data?.globalBadgeText} footerData={data?.footer} />
      </section>
    </div>
  );
}