import React from "react";

const TextWithCross = ({
  text,
  top,
  left,
  className = "",
}: {
  text: string;
  top: number;
  left: number;
  className?: string;
}) => {
  return (
    <div className={`relative inline-block font-heading ${className}`}>
      {/* Text */}
      <span className="relative z-0">{text}</span>

      {/* SVG overlay */}
      <div
        className="absolute w-4 h-4 md:w-7 md:h-7 lg:w-10 lg:h-10 z-10 pointer-events-none"
        style={{
          top: `${top}%`,
          left: `${left}%`,
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 47 47"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_f)">
            <path
              d="M9.82187 10.4401L15.2737 20.6917L5.00003 26.1317L10.4518 36.3833L20.7255 30.9432L26.1773 41.1948L36.451 35.7547L30.9991 25.5031L41.2728 20.063L35.821 9.81148L25.5473 15.2516L20.0955 5.00001L9.82187 10.4401Z"
              fill="var(--color-primary)"
            />
          </g>
          <defs>
            <filter
              id="filter0_f"
              x="0"
              y="0"
              width="46.2728"
              height="46.1948"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur stdDeviation="2.5" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default TextWithCross;
