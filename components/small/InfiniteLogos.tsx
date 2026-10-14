import Image from "next/image";

const logos = [
  "/marquee/vital.svg",
  "/marquee/stitch.svg",
  "/marquee/ness.svg",
  "/marquee/unqork.svg",
  "/marquee/safetywing.svg",
];

export default function InfiniteLogos({ logosList }: { logosList?: any[] }) {
  const finalLogos = logosList?.length ? logosList : logos;

  return (
    <div className="relative w-full overflow-hidden border-y-2 border-foreground bg-background my-14 sm:my-20 py-4 sm:py-6">
      {/* Edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 lg:w-48 bg-linear-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 lg:w-48 bg-linear-to-l from-background to-transparent z-10" />

      {/* Marquee */}
      <div className="flex w-max animate-marquee gap-8 sm:gap-12 lg:gap-16">
        {[...finalLogos, ...finalLogos].map((logo: any, index: number) => (
          <div
            key={index}
            className="flex h-14 items-center justify-center gap-8 sm:gap-12 min-w-24 sm:min-w-32 lg:min-w-40"
          >
            {(logo.src || logo) ? (
              <Image
                src={logo.src || logo}
                alt={logo.alt || (typeof logo === "string" ? `${logo.split("/").pop()?.replace(/\.[^/.]+$/, "") || "Partner"} partner brand logo` : "Partner brand logo")}
                width={64}
                height={32}
                className="w-full h-full object-contain"
              />
            ) : null}

            {/* Divider */}
            <svg
              className="w-5 sm:w-6 lg:w-7"
              viewBox="0 0 40 38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M24.0298 23.0206C21.3526 24.8182 20.18 33.4671 19.9283 37.5668C19.475 28.17 16.7107 23.6885 15.3852 22.6224C13.8379 20.1842 4.48367 18.9195 -3.76701e-05 18.592C4.19899 18.3257 13.2509 17.1356 15.8665 14.5057C18.4821 11.8757 19.8459 3.73943 20.2009 2.57492e-05C20.1706 7.68837 22.36 12.4481 23.4584 13.8669C24.8535 17.0089 35.0635 18.5867 39.9942 18.9828C30.405 18.9199 25.3558 21.6485 24.0298 23.0206Z"
                fill="currentColor"
                className="text-foreground"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}