"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

interface DropdownItem {
  label: string;
  href: string;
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
      { label: "Website Development", href: "/services/web-development" },
      { label: "Meta Ads", href: "/services/meta-ads" },
      { label: "Google Ads", href: "/services/google-ads" },
      { label: "SEO", href: "/services/seo" },
    ],
  },
  { label: "Packages", href: "/packages" },
  { label: "Our Clients", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  {
    label: "Company",
    dropdown: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Refer & Earn", href: "/refer-and-earn" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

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
              className="h-[22px] sm:h-[26px] md:h-[28px] w-auto object-contain group-hover:opacity-90 transition-opacity"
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
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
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

                  {/* Minimal Text-Only Dropdown List anchored directly below trigger */}
                  <AnimatePresence>
                    {isOpen && item.dropdown && (
                      <div
                        style={{
                          position: "absolute",
                          top: "100%",
                          left: "50%",
                          transform: "translateX(-50%)",
                          paddingTop: "14px",
                          zIndex: 70,
                        }}
                      >
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                          className="min-w-[215px] rounded-2xl bg-[#0E051E]/96 backdrop-blur-2xl border border-[#CA7AFF]/32 shadow-[0_20px_52px_rgba(0,0,0,0.88),0_0_30px_rgba(168,85,247,0.18),inset_0_1px_0_rgba(255,227,255,0.18)] p-1.5 flex flex-col gap-0.5"
                        >
                          {item.dropdown.map((d) => {
                            const subActive = pathname === d.href;
                            return (
                              <Link
                                key={d.href}
                                href={d.href}
                                onClick={() => setOpenDropdown(null)}
                                className={`block px-4 py-2.5 rounded-xl text-[15px] font-medium whitespace-nowrap transition-colors duration-150 ${
                                  subActive
                                    ? "bg-[#CA7AFF]/20 text-[#E0B3FF]"
                                    : "text-white/80 hover:text-[#FFFCFF] hover:bg-[#CA7AFF]/14"
                                }`}
                              >
                                {d.label}
                              </Link>
                            );
                          })}
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Dual Rounded Pill Buttons */}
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
                                  className={`py-2 px-2 text-base transition-colors ${
                                    pathname === d.href
                                      ? "text-[#E0B3FF] font-medium"
                                      : "text-white/80 hover:text-[#E0B3FF]"
                                  }`}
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
