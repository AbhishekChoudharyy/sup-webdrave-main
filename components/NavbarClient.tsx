"use client";

import { useState, useRef, useEffect } from "react";
import { Dot, Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Button from "./Animation/Button";
import { motion, AnimatePresence } from "framer-motion";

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
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  const closeTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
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
    <header
      className={`fixed top-0 z-50 border-x border-b border-bordercolor left-0 right-0 bg-background/80 backdrop-blur-md ${atTop ? "mx-5" : "mx-0"
        }`}
    >
      <nav className="mx-auto flex items-center justify-between px-6 py-4">
        {/* LOGO */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 }}
        >
          <Link href="/" onClick={() => setMobileOpen(false)} aria-label="Social Up Marketing Home" className="text-3xl font-ClashDisplay font-semibold">
            <Image src="/SUP_logo.png" alt="Social Up Marketing Logo" width={50} height={50} className="invert" />
          </Link>
        </motion.div>

        {/* DESKTOP NAV */}
        <ul className="hidden lg:flex items-center gap-8 xl:gap-12 font-Gilroy">
          {navLinks.map((link) => (
            <motion.li
              key={link.key}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 }}
            >
              {!link.dropdown ? (
                <Link
                  href={link.href!}
                  className={`text-sm flex items-center transition-colors duration-300 ${activePage === link.key
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {activePage === link.key && (
                    <Dot className="mr-1 text-primary" />
                  )}
                  {link.label}
                </Link>
              ) : (
                <div
                  className="relative"
                  onMouseEnter={() => openMenu(link.key)}
                  onMouseLeave={closeMenuWithDelay}
                >
                  {/* Trigger */}
                  <div
                    className={`flex items-center gap-1 cursor-pointer text-sm transition-colors duration-300 ${activePage === link.key
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                      } `}
                  >
                    {activePage === link.key && (
                      <Dot className="text-primary" />
                    )}
                    {link.label}
                  </div>

                  {/* DROPDOWN */}
                  <AnimatePresence>
                    {openDropdown === link.key && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
                        onMouseEnter={() => openMenu(link.key)}
                        onMouseLeave={closeMenuWithDelay}
                        className="absolute left-1/2 top-7 z-50 mt-4 w-72 -translate-x-1/2
                        border border-bordercolor bg-background/95 backdrop-blur
                        shadow-[0_10px_30px_rgba(0,0,0,0.12)] rounded-xl overflow-hidden"
                      >
                        <div className="flex flex-col py-2">
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="px-5 py-3 text-sm text-muted-foreground
                              hover:bg-muted hover:text-foreground transition-all duration-300"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.li>
          ))}
        </ul>

        {/* DESKTOP CTA */}
        <motion.div
          className="hidden lg:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 }}
        >
          <Button text="Contact Us" href="/contact-us" className="" />
        </motion.div>

        {/* MOBILE TOGGLE */}
        <motion.button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 }}
        >
          {mobileOpen ? <X /> : <Menu />}
        </motion.button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
            className="lg:hidden border-t border-border bg-background px-6 overflow-hidden"
          >
            <ul className="flex flex-col gap-5 font-Gilroy py-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.key}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  {!link.dropdown ? (
                    <Link
                      href={link.href!}
                      onClick={() => setMobileOpen(false)}
                      className={`text-lg transition-colors ${activePage === link.key ? "text-primary font-bold" : "text-foreground"}`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <div>
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        aria-label="Toggle services menu"
                        aria-expanded={mobileServicesOpen}
                        className={`flex w-full items-center justify-between text-lg transition-colors ${activePage === link.key ? "text-primary font-bold" : "text-foreground"}`}
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>

                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-4 ml-4 flex flex-col gap-4 border-l-2 border-primary/20 pl-4"
                          >
                            {link.dropdown.map((item) => (
                              <li key={item.href}>
                                <button
                                  onClick={() => {
                                    setMobileOpen(false);
                                    router.push(item.href);
                                  }}
                                  className="text-muted-foreground hover:text-primary transition-colors block w-full text-left py-2"
                                >
                                  {item.label}
                                </button>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
              >
                <Button text="Contact Us" href="/contact-us" className="w-full justify-center" onClick={() => setMobileOpen(false)} />
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
