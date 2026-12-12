"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Globe,
  Megaphone,
  TrendingUp,
  Search,
  Users,
  Briefcase,
} from "lucide-react";

interface DropdownItem {
  label: string;
  href: string;
  desc?: string;
  icon: "globe" | "megaphone" | "trending" | "search" | "users" | "briefcase";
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
      {
        label: "Website Development",
        href: "/services/web-development",
        desc: "Fast, mobile-first websites with bKash/Nagad",
        icon: "globe",
      },
      {
        label: "Meta Ads",
        href: "/services/meta-ads",
        desc: "Facebook & Instagram ads that drive revenue",
        icon: "megaphone",
      },
      {
        label: "Google Ads",
        href: "/services/google-ads",
        desc: "Capture buyers at the moment of intent",
        icon: "trending",
      },
      {
        label: "Search Engine Optimization",
        href: "/services/seo",
        desc: "Rank higher on Google with data-driven SEO",
        icon: "search",
      },
    ],
  },
  { label: "Packages", href: "/packages" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  {
    label: "Company",
    dropdown: [
      {
        label: "About Us",
        href: "/about",
        desc: "Our story, mission, values & leadership team",
        icon: "users",
      },
      {
        label: "Careers",
        href: "/careers",
        desc: "Join our growing digital studio in Dhaka",
        icon: "briefcase",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

function DropdownIcon({ icon }: { icon: DropdownItem["icon"] }) {
  const cls = "text-[#CA7AFF] group-hover:text-[#FFFCFF] transition-colors";
  switch (icon) {
    case "globe":
      return <Globe size={16} className={cls} />;
    case "megaphone":
      return <Megaphone size={16} className={cls} />;
    case "trending":
      return <TrendingUp size={16} className={cls} />;
    case "search":
      return <Search size={16} className={cls} />;
    case "users":
      return <Users size={16} className={cls} />;
    case "briefcase":
      return <Briefcase size={16} className={cls} />;
  }
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenDropdown(null);
  }, [pathname]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isItemActive = (item: NavItem) => {
    if (item.href) return pathname === item.href || pathname.startsWith(item.href + "/");
    if (item.dropdown) return item.dropdown.some((d) => pathname.startsWith(d.href));
    return false;
  };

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
      ref={navRef}
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled || open
          ? "bg-[#05010D]/88 backdrop-blur-2xl border-b border-[#CA7AFF]/20 shadow-[0_12px_40px_rgba(4,1,10,0.75)]"
          : "bg-gradient-to-b from-[#04010A]/80 via-[#04010A]/35 to-transparent border-b border-transparent"
      }`}
    >
      {/* Subtle top lavender shimmer line when scrolled */}
      {scrolled && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#CA7AFF]/45 to-transparent" />
      )}

      <nav className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 h-18 md:h-22 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          onClick={() => setOpenDropdown(null)}
        >
          <img
            src="/cynlex-logo.png"
            alt="Cynlex Digital"
            className="h-[28px] sm:h-[30px] md:h-[34px] w-auto object-contain group-hover:opacity-90 transition-opacity [filter:hue-rotate(100deg)_saturate(1.25)_brightness(1.08)]"
          />
        </Link>

        {/* Desktop Floating Glass Nav Pill */}
        <div
          className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0C031B]/70 backdrop-blur-xl border border-[#CA7AFF]/22 shadow-[inset_0_1px_0_rgba(255,227,255,0.14),0_8px_28px_rgba(4,1,10,0.5)]"
          onMouseLeave={() => setOpenDropdown(null)}
        >
          {navItems.map((item) => {
            const active = isItemActive(item);
            const isOpen = openDropdown === item.label;

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.dropdown ? item.label : null)}
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    onClick={() => handleSectionClick(item.href!)}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-250 flex items-center gap-1.5 cursor-pointer ${
                      active
                        ? "bg-[#CA7AFF]/20 text-[#FFFCFF] border border-[#CA7AFF]/40 shadow-[0_0_18px_rgba(168,85,247,0.3)]"
                        : "text-white/80 hover:text-[#FFFCFF] hover:bg-white/6 border border-transparent"
                    }`}
                  >
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#DB84F9] shadow-[0_0_8px_#DB84F9]" />
                    )}
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-250 flex items-center gap-1.5 cursor-pointer ${
                      active || isOpen
                        ? "bg-[#CA7AFF]/20 text-[#FFFCFF] border border-[#CA7AFF]/40 shadow-[0_0_18px_rgba(168,85,247,0.3)]"
                        : "text-white/80 hover:text-[#FFFCFF] hover:bg-white/6 border border-transparent"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-250 ${
                        isOpen ? "rotate-180 text-[#DB84F9]" : "text-white/60"
                      }`}
                    />
                  </button>
                )}

                {/* Dropdown Panel — anchored strictly below nav item with invisible hover bridge */}
                {item.dropdown && (
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-3.5 z-[80] w-[350px]"
                      >
                        <div className="relative rounded-2xl overflow-hidden bg-[#0B021A]/96 backdrop-blur-2xl border border-[#CA7AFF]/35 shadow-[0_24px_64px_rgba(0,0,0,0.88),0_0_44px_rgba(168,85,247,0.25),inset_0_1px_0_rgba(255,227,255,0.22)] p-2">
                          {/* Specular top edge */}
                          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/65 to-transparent" />

                          <div className="space-y-1">
                            {item.dropdown.map((d) => {
                              const subActive = pathname === d.href;
                              return (
                                <Link
                                  key={d.href}
                                  href={d.href}
                                  onClick={handleDropdownItem}
                                  className={`group flex items-start gap-3.5 p-3 rounded-xl transition-all duration-200 ${
                                    subActive
                                      ? "bg-[#CA7AFF]/18 border border-[#CA7AFF]/35"
                                      : "hover:bg-[#CA7AFF]/12 border border-transparent"
                                  }`}
                                >
                                  <span className="mt-0.5 h-9 w-9 rounded-xl bg-[#170034] border border-[#CA7AFF]/30 group-hover:bg-gradient-to-br group-hover:from-[#8B3DFF] group-hover:to-[#CA7AFF] group-hover:border-[#FFE3FF]/50 flex items-center justify-center shrink-0 transition-all duration-250">
                                    <DropdownIcon icon={d.icon} />
                                  </span>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-[15px] font-display font-semibold tracking-tight text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors">
                                        {d.label}
                                      </span>
                                      <ArrowUpRight
                                        size={14}
                                        className="text-white/30 group-hover:text-[#DB84F9] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                                      />
                                    </div>
                                    {d.desc && (
                                      <p className="text-xs mt-0.5 text-white/55 group-hover:text-white/75 leading-snug transition-colors">
                                        {d.desc}
                                      </p>
                                    )}
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:block shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
            className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase cursor-pointer violet-btn-primary"
          >
            <span>Free Consultation</span>
            <span className="h-8 w-8 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#04010A] group-hover:text-[#FFE3FF] transition-colors duration-300">
              <ArrowUpRight size={15} strokeWidth={2.4} />
            </span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden h-11 w-11 rounded-full border border-[#CA7AFF]/30 bg-[#170034]/65 backdrop-blur-md flex items-center justify-center transition-colors duration-300 text-white hover:border-[#DB84F9]"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="lg:hidden overflow-hidden bg-[#06010F]/98 backdrop-blur-2xl border-t border-[#CA7AFF]/20 max-h-[82vh] overflow-y-auto"
          >
            <div className="px-5 sm:px-6 py-6 flex flex-col gap-3">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-[#CA7AFF]/12 pb-3 last:border-b-0">
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => handleSectionClick(item.href!)}
                      className={`block py-1 text-xl font-display font-semibold tracking-tight transition-colors ${
                        isItemActive(item) ? "text-[#DB84F9]" : "text-white hover:text-[#CA7AFF]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown(openDropdown === item.label ? null : item.label)
                        }
                        className="w-full py-1 flex items-center justify-between text-xl font-display font-semibold tracking-tight text-white text-left"
                      >
                        {item.label}
                        <ChevronDown
                          size={18}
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
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden pl-3 mt-2 flex flex-col gap-2 border-l border-[#CA7AFF]/30"
                          >
                            {item.dropdown?.map((d) => (
                              <Link
                                key={d.href}
                                href={d.href}
                                onClick={handleDropdownItem}
                                className="py-1.5 text-base text-white/80 hover:text-[#DB84F9] transition-colors flex items-center justify-between"
                              >
                                <span>{d.label}</span>
                                <ArrowUpRight size={14} className="text-[#CA7AFF]/70" />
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
                className="mt-3 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase violet-btn-primary"
              >
                Free Consultation
                <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
