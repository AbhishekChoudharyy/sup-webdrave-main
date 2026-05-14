"use client";

import Link from "next/link";
import SwipeUp from "./Animation/SwipeUp";
import Buttondot from "./Animation/ButtonDot";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";


export default function Services({ data, services, sectionNumber = "02" }: { data: any, services: any[], sectionNumber?: string }) {

  return (
    <section id="services" className="px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row gap-10 lg:gap-16">
      {/* LEFT */}
      <div className="flex flex-col lg:w-[70%] gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex gap-2 items-center">
            <SwipeUp delay={0.2}>
              <span className="font-HelveticaNowText text-xs text-number">
                {sectionNumber || "02"}
              </span>
            </SwipeUp>
            <SwipeUp delay={0.2}>
              <p className="text-foreground font-Gilroy font-medium text-xl sm:text-2xl">
                {data?.sectionLabel || "Our Services"}
              </p>
            </SwipeUp>
          </div>
          <SwipeUp delay={0.2}>
            <h3 className="text-foreground font-Gilroy font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight">
              {data?.heading?.split(data?.highlightWord)[0] || "Services That Drive "}
              <span className="font-heading font-normal">{data?.highlightWord || "Real"}</span>{" "}
              <span className="text-primary-2">{data?.accentWord || "Growth"}</span>
            </h3>
          </SwipeUp>
        </div>

        <SwipeUp delay={0.2}>
          <p className="text-xs sm:text-sm font-Inter tracking-wide max-w-xl">
            {data?.description}
          </p>
        </SwipeUp>
      </div>

      {/* RIGHT - HORIZONTAL SCROLL */}
        <div className="flex flex-col lg:flex-row gap-6 pb-4 min-w-min">
          {services?.map((svc: any) => (
          <ServiceCard
            key={svc._id || svc.slug}
            title={svc.slug.toUpperCase()}
            items={svc.items || []}
            count={svc.count}
            link={svc.link || `/services/${svc.slug}`}
          />
          ))}
        </div>
    </section>
  );
}

function ServiceCard({
  title,
  items,
  count,
  link,
}: {
  title: string;
  items: string[];
  count: string;
  link: string;
}) {
    const router = useRouter();

  return (
    <motion.div
      className="-translate-x-5 lg:translate-x-0 relative w-100 h-120 hover:cursor-pointer"
      onClick={() => router.push(link)}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1], // premium easing
        delay: Number(count) * 0.3,
      }}
    >
      <div className="absolute inset-0">
        <svg width="100%" height="100%" viewBox="0 0 491 651" fill="none" xmlns="http://www.w3.org/2000/svg">
<mask id="path-1-inside-1_174_3159" fill="white">
<path fillRule="evenodd" clipRule="evenodd" d="M370.89 0C381.158 0 387.323 13.9137 383.558 23.4664C380.654 30.8312 379.06 38.8548 379.06 47.251C379.06 83.0884 408.112 112.14 443.949 112.141C452.308 112.141 460.297 110.56 467.635 107.682C477.171 103.941 491 110.094 491 120.337V625.8C491 639.717 479.717 651 465.8 651H25.2002C11.2826 651 0 639.717 0 625.8V25.2002C0 11.2826 11.2826 0 25.2002 0H370.89Z"/>
</mask>
{/* <path fill-rule="evenodd" clip-rule="evenodd" d="M370.89 0C381.158 0 387.323 13.9137 383.558 23.4664C380.654 30.8312 379.06 38.8548 379.06 47.251C379.06 83.0884 408.112 112.14 443.949 112.141C452.308 112.141 460.297 110.56 467.635 107.682C477.171 103.941 491 110.094 491 120.337V625.8C491 639.717 479.717 651 465.8 651H25.2002C11.2826 651 0 639.717 0 625.8V25.2002C0 11.2826 11.2826 0 25.2002 0H370.89Z" fill="white"/> */}
<path d="M379.06 47.251H378.06V47.251L379.06 47.251ZM443.949 112.141V113.141V113.141V112.141ZM465.8 651V652V652V651ZM383.558 23.4664L382.627 23.0997C379.679 30.5794 378.06 38.7272 378.06 47.251H379.06H380.06C380.06 38.9824 381.63 31.0831 384.488 23.8331L383.558 23.4664ZM379.06 47.251L378.06 47.251C378.06 83.6407 407.56 113.14 443.949 113.141V112.141V111.141C408.664 111.14 380.06 82.5361 380.06 47.251L379.06 47.251ZM443.949 112.141V113.141C452.435 113.141 460.548 111.536 468 108.613L467.635 107.682L467.27 106.751C460.046 109.584 452.181 111.141 443.949 111.141V112.141ZM491 120.337H490V625.8H491H492V120.337H491ZM491 625.8H490C490 639.165 479.165 650 465.8 650V651V652C480.27 652 492 640.27 492 625.8H491ZM465.8 651V650H25.2002V651V652H465.8V651ZM25.2002 651V650C11.8349 650 1 639.165 1 625.8H0H-1C-1 640.27 10.7303 652 25.2002 652V651ZM0 625.8H1V25.2002H0H-1V625.8H0ZM0 25.2002H1C1 11.8349 11.8349 1 25.2002 1V0V-1C10.7303 -1 -1 10.7303 -1 25.2002H0ZM25.2002 0V1H370.89V0V-1H25.2002V0ZM467.635 107.682L468 108.613C472.46 106.863 478.003 107.413 482.442 109.658C486.881 111.902 490 115.716 490 120.337H491H492C492 114.716 488.205 110.331 483.345 107.873C478.485 105.416 472.346 104.76 467.27 106.751L467.635 107.682ZM383.558 23.4664L384.488 23.8331C386.492 18.7483 385.839 12.5832 383.38 7.70101C380.92 2.81867 376.526 -1 370.89 -1V0V1C375.522 1 379.345 4.13817 381.593 8.60087C383.842 13.0637 384.388 18.6318 382.627 23.0997L383.558 23.4664Z" fill="#838383" mask="url(#path-1-inside-1_174_3159)"/>
</svg>

      </div>

      <div className="absolute group top-0 right-0 pr-5">
        <Link href={link}>
          <div className=" relative bg-primary-2 rounded-full flex justify-center items-center h-18 w-18 overflow-hidden">
            {/* Arrow 1 (default) */}
            <svg
              className="absolute transition-transform duration-300 ease-out
                 group-hover:translate-x-14 group-hover:-translate-y-14"
              width="60"
              height="60"
              viewBox="0 0 35 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M14.4277 10.9598L23.0305 10.9598L23.0305 19.5441"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.9839 22.9813L22.9101 11.0807"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Arrow 2 (incoming) */}
            <svg
              className="absolute -translate-x-14 translate-y-14
                 transition-transform duration-300 ease-out
                 group-hover:translate-x-0 group-hover:translate-y-0"
              width="60"
              height="60"
              viewBox="0 0 35 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M14.4277 10.9598L23.0305 10.9598L23.0305 19.5441"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.9839 22.9813L22.9101 11.0807"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </Link>
      </div>

      <div className="p-10">
        <h4 className="text-8xl font-heading leading-10 ">
          <span className=" text-transparent stroke-text">{count}</span>
          <br />
          <span>{title}</span>
        </h4>

        <div className="mt-14">
          {items.map((item, index) => (
            <div className="flex gap-3 p-2" key={index}>
              <svg
                width="21"
                height="19"
                viewBox="0 0 21 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12.1268 11.6175C10.7758 12.5247 10.184 16.8894 10.057 18.9584C9.8282 14.2162 8.43319 11.9546 7.76427 11.4165C6.9834 10.1861 2.26271 9.54788 -2.11e-05 9.38258C2.11905 9.24819 6.68719 8.6476 8.00716 7.32038C9.32713 5.99316 10.0154 1.88712 10.1945 -1.43051e-06C10.1792 3.87998 11.2841 6.28201 11.8385 6.99803C12.5425 8.58366 17.6951 9.37989 20.1834 9.57981C15.3441 9.54808 12.796 10.9251 12.1268 11.6175Z"
                  fill="#313131"
                />
              </svg>
              <p key={index} className="text-xs tracking-wide font-Gilroy">
                {item}
              </p>
            </div>
          ))}
        </div>


        <div
          onClick={e => e.stopPropagation()}
        >
          <Buttondot text="See our Work" href="/case-studies" />
        </div>

      </div>
    </motion.div>
  );
}
