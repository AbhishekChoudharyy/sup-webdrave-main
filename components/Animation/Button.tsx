"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Button({text, href="/contact-us", className, onClick}: {text: string, href: string, className?: string, onClick?: () => void}) {
  return (
    <div className="group items-center w-min">
      <motion.div whileHover="hover" initial="rest">
        <Link
          href={href}
          onClick={onClick}
          className={`relative flex items-center gap-4 overflow-hidden border group-hover:border border-black rounded-full bg-foreground pl-4 pr-1.5 py-1.5 text-sm text-background font-Gilroy ` + className}
        >
          {/* Expanding background */}
          <motion.span
            variants={{
              rest: {
                scale: 1,
                x: 0,
              },
              hover: {
                scale: 25,
                x: -40,
              },
            }}
            transition={{
              duration: 0.5,
            }}
            className="absolute right-1.5 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-primary"
          />

          {/* Content */}
          <span className="relative whitespace-nowrap group-hover:text-black transform transition duration-500 ease-in-out">
            {text}
          </span>

          <span className="relative group-hover:rotate-45 z-10 flex h-8 w-8 items-center justify-center rounded-full transition transform duration-300 ease-in-out">
            <svg
              width="31"
              height="30"
              viewBox="0 0 31 31"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.9849 9.86433L20.7274 9.86433L20.7274 17.5902"
                stroke="black"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9.88538 20.6827L20.619 9.97214"
                stroke="black"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Link>
      </motion.div>
    </div>
  );
}
