import React from "react";
import Word from "../Animation/Word";
import WipeLeft from "../Animation/WipeLeft";
import SwipeUp from "../Animation/SwipeUp";

interface CampaignObjectiveProps {
  campaignObjective: string;
}

const CampaignObjective = ({ campaignObjective }: CampaignObjectiveProps) => {
  return (
    <section className="px-4 md:px-10 lg:px-20 pt-10 md:pt-16">
      {/* Label */}
      <WipeLeft delay={0.2}>
      <div className="flex gap-1 mb-6">
        <span className="text-xs font-medium text-primary">02</span>
        <p className="text-lg md:text-xl font-semibold">
          Campaign Objective
        </p>
      </div>
      </WipeLeft>

      {/* Content */}
      <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-16">
        {/* Heading */}

        <SwipeUp delay={0.2} >
        <h3 className="font-Gilroy font-bold text-3xl md:text-5xl lg:text-6xl leading-tight text-foreground max-w-xl">
          Strategic <br />
          <span className="font-heading font-normal">Growth</span>{" "}
          <span className="bg-primary text-background px-2 inline-block">
            Goal
          </span>
        </h3>
        </SwipeUp>

        {/* Description */}
        <div className="max-w-4xl">
          <Word
            extraSpace={false}
            className="text-right! text-base md:text-xl lg:text-3xl"
            text={campaignObjective}
          />
        </div>
      </div>
    </section>
  );
};

export default CampaignObjective;