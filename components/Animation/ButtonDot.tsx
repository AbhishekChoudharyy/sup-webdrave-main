"use client";
import { Dot } from 'lucide-react'
import { useRouter } from 'next/navigation';
import React from 'react'

interface ButtondotProps {
  text: string;
  href?: string;
  className?: string;
  textblack?: boolean;
  dotgap?: number;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const Buttondot = ({
  text,
  href,
  className,
  textblack = false,
  dotgap = 2,
  type = "button",
  onClick
}: ButtondotProps) => {
    const router = useRouter();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (onClick) {
            onClick(e);
        }
        if (href && !e.defaultPrevented) {
            window.location.href = href;
        }
    }

  return (
     <button type={type} onClick={handleClick} className={`group relative cursor-pointer w-full py-2.5 px-8 rounded-xl font-Gilroy flex gap-2 text-background justify-center mt-4 items-center overflow-hidden bg-primary-2 ${className} `} >
          {/* Base background */}
          <span className="absolute inset-0 z-0" />

          {/* Wipe background */}
          <span
            className="absolute inset-0 bg-black -translate-y-full
               transition-transform duration-300 ease-out
               group-hover:translate-y-0 z-0"
          />

          {/* Content */}
          <span className={`relative z-10 transform transition-all duration-300 flex items-center gap-2 ${textblack ? 'text-black group-hover:text-background' : 'text-background'}`}>
            {/* Dot (default) */}
            <Dot
              className={`transition-all duration-300 flex -translate-x-${dotgap}
                 group-hover:opacity-0 group-hover:scale-75 group-hover:translate-x-0`}
            />
            <span className={`transform whitespace-nowrap transition-all duration-500 translate-x-${dotgap} group-hover:translate-x-0`}>
            {text}

            </span>
            {/* Dot (hover) */}
            <Dot
              className={`opacity-0
                 transition-all duration-300
                 -tanslate-x-10
                 group-hover:opacity-100 group-hover:translate-x-${dotgap}`}
            />
          </span>
        </button>
  )
}

export default Buttondot