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
  desc: string;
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
        label: "SEO",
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
];

function DropdownIcon({ icon }: { icon: DropdownItem["icon"] }) {
  const cls = "text-[#CA7AFF] group-hover:text-[#FFFCFF] transition-colors";
  switch (icon) {
    case "globe":
      return <Globe size={17} className={cls} />;
    case "megaphone":
      return <Megaphone size={17} className={cls} />;
    case "trending":
      return <TrendingUp size={17} className={cls} />;
    case "search":
      return <Search size={17} className={cls} />;
    case "users":
      return <Users size={17} className={cls} />;
    case "briefcase":
      return <Briefcase size={17} className={cls} />;
  }
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenDropdown(null);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileSubmenu(null);
  }, [pathname]);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isItemActive = (item: NavItem) => {
    if (item.href) return pathname === item.href || pathname.startsWith(item.href + "/");
    if (item.dropdown) return item.dropdown.some((d) => pathname.startsWith(d.href));
    return false;
  };

  const activeDropdownItem = navItems.find(
    (item) => item.label === openDropdown && item.dropdown
  );

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 md:px-8 pt-3 sm:pt-4 pointer-events-none"
    >
      {/* Floating Double-Rounded Pill Wrapper */}
      <div
        className="relative mx-auto max-w-[1320px] pointer-events-auto"
        onMouseLeave={() => setOpenDropdown(null)}
      >
        {/* Main Floating Rounded Pill Bar */}
        <nav
          aria-label="Main navigation"
          className={`flex items-center justify-between gap-4 px-4 sm:px-6 h-16 sm:h-[68px] rounded-full transition-all duration-300 border ${
            scrolled || openDropdown || mobileOpen
              ? "bg-[#110822]/90 backdrop-blur-2xl border-[#CA7AFF]/32 shadow-[0_16px_48px_rgba(4,1,10,0.82),0_0_32px_rgba(168,85,247,0.16),inset_0_1px_0_rgba(255,227,255,0.18)]"
              : "bg-[#110822]/75 backdrop-blur-xl border-[#CA7AFF]/22 shadow-[0_12px_36px_rgba(4,1,10,0.6),inset_0_1px_0_rgba(255,227,255,0.14)]"
          }`}
        >
          {/* Left: Logo */}
          <Link
            href="/"
            onClick={() => setOpenDropdown(null)}
            className="flex items-center gap-2.5 shrink-0 pl-1 group"
          >
            <img
              src="/cynlex-logo.png"
              alt="Cynlex Digital"
              className="h-[24px] sm:h-[28px] w-auto object-contain group-hover:opacity-90 transition-opacity [filter:hue-rotate(100deg)_saturate(1.25)_brightness(1.08)]"
            />
          </Link>

          {/* Center: Clean Nav Links with Signature Active Pill + Bottom Dot */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => {
              const active = isItemActive(item);
              const isOpen = openDropdown === item.label;

              if (item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onMouseEnter={() => setOpenDropdown(null)}
                    className={`relative px-4 py-2 rounded-full text-[15px] font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      active
                        ? "bg-[#CA7AFF]/18 text-[#E0B3FF]"
                        : "text-white/75 hover:text-white hover:bg-white/6"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#CA7AFF] shadow-[0_0_8px_#CA7AFF]" />
                    )}
                  </Link>
                );
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  aria-expanded={isOpen}
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  className={`relative px-4 py-2 rounded-full text-[15px] font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    active || isOpen
                      ? "bg-[#CA7AFF]/18 text-[#E0B3FF]"
                      : "text-white/75 hover:text-white hover:bg-white/6"
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#CA7AFF]" : "text-white/55"
                    }`}
                  />
                  {(active || isOpen) && (
                    <span className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#CA7AFF] shadow-[0_0_8px_#CA7AFF]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Dual Rounded Pill Buttons (matching reference Contact + Get Started) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link
              href="/contact"
              onMouseEnter={() => setOpenDropdown(null)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
                pathname === "/contact"
                  ? "bg-[#CA7AFF]/20 border-[#CA7AFF]/50 text-[#FFFCFF]"
                  : "bg-[#1A0D30]/80 border-white/15 text-white/90 hover:border-[#CA7AFF]/55 hover:text-white hover:bg-[#231140]"
              }`}
            >
              Contact
            </Link>
            <button
              type="button"
              onMouseEnter={() => setOpenDropdown(null)}
              onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-[#FFFCFF] bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#C084FC] hover:brightness-110 border border-white/25 shadow-[0_0_24px_rgba(168,85,247,0.48),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-200 cursor-pointer"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden h-10 w-10 rounded-full border border-[#CA7AFF]/30 bg-[#1B0D33]/80 flex items-center justify-center text-white hover:border-[#CA7AFF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>

        {/* Desktop Dropdown Panel — rendered as clean sibling strictly BELOW the pill bar */}
        <AnimatePresence>
          {activeDropdownItem?.dropdown && (
            <div
              className="hidden lg:block"
              style={{
                position: "absolute",
                top: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                paddingTop: "12px",
                zIndex: 70,
                width: activeDropdownItem.dropdown.length > 2 ? "620px" : "440px",
              }}
            >
              <motion.div
                key={activeDropdownItem.label}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl overflow-hidden bg-[#0E051E]/98 backdrop-blur-2xl border border-[#CA7AFF]/35 shadow-[0_28px_70px_rgba(0,0,0,0.9),0_0_45px_rgba(168,85,247,0.22),inset_0_1px_0_rgba(255,227,255,0.2)] p-3"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/65 to-transparent" />

                <div className="px-3 pt-1 pb-2.5 flex items-center justify-between border-b border-[#CA7AFF]/15 mb-2">
                  <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#CA7AFF]">
                    {activeDropdownItem.label}
                  </span>
                  <span className="text-xs text-white/45">
                    Cynlex Digital
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {activeDropdownItem.dropdown.map((d) => {
                    const subActive = pathname === d.href;
                    return (
                      <Link
                        key={d.href}
                        href={d.href}
                        onClick={() => setOpenDropdown(null)}
                        className={`group flex items-start gap-3.5 p-3.5 rounded-2xl transition-all duration-200 ${
                          subActive
                            ? "bg-[#CA7AFF]/18 border border-[#CA7AFF]/40"
                            : "hover:bg-[#CA7AFF]/12 border border-transparent"
                        }`}
                      >
                        <span className="mt-0.5 h-10 w-10 rounded-xl bg-[#1A0935] border border-[#CA7AFF]/30 group-hover:bg-gradient-to-br group-hover:from-[#8B5CF6] group-hover:to-[#CA7AFF] group-hover:border-white/40 flex items-center justify-center shrink-0 transition-all duration-200">
                          <DropdownIcon icon={d.icon} />
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="text-[15px] font-display font-semibold text-[#FFFCFF] group-hover:text-[#E0B3FF] transition-colors">
                              {d.label}
                            </span>
                            <ArrowUpRight
                              size={14}
                              className="text-white/30 group-hover:text-[#E0B3FF] transition-colors shrink-0"
                            />
                          </div>
                          <p className="text-xs mt-1 text-white/55 group-hover:text-white/75 leading-snug">
                            {d.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Mobile Floating Drawer — drops cleanly below the pill bar */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden mt-3 rounded-3xl overflow-hidden bg-[#0E051E]/98 backdrop-blur-2xl border border-[#CA7AFF]/30 shadow-[0_24px_60px_rgba(0,0,0,0.88)] max-h-[78vh] overflow-y-auto"
            >
              <div className="p-5 flex flex-col gap-2">
                {navItems.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-[#CA7AFF]/12 pb-2.5 last:border-b-0"
                  >
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block py-2 px-3 rounded-xl text-lg font-display font-semibold transition-colors ${
                          isItemActive(item)
                            ? "bg-[#CA7AFF]/18 text-[#E0B3FF]"
                            : "text-white hover:bg-white/5"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileSubmenu(mobileSubmenu === item.label ? null : item.label)
                          }
                          className="w-full py-2 px-3 rounded-xl flex items-center justify-between text-lg font-display font-semibold text-white hover:bg-white/5 text-left"
                        >
                          {item.label}
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-200 text-[#CA7AFF] ${
                              mobileSubmenu === item.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileSubmenu === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden pl-4 mt-1 flex flex-col gap-1 border-l border-[#CA7AFF]/25 ml-3"
                            >
                              {item.dropdown?.map((d) => (
                                <Link
                                  key={d.href}
                                  href={d.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="py-2 px-2 text-base text-white/80 hover:text-[#E0B3FF] flex items-center justify-between"
                                >
                                  <span>{d.label}</span>
                                  <ArrowUpRight size={14} className="text-[#CA7AFF]" />
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    )}
                  </div>
                ))}

                <div className="pt-3 grid grid-cols-2 gap-3">
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="py-3 px-4 rounded-full text-center text-sm font-semibold border border-white/15 bg-[#1A0D30] text-white"
                  >
                    Contact
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      window.dispatchEvent(new CustomEvent("open-contact-modal"));
                    }}
                    className="py-3 px-4 rounded-full text-center text-sm font-semibold text-white bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#C084FC]"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
