import React from "react";
import Word from "./Animation/Word";
import WipeLeft from "./Animation/WipeLeft";

const Vision = ({ data }: { data?: any }) => {
  return (
    <section className="min-h-[40vh] lg:min-h-[50vh] px-5 sm:px-8 lg:px-10 flex flex-col justify-center">
      <WipeLeft delay={0.2}>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-primary">{data?.sectionNumber ?? "02"}</span>
          <p className="text-base sm:text-lg lg:text-xl font-semibold">
            {data?.headingLine1 || data?.headingAccentWord
              ? `${data.headingLine1 ?? ""} ${data.headingAccentWord ?? ""}`.trim()
              : "Vision & Mission"}
          </p>
        </div>
      </WipeLeft>

      <div className="mt-4 sm:mt-6 max-w-full">
        <Word
          extraSpace={false}
          className="text-left text-lg sm:text-base lg:text-2xl leading-relaxed"
          text={data?.body ?? "Our vision is to build brands that people trust, follow, and remember, while our mission is to help businesses grow through authentic content and strategic social campaigns that turn attention into engagement and engagement into measurable results."}
        />
      </div>
    </section>
  );
};

export default Vision;