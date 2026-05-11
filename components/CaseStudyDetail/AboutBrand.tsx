import React from "react";
import Word from "../Animation/Word";
import WipeLeft from "../Animation/WipeLeft";

interface AboutBrandProps {
  aboutBrand: string;
}

const AboutBrand = ({ aboutBrand }: AboutBrandProps) => {
  return (
    <section className="px-4 md:px-10 lg:px-20 pt-10 md:pt-16">
      <div className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-12">
        {/* Left label */}

        <WipeLeft delay={0.2}>
        <div className="flex gap-1 shrink-0">
          <span className="text-xs font-medium text-primary">01</span>
          <p className="text-lg md:text-xl font-semibold">
            About Brand
          </p>
        </div>
        </WipeLeft>

        {/* Content */}
        <div className="max-w-4xl">
          <Word
            className=" text-justify hyphens-auto lg:text-right!"
            text={aboutBrand}
          />
        </div>
      </div>
    </section>
  );
};

export default AboutBrand;