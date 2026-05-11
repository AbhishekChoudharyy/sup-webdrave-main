"use client";

import React from "react";
import Link from "next/link";
import { Home, Sparkles, LayoutGrid, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

interface LandingLayoutProps {
  children: React.ReactNode;
}

export default function LandingLayout({ children }: LandingLayoutProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navItems = [
    { id: "hero-section", icon: Home, label: "Home" },
    { id: "portfolio-section", icon: LayoutGrid, label: "Work" },
    { id: "why-us-section", icon: Sparkles, label: "Why" },
    { id: "contact-section", icon: MessageSquare, label: "Book", primary: true },
  ];

  return (
    <div className="max-w-screen overflow-hidden relative">
      {/* Minimal header — SUP text logo only */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-foreground/5">
        <div className="flex items-center justify-between px-4 sm:px-8 py-3">
          <a href="/" className="text-3xl font-ClashDisplay font-semibold">
            SUP
          </a>
          <button
            onClick={() => scrollToSection("contact-section")}
            className="p-2 px-5 font-Gilroy tracking-wide text-xs rounded-full bg-foreground text-background hover:bg-primary hover:text-foreground transform transition duration-300 ease-in-out cursor-pointer hidden sm:block"
          >
            Get in Touch
          </button>
        </div>
      </header>

      {/* Page content */}
      <main className="pb-24 sm:pb-0">{children}</main>

      {/* iOS-Style Floating Navigation Island */}
      <div className="fixed bottom-6 left-0 right-0 z-[100] sm:hidden pointer-events-none flex justify-center px-4">
        <motion.nav 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 20, stiffness: 100, delay: 0.5 }}
          className="pointer-events-auto bg-white/70 backdrop-blur-2xl border border-black/5 rounded-full px-2 py-2 flex items-center gap-1 shadow-[0_20px_50px_rgba(0,0,0,0.15)] min-w-[280px]"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full transition-all duration-300 group ${
                item.primary 
                  ? "bg-primary text-black shadow-lg shadow-primary/20 ml-2" 
                  : "text-foreground/60 hover:text-foreground hover:bg-black/5"
              }`}
            >
              <item.icon size={18} className={`${item.primary ? "scale-110" : "group-hover:scale-110 transition-transform"}`} />
              <span className={`font-Gilroy font-bold text-xs ${item.primary ? "block" : "hidden sm:block"}`}>
                {item.label}
              </span>
            </button>
          ))}
        </motion.nav>
      </div>
    </div>
  );
}
