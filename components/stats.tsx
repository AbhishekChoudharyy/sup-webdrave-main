import Word from "./Animation/Word";
import Button from "./Animation/Button";
import SwipeUp from "./Animation/SwipeUp";
import WipeLeft from "./Animation/WipeLeft";
import StatItem from "./StatItem";

export function Stats({ data }: { data: any }) {
  const statsList = data?.items || [];

  return (
    <section className="px-4 sm:px-6 py-10">
      <div className="flex flex-col w-full rounded-[2.5rem] sm:rounded-[4rem] lg:rounded-[6rem] border-t-3 border-primary">
        {/* Top content */}
        <div className="flex flex-col lg:flex-row pt-12 sm:pt-16 lg:pt-20 px-5 sm:px-8 lg:px-10 gap-10 lg:gap-56 w-full">
          {/* Left */}
          <div className="flex gap-2 items-start">
            <SwipeUp delay={0.3}>
              <span className="font-HelveticaNowText text-xs text-number">
                {data?.sectionNumber || "01"}
              </span>
            </SwipeUp>

            <SwipeUp delay={0.3}>
              <p className="text-foreground whitespace-nowrap font-Gilroy font-medium text-xl sm:text-2xl">
                {data?.sectionLabel || "We Bet!"}
              </p>
            </SwipeUp>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-5">
            <SwipeUp delay={0.4}>
              <Word haveBr text={data?.bodyText || ""} />
            </SwipeUp>
            <WipeLeft delay={0.4}>
              <Button
                text={data?.ctaText || "Let's talk"}
                href={data?.ctaLink || "/contact-us"}
                className="mt-4 w-fit"
              />
            </WipeLeft>
          </div>
        </div>

        {/* Stats grid */}
        <div className="px-5 sm:px-8 lg:px-10 pt-16 sm:pt-20 lg:pt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 sm:gap-14 lg:gap-16">
            {statsList.map((stat: any, index: number) => (
              <StatItem key={index} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

