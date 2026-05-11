"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import TextWithCross from "./small/TextWithCross";

const faqItems = [
  {
    question: "What services do you offer?",
    answer:
      "We specialize in UGC content creation and social media marketing, helping brands grow through authentic content and performance-driven social strategies.",
  },
  {
    question: "Who do you work with?",
    answer:
      "We work with brands of all sizes across various industries - from early-stage startups looking to build their social presence, to established companies aiming to scale their content strategy and audience engagement.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "While timelines vary depending on your goals and current position, most clients start seeing meaningful engagement improvements within the first 30-60 days. Sustained growth typically builds over 3-6 months of consistent strategy execution.",
  },
  {
    question: "Is your approach organic or paid?",
    answer:
      "We primarily focus on organic growth strategies through authentic content creation and community building. However, we can integrate paid amplification when it aligns with your goals and budget to accelerate results.",
  },
  {
    question: "How do we get started?",
    answer:
      "Getting started is simple - fill out the contact form above or schedule a strategy call. We will discuss your brand, goals, and current challenges to create a customized plan that fits your needs.",
  },
  {
    question: "Do you work with creators or influencers?",
    answer:
      "Yes! We have a network of 3K+ active creators across various niches. We match brands with the right creators to produce authentic, high-performing content that resonates with target audiences.",
  },
];

export function Faqs({ faqsList }: { faqsList?: any[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = faqsList?.length ? faqsList : faqItems;

  return (
    <section className="relative px-6 py-16 md:py-24">
      {/* Background Blob */}
      <div className="absolute hidden md:block top-1/3 left-1/4">
        <svg
          width="250"
          height="180"
          viewBox="0 0 387 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <g filter="url(#filter0_f_174_652)">
            <ellipse
              cx="193.5"
              cy="85"
              rx="125"
              ry="26"
              fill="var(--color-primary)"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_174_652"
              x="0"
              y="-9.5"
              width="387"
              height="189"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="34.25"
                result="effect1_foregroundBlur_174_652"
              />
            </filter>
          </defs>
        </svg>
      </div>

      <div className="mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center gap-1">
            <span className="font-HelveticaNowText text-xs text-primary">
              01
            </span>
            <p className="font-Gilroy font-medium text-2xl text-foreground">
              FAQs
            </p>
          </div>

          <h2 className="mt-3 text-2xl font-Gilroy font-bold text-foreground md:text-4xl lg:text-5xl">
            Everything You{" "}
            <TextWithCross
              text="Need"
              top={20}
              left={-10}
              className="font-normal"
            />{" "}
            to Know!
          </h2>

          <p className="mt-4 text-xs font-Gilroy text-[#636363] md:text-sm">
            We&apos;ve answered the most common ones to help you get clarity
            before we begin.
          </p>
        </div>

        {/* Accordion */}
        <div className="mt-12">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.question} className="border-t border-border">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-5 text-left font-Gilroy"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                >
                  <span className="text-sm text-foreground md:text-base">
                    {item.question}
                  </span>

                  <span className="ml-4 shrink-0">
                    {isOpen ? (
                      <X className="h-4 w-4 text-foreground" />
                    ) : (
                      <Plus className="h-4 w-4 text-muted-foreground" />
                    )}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-40 pb-5" : "max-h-0"
                  }`}
                >
                  <p className="text-base leading-relaxed tracking-wide text-[#636363]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}