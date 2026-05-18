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

  useEffect(() => {
    const sections = gsap.utils.toArray<HTMLElement>(".stack-section");
    const footerHeight = footerRef.current?.offsetHeight || 0;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stackRef.current,
        start: "top top",
        end: `+=${window.innerHeight * 2 + footerHeight}`,
        scrub: true,
        pin: true,
      },
    });

    // CTA slides over Contact
    tl.fromTo(
      sections[1],
      { y: "100%" },
      { y: "0%" }
    );

    // Footer slides only by its own height
    tl.fromTo(
      sections[2],
      { y: footerHeight },
      { y: 0 }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={stackRef} className="relative h-[100svh] overflow-hidden bg-white">
      <section className="stack-section absolute inset-0 z-10 w-full bg-white overflow-y-auto overscroll-contain scroll-smooth">
        <div className="min-h-max pb-32">
          <ContactUs data={data?.contactUs} sectionNumber={sectionNumber} />
        </div>
      </section>

      <section className="stack-section absolute inset-0 z-20 w-full bg-white overflow-y-auto overscroll-contain scroll-smooth">
        <CTA data={data?.ctaSection} />
      </section>

      <section
        ref={footerRef}
        className="stack-section absolute inset-x-0 bottom-0 z-30 w-full"
      >
        <Footer data={data?.globalBadges} globalBadgeText={data?.globalBadgeText} footerData={data?.footer} />
      </section>
    </div>
  );
}