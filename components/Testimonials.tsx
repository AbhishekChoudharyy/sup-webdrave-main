"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import { useEffect, useRef, useState } from "react";
import SwipeUp from "./Animation/SwipeUp";
import { CountUpNumber } from "./Animation/CountUpNumber";

const OUTER_RADIUS = 300;
const INNER_RADIUS = 240;

/* ------------------ TYPES ------------------ */

type Testimonial = {
  name: string;
  role: string;
  image: string;
  rating: number;
  content: string;
  gradient: "purple" | "green";
};

/* ------------------ TESTIMONIALS ------------------ */

const testimonials: Testimonial[] = [
  {
    name: "Aman Modan",
    role: "Founder of Animeal",
    image: "/images/testimonial/person.png",
    rating: 5,
    content:
      "Working with this team completely changed how our brand performs on social. The content felt natural, creator-led, and perfectly aligned with our audience.",
    gradient: "purple",
  },
];

/* ------------------ MAIN COMPONENT ------------------ */

export default function WorkedWithOrbit({
  data,
  testimonialsList,
  sectionNumber = "04",
}: {
  data: any;
  testimonialsList: any[];
  sectionNumber?: string;
}) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [outerRotation, setOuterRotation] = useState(-7);
  const [innerRotation, setInnerRotation] = useState(7);

  const [outerRadius, setOuterRadius] = useState(300);
  const [innerRadius, setInnerRadius] = useState(240);

  const outerOrbit =
    testimonialsList
      ?.filter((t: any) => t.orbitRing === "outer")
      .map((t: any) => ({
        src: t.orbitSrc,
        alt: t.orbitAlt || "",
        angle: t.orbitAngle || 0,
        width: 56,
        height: 56,
      })) || [];

  const innerOrbit =
    testimonialsList
      ?.filter((t: any) => t.orbitRing === "inner")
      .map((t: any) => ({
        src: t.orbitSrc,
        alt: t.orbitAlt || "",
        angle: t.orbitAngle || 0,
        width: 48,
        height: 48,
      })) || [];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setOuterRadius(160);
        setInnerRadius(120);
      } else {
        setOuterRadius(300);
        setInnerRadius(240);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.3 }, // start when ~30% visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    let lastScroll = window.scrollY;

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const delta = currentScroll - lastScroll;

      setOuterRotation((prev) => prev + delta * 0.02);
      setInnerRotation((prev) => prev - delta * 0.02);

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [inView]);

  return (
    <div
      ref={sectionRef}
      className="relative flex flex-col w-full gap-8 items-center mt-16 md:mt-24">
      {/* CENTER TEXT */}
      <div className="z-10 w-full mt-46 text-center">
        <div className=" justify-center gap-1">
          <SwipeUp delay={0.1}>
            <span className="text-xs font-medium text-number">
              {sectionNumber || data?.sectionNumber || "04"}
            </span>
          </SwipeUp>

          <SwipeUp delay={0.1}>
            <p className="text-xl font-semibold">
              {data?.sectionLabel || "Testimonials"}
            </p>
          </SwipeUp>
        </div>
        <SwipeUp delay={0.2}>
          <h2 className="mt-2 text-5xl font-medium leading-tight">
            {data?.headingLine1 || "Worked with"} <br />
            <span className="font-light font-heading">
              <CountUpNumber value={data?.headingCount || 300} />
            </span>{" "}
            {data?.headingLine2 || "Clients"}
          </h2>
        </SwipeUp>
      </div>

      {/* OUTER ORBIT */}
      <div
        className="absolute h-80 w-80 md:h-150 md:w-150 rounded-full border border-[#985AFF33]"
        style={{
          transform: `rotate(${outerRotation}deg)`,
        }}>
        {outerOrbit.map((logo, i) => (
          <OrbitLogo key={i} {...logo} radius={outerRadius} />
        ))}
      </div>

      {/* INNER ORBIT */}
      <div
        className="absolute top-15 h-60 w-60 md:h-120 md:w-120 rounded-full border border-[#985AFF33]"
        style={{
          transform: `rotate(${innerRotation}deg)`,
        }}>
        {innerOrbit.map((logo, i) => (
          <OrbitLogo key={i} {...logo} radius={innerRadius} />
        ))}
      </div>

      {/* TESTIMONIAL SLIDER */}
      <div className=" w-full">
        <Swiper
          modules={[Autoplay]}
          slidesPerView="auto"
          spaceBetween={32}
          loop
          speed={4000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          allowTouchMove={false}
          className="w-full overflow-visible px-12">
          {(testimonialsList?.length > 0 ? testimonialsList : testimonials).map(
            (t: any, i: number) => (
              <SwiperSlide
                key={i}
                className="!w-auto overflow-visible">
                <TestimonialCard testimonial={t} />
              </SwiperSlide>
            ),
          )}
        </Swiper>
      </div>
    </div>
  );
}

/* ------------------ ORBIT LOGO ------------------ */

function OrbitLogo({
  angle,
  radius,
  width,
  height,
  src,
  alt,
}: {
  angle: number;
  radius: number;
  width: number;
  height: number;
  src: string;
  alt: string;
}) {
  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        transform: `translate(-50%, -50%) rotate(${angle}deg) translate(${radius}px)`,
      }}>
      <div
        className="flex items-center justify-center rounded-full bg-white shadow"
        style={{
          width,
          height,
          transform: `rotate(-${angle}deg)`,
        }}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            width={200}
            height={200}
            className=" object-cover rounded-full"
          />
        ) : (
          <div className="w-full h-full bg-gray-100 rounded-full" />
        )}
      </div>
    </div>
  );
}

/* ------------------ TESTIMONIAL CARD ------------------ */

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { name, role, image, rating, content, gradient } = testimonial;

  return (
    <div
      className={`relative rounded-3xl p-8 w-80 ${gradient == "purple" ? "text-background" : "text-foreground mt-20"}`}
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
      <p className="font-Gilroy text-sm leading-relaxed mb-6">{content}</p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        {/* User */}
        <div className="flex items-center gap-3">
          <Image
            src={image}
            width={40}
            height={40}
            alt={name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-Gilroy ">{name}</p>
            <p className="text-[8px] font-Gilroy">{role}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${gradient == "purple" ? "fill-[#985AFF]" : "fill-white"}`}
              viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.122-6.545L.488 6.91l6.561-.954L10 0l2.951 5.956 6.561.954-4.756 4.635 1.122 6.545z" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}
