"use client";

import { useState, useRef, useEffect } from "react";
import { Dot, Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import Button from "./Animation/Button";
import { motion } from "framer-motion";

const getNavLinks = (services: any[]) => [
  { label: "Home", href: "/", key: "home" },
  {
    label: "Services",
    key: "services",
    dropdown: services.map((svc) => ({
      label: svc.name,
      href: `/services/${svc.slug}`,
    })),
  },
  { label: "Case Studies", href: "/case-studies", key: "case-studies" },
  { label: "About Us", href: "/about-us", key: "about" },
  { label: "Blogs", href: "/blogs", key: "blogs" },
];

export default function NavbarClient({
  activePage,
  initialServices,
}: {
  activePage: string;
  initialServices: any[];
}) {
  const [services] = useState<any[]>(initialServices);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [atTop, setAtTop] = useState(true);

  const closeTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setAtTop(window.scrollY < window.innerHeight - 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = getNavLinks(services);

  const openMenu = (key: string) => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
    setOpenDropdown(key);
  };

  const closeMenuWithDelay = () => {
    closeTimeout.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 100);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const }}
      className={`fixed top-0 z-50 border-x border-b border-bordercolor left-0 right-0 bg-background/80 backdrop-blur-md transition-all duration-300 ${
        atTop ? "mx-5" : "mx-0"
      }`}
    >
      <nav className="mx-auto flex items-center justify-between px-6 py-4">
        {/* LOGO */}
        <Link href="/" onClick={() => setMobileOpen(false)} className="text-3xl font-ClashDisplay font-semibold">
          SUP
        </Link>

        {/* DESKTOP NAV */}
        <ul className="hidden lg:flex items-center gap-8 xl:gap-12 font-Gilroy">
          {navLinks.map((link) =>
            !link.dropdown ? (
              <li key={link.key}>
                <Link
                  href={link.href!}
                  className={`text-sm flex items-center ${
                    activePage === link.key
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {activePage === link.key && <Dot className="mr-1" />}
                  {link.label}
                </Link>
              </li>
            ) : (
              <li
                key={link.key}
                className="relative"
                onMouseEnter={() => openMenu(link.key)}
                onMouseLeave={closeMenuWithDelay}
              >
                {/* Trigger */}
                <div
                  className={`flex items-center gap-1 cursor-pointer text-sm hover:text-foreground ${
                    activePage === link.key
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  } `}
                >
                  {activePage === link.key && <Dot className="" />}
                  {link.label}
                </div>

                {/* DROPDOWN */}
                {openDropdown === link.key && (
                  <div
                    onMouseEnter={() => openMenu(link.key)}
                    onMouseLeave={closeMenuWithDelay}
                    className="absolute left-1/2 top-7 z-50 mt-4 w-72 -translate-x-1/2
                    border border-bordercolor bg-background/95 backdrop-blur
                    shadow-[0_10px_30px_rgba(0,0,0,0.12)]
                    animate-in fade-in slide-in-from-top-2"
                  >
                    <div className="flex flex-col py-2">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="px-5 py-3 text-sm text-muted-foreground
                          hover:bg-muted hover:text-foreground transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            )
          )}
        </ul>

        {/* DESKTOP CTA */}
        <div className="hidden lg:flex">
          <Button text="Contact Us" href="/contact-us" className="" />
        </div>

        {/* MOBILE TOGGLE */}
        <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background px-6 py-6">
          <ul className="flex flex-col gap-5 font-Gilroy">
            {navLinks.map((link) =>
              !link.dropdown ? (
                <li key={link.key}>
                  <Link href={link.href!} onClick={() => setMobileOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ) : (
                <li key={link.key}>
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="flex w-full items-center justify-between"
                  >
                    Services
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileServicesOpen && (
                    <ul className="mt-3 ml-4 flex flex-col gap-3">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </ul>
                  )}
                </li>
              )
            )}
            <li>
              <Button text="Contact Us" href="/contact-us" className="w-min!" onClick={() => setMobileOpen(false)} />
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}
