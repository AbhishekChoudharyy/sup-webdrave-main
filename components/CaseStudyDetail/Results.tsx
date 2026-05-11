import React from "react";
import Word from "../Animation/Word";
import { CountUpNumber } from "../Animation/CountUpNumber";

interface ResultsProps {
  results: string;
  resultscard1: string;
  resultscard1Number: string;
  resultscard2: string;
  resultscard2Number: string;
}

const Results = ({
  results,
  resultscard1,
  resultscard1Number,
  resultscard2,
  resultscard2Number,
}: ResultsProps) => {
  const stats = [
    {
      value: resultscard1Number,
      label: resultscard1,
    },
    {
      value: resultscard2Number,
      label: resultscard2,
    },
  ];

  return (
    <section className="px-4 md:px-10 lg:px-20 pt-16 md:pt-20">
      {/* Header */}
      <div className="flex justify-end gap-1 mb-8">
        <span className="text-xs font-medium text-primary">04</span>
        <p className="text-lg md:text-xl font-semibold">Results</p>
      </div>

      {/* Content */}
      <div className="flex flex-col md:flex-row md:justify-between gap-12 md:gap-20">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-16 flex-1">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col gap-4">
              {/* Value */}
              <span className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground">
               <CountUpNumber value={stat.value} />
              </span>

              {/* Divider */}
              <span className="w-full h-0.5 bg-[#B5B5B5]" />

              {/* Label */}
              <span className="font-Gilroy font-medium text-lg md:text-xl text-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="max-w-3xl ">
          <Word
            extraSpace={false}
            className="text-base md:text-right! md:text-lg lg:text-xl"
            text={results}
          />
        </div>
      </div>
    </section>
  );
};

export default Results;