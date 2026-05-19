import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Buttondot from './ButtonDot';
import { Dot, GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from 'lucide-react';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

type SocialLink = {
  platform: string;
  href: string;
}

const socialIcons: Record<string, React.ReactNode> = {
  "instagram" : <InstagramIcon />,
  "linkedin" :  <LinkedinIcon />,
  "x" : <XIcon />,
  "github": <GithubIcon />
}

function ConnectButton({ socials = [], href = "/contact-us" }: { socials?: SocialLink[], href?: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const socials = socialsRef.current?.children;
    if (!socials) return;

    // socials start hidden BEHIND button
    gsap.set(socials, {
      scale: 0,
      opacity: 0,
      x: -10,
    });
  }, []);

  const onEnter = () => {
    const space = socials.length > 0 ? (socials.length * 42 + (socials.length - 1) * 12 + 20) : 0;
    // shrink button to the left
    gsap.to(buttonRef.current, {
      width: space > 0 ? `calc(100% - ${space}px)` : "100%",
      transformOrigin: "left center",
      duration: 0.25,
      ease: "power2.out",
    });

    // reveal socials from behind
    gsap.to(socialsRef.current?.children || [], {
      scale: 1,
      opacity: 1,
      x: 0,
      stagger: 0.08,
      duration: 0.35,
      ease: "back.out(1.8)",
      delay: 0.1,
    });
  };

  const onLeave = () => {
    // hide socials back behind
    gsap.to(socialsRef.current?.children || [], {
      scale: 0,
      opacity: 0,
      x: -10,
      stagger: 0.05,
      duration: 0.2,
      ease: "power2.in",
    });

    // restore button
    gsap.to(buttonRef.current, {
      width: "100%",
      duration: 0.25,
      delay: 0.15,
      ease: "power2.out",
    });
  };

  return (
    <>
      {/* MOBILE LAYOUT – DIRECTLY BELOW */}
      <div className="flex flex-col w-full md:hidden">
        <div>
          <Buttondot
            text="Connect With me"
            href={href}
            className="bg-white border border-black rounded-full! w-full"
            textblack
          />
        </div>
        {socials.length > 0 && (
          <div className="flex items-center gap-3 mt-3">
            {socials.map((social, i) => (
              <Link href={social.href} target='_blank' key={i}>
                <Social>{socialIcons[social.platform] ?? <Dot></Dot>}</Social>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* DESKTOP LAYOUT – HOVER ANIMATION */}
      <div
        ref={wrapperRef}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        className="relative w-full hidden md:block"
      >
        {/* SOCIALS – BEHIND */}
        <div
          ref={socialsRef}
          className="absolute mt-4 inset-y-0 right-4 z-0 flex items-center gap-3"
        >
          {socials.map((social, i) => (
            <Link href={social.href} target='_blank' key={i}>
              <Social>{socialIcons[social.platform] ?? <Dot></Dot>}</Social>
            </Link>
          ))}
        </div>

        {/* BUTTON – FRONT */}
        <div ref={buttonRef} className="relative z-10 w-full">
          <Buttondot
            text="Connect With me"
            href={href}
            className="bg-white border border-black rounded-full! w-full"
            textblack
          />
        </div>
      </div>
    </>
  );
}

function Social({ children }: { children: React.ReactNode }) {
  return (
    <div className="border border-black cursor-pointer rounded-full p-1">
      <div className="w-8 h-8 p-1.5 bg-black text-background flex items-center justify-center rounded-full">
        {children}
      </div>
    </div>
  );
}

export default ConnectButton

