"use client";

import React, { useRef, ReactNode } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";

gsap.registerPlugin(SplitText, ScrollTrigger);

type SwipeUpProps = {
  children: ReactNode;
  animateOnScroll?: boolean;
  delay?: number;
  className?: string;
};

export default function SwipeUp({
  children,
  delay = 0,
  className = "",
}: SwipeUpProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const splitRef = useRef<SplitText[]>([]);
  const linesRef = useRef<HTMLElement[]>([]);

  const pathname = usePathname();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      let ctx: gsap.Context;

      document.fonts.ready.then(() => {
        // Double check container still exists
        if (!containerRef.current) return;

        splitRef.current = [];
        linesRef.current = [];

        ctx = gsap.context(() => {
          const elements = Array.from(container.children) as HTMLElement[];

          elements.forEach((element) => {
            const split = new SplitText(element, {
              type: "lines",
              mask: "lines",
              linesClass: "line++",
            });

            splitRef.current.push(split);
            linesRef.current.push(...(split.lines as HTMLElement[]));

            const computedStyle = window.getComputedStyle(element);
            const textIndent = computedStyle.textIndent;

            if (textIndent && textIndent !== "0px" && split.lines.length) {
              (split.lines[0] as HTMLElement).style.paddingLeft = textIndent;
              element.style.textIndent = "0";
            }
          });

          gsap.set(linesRef.current, { y: "100%", opacity: 0 });

          const animationProps: gsap.TweenVars = {
            y: "0%",
            opacity: 1,
            duration: 1.6,
            stagger: 0.1,
            ease: "power3.out",
            delay,
          };

          gsap.to(linesRef.current, {
            ...animationProps,
            scrollTrigger: {
              trigger: container,
              start: "top 85%",
              once: true,
            },
          });

          setTimeout(() => {
            ScrollTrigger.refresh();
          }, 100);

        }, container);
      });

      return () => {
        if (ctx) ctx.revert();
      };
    },
    {
      scope: containerRef,
      dependencies: [pathname],
    },
  );

  return (
    <div key={pathname} ref={containerRef} className={className}>
      {children}
    </div>
  );
}
