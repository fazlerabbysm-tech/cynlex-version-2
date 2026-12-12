"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

interface DropdownItem {
  label: string;
  href: string;
  desc?: string;
}

interface NavItem {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
}

const navItems: NavItem[] = [
  {
    label: "Services",
    dropdown: [
      { label: "Website Development", href: "/services/web-development", desc: "Fast, mobile-first websites with bKash/Nagad" },
      { label: "Meta Ads", href: "/services/meta-ads", desc: "Facebook & Instagram ads that drive revenue" },
      { label: "Google Ads", href: "/services/google-ads", desc: "Capture buyers at the moment of intent" },
      { label: "Search Engine Optimization", href: "/services/seo", desc: "Rank higher on Google with data-driven SEO" },
    ],
  },
  { label: "Packages", href: "/packages" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  {
    label: "Company",
    dropdown: [
      { label: "About Us", href: "/about", desc: "Our story, mission, values & team" },
      { label: "Careers", href: "/careers", desc: "Join our growing team" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const onDark = !scrolled && !open && isHome;

  const handleDropdownItem = () => {
    setOpenDropdown(null);
    setOpen(false);
  };

  const handleSectionClick = (href: string) => {
    setOpen(false);
    setOpenDropdown(null);
    if (href.startsWith("/#")) {
      if (isHome) {
        const id = href.slice(2);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = href;
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        onDark
          ? "bg-transparent border-b border-transparent"
          : "bg-[#04010A]/80 backdrop-blur-xl border-b border-[#CA7AFF]/20 shadow-[0_8px_36px_rgba(23,0,52,0.55)]"
      }`}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <nav className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <img
            src="/cynlex-logo.png"
            alt="Cynlex Digital"
            className="h-[26px] sm:h-[30px] md:h-[32px] w-auto object-contain group-hover:opacity-90 transition-opacity [filter:hue-rotate(100deg)_saturate(1.25)_brightness(1.06)]"
          />
        </Link>

        {/* Desktop nav with dropdowns */}
        <div className="hidden lg:flex items-center gap-5 lg:gap-7">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.dropdown ? item.label : null)}
            >
              {item.href ? (
                <Link
                  href={item.href}
                  onClick={() => handleSectionClick(item.href!)}
                  className={`text-xs lg:text-sm font-medium tracking-wider uppercase flex items-center gap-1 transition-colors duration-300 cursor-pointer ${
                    onDark ? "text-white/90 hover:text-[#CA7AFF]" : "text-white/80 hover:text-[#CA7AFF]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  className={`text-xs lg:text-sm font-medium tracking-wider uppercase flex items-center gap-1 transition-colors duration-300 cursor-pointer ${
                    onDark ? "text-white/90 hover:text-[#CA7AFF]" : "text-white/80 hover:text-[#CA7AFF]"
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-300 ${
                      openDropdown === item.label ? "rotate-180 text-[#CA7AFF]" : ""
                    }`}
                  />
                </button>
              )}

              {/* Dropdown */}
              {item.dropdown && (
                <AnimatePresence>
                  {openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[300px] rounded-xl overflow-hidden violet-glass-card"
                    >
                      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/50 to-transparent" />
                      {item.dropdown.map((d) => (
                        <Link
                          key={d.href}
                          href={d.href}
                          onClick={handleDropdownItem}
                          className="block px-4 py-3.5 hover:bg-[#CA7AFF]/12 transition-colors duration-200 group border-b border-[#CA7AFF]/10 last:border-b-0"
                        >
                          <div className="text-sm font-display font-semibold tracking-tight text-white group-hover:text-[#DB84F9] transition-colors">
                            {d.label}
                          </div>
                          {d.desc && (
                            <div className="text-[10px] mt-0.5 text-white/45 font-mono tracking-[0.08em] uppercase">
                              {d.desc}
                            </div>
                          )}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        {/* CTA — Free Consultation */}
        <div className="hidden lg:block">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
            className="group inline-flex items-center gap-2 px-5 lg:px-6 py-2.5 rounded-full text-xs lg:text-sm font-semibold tracking-wider uppercase cursor-pointer violet-btn-primary"
          >
            Free Consultation
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden h-10 w-10 rounded-full border border-[#CA7AFF]/25 bg-[#170034]/50 flex items-center justify-center transition-colors duration-300 text-white hover:border-[#CA7AFF]"
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile menu with expandable sections */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-[#06010F]/95 backdrop-blur-2xl border-t border-[#CA7AFF]/20 max-h-[80vh] overflow-y-auto"
          >
            <div className="px-5 sm:px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => handleSectionClick(item.href!)}
                      className="text-xl font-display font-semibold tracking-tight text-white hover:text-[#CA7AFF] text-left transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                        className="w-full flex items-center justify-between text-xl font-display font-semibold tracking-tight text-white text-left"
                      >
                        {item.label}
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-300 text-[#CA7AFF] ${
                            openDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {openDropdown === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden pl-4 mt-2 flex flex-col gap-2 border-l border-[#CA7AFF]/25"
                          >
                            {item.dropdown?.map((d) => (
                              <Link
                                key={d.href}
                                href={d.href}
                                onClick={handleDropdownItem}
                                className="text-base text-white/75 hover:text-[#CA7AFF] transition-colors py-0.5"
                              >
                                {d.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.dispatchEvent(new CustomEvent("open-contact-modal"));
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold tracking-wider uppercase violet-btn-primary"
              >
                Free Consultation →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
