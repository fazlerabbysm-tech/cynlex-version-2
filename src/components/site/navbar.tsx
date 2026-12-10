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
  {
    label: "Portfolio",
    dropdown: [
      { label: "BD71 Pet Shop", href: "/portfolio/bd71-pet-shop", desc: "Web Development · 40%+ sales" },
      { label: "BD71Shop", href: "/portfolio/bd71shop", desc: "SEO · 32,000+ organic customers" },
      { label: "Zyro Fashion", href: "/portfolio/zyro-fashion", desc: "Meta Ads · Ongoing orders" },
      { label: "Kiddo Need", href: "/portfolio/kiddo-need", desc: "Graphics + Video · 36K+ followers" },
      { label: "View all projects", href: "/portfolio", desc: "Browse full portfolio" },
    ],
  },
  {
    label: "Case Studies",
    dropdown: [
      { label: "BD71 Pet Shop", href: "/case-studies/bd71-pet-shop", desc: "40%+ sales increase" },
      { label: "BD71Shop SEO", href: "/case-studies/bd71shop", desc: "32,000+ organic customers" },
      { label: "Zyro Fashion", href: "/case-studies/zyro-fashion", desc: "Ongoing Meta Ads orders" },
      { label: "Kiddo Need", href: "/case-studies/kiddo-need", desc: "36K+ Facebook community" },
      { label: "View all case studies", href: "/case-studies", desc: "Browse all case studies" },
    ],
  },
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
          : "bg-[#0A1424]/85 backdrop-blur-md border-b border-[rgba(46, 196, 182, 0.15)]"
      }`}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <nav className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <img
            src="/cynlex-logo.png"
            alt="Cynlex Digital"
            className="h-[26px] sm:h-[30px] md:h-[32px] w-auto object-contain group-hover:opacity-90 transition-opacity"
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
                  className={`text-xs lg:text-sm font-medium tracking-wide uppercase flex items-center gap-1 transition-colors duration-300 cursor-pointer ${
                    onDark ? "text-white/90 hover:text-[#2EC4B6]" : "text-white/80 hover:text-[#2EC4B6]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  className={`text-xs lg:text-sm font-medium tracking-wide uppercase flex items-center gap-1 transition-colors duration-300 cursor-pointer ${
                    onDark ? "text-white/90 hover:text-[#2EC4B6]" : "text-white/80 hover:text-[#2EC4B6]"
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-300 ${
                      openDropdown === item.label ? "rotate-180" : ""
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
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[280px] rounded-lg border shadow-xl overflow-hidden bg-[#152238] border-[rgba(46, 196, 182, 0.15)]"
                    >
                      {item.dropdown.map((d) => (
                        <Link
                          key={d.href}
                          href={d.href}
                          onClick={handleDropdownItem}
                          className="block px-4 py-3 hover:bg-[#1F3047] transition-colors duration-200 group"
                        >
                          <div className="text-sm font-display font-medium tracking-tight text-white group-hover:text-[#2EC4B6] transition-colors">
                            {d.label}
                          </div>
                          {d.desc && (
                            <div className="text-[10px] mt-0.5 text-white/45 font-mono tracking-[0.1em] uppercase">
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
            className="group inline-flex items-center gap-2 px-4 lg:px-5 py-2 lg:py-2.5 text-xs lg:text-sm font-medium tracking-wide uppercase border transition-colors duration-300 cursor-pointer bg-[#2EC4B6] text-[#0A1424] border-[#2EC4B6] hover:bg-transparent hover:text-[#2EC4B6]"
          >
            Free Consultation
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden h-10 w-10 flex items-center justify-center transition-colors duration-300 text-white"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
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
            className="lg:hidden overflow-hidden bg-[#0A1424] border-t border-[rgba(46, 196, 182, 0.15)] max-h-[80vh] overflow-y-auto"
          >
            <div className="px-5 sm:px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => handleSectionClick(item.href!)}
                      className="text-xl font-display font-medium tracking-tight text-white text-left"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                        className="w-full flex items-center justify-between text-xl font-display font-medium tracking-tight text-white text-left"
                      >
                        {item.label}
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-300 ${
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
                            className="overflow-hidden pl-4 mt-2 flex flex-col gap-2"
                          >
                            {item.dropdown?.map((d) => (
                              <Link
                                key={d.href}
                                href={d.href}
                                onClick={handleDropdownItem}
                                className="text-base text-white/75 hover:text-[#2EC4B6] transition-colors"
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
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#2EC4B6] text-[#0A1424] px-5 py-3 text-sm font-medium tracking-wide uppercase"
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
