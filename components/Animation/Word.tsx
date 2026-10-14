"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Word = ({
  text,
  className,
  extraSpace = true,
  haveBr = false, // 👈 new flag
}: {
  text: string;
  className?: string;
  extraSpace?: boolean;
  haveBr?: boolean;
}) => {
  const containerRef = useRef<HTMLParagraphElement | null>(null);

  // split based on mode
  const lines = haveBr ? text.split(/<br\s*\/?>|\n/) : [text];

  useEffect(() => {
    if (!containerRef.current) return;

    const wordEls = containerRef.current.querySelectorAll(".word-anim");

    gsap.set(wordEls, { opacity: 0 });

    gsap.to(wordEls, {
      opacity: 1,
      ease: "steps(1)",
      stagger: {
        each: 1 / wordEls.length,
      },
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 100%",
        end: "bottom 30%",
        scrub: true,
      },
    });
  }, []);

  return (
    <p
      ref={containerRef}
      className={`${
        !haveBr ? "flex flex-wrap" : ""
      } text-lg  md:text-2xl lg:text-3xl font-Gilroy font-medium ${className}`}
    >
      {extraSpace && <span className="w-20 lg:w-56" />}

      {lines.map((line, lineIndex) => {
        const words = line.split(" ");

        return (
          <React.Fragment key={lineIndex}>
            {words.map((word, index) => (
              <span
                key={index}
                className={`relative ${
                  haveBr ? "" : "mr-4"
                }`}
              >
                {/* ghost */}
                <span className="absolute opacity-15 text-black" aria-hidden="true">
                  {word}
                </span>

                {/* animated */}
                <span className="word-anim text-foreground opacity-0">
                  {word}
                </span>

                {/* spacing for br version */}
                {haveBr && index !== words.length - 1 && " "}
              </span>
            ))}

            {/* line break only if haveBr */}
            {haveBr && lineIndex !== lines.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </p>
  );
};

export default Word;