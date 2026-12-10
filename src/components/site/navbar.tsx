"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "Meta Ads", href: "/services/meta-ads" },
  { label: "Google Ads", href: "/services/google-ads" },
  { label: "SEO", href: "/services/seo" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const onDark = !scrolled && !open && isHome;

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    setOpen(false);
    // For in-page anchors on home, scroll smoothly
    if (href.startsWith("/#")) {
      e.preventDefault();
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

        {/* Desktop nav — 5 items, no dropdowns */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-xs lg:text-sm font-medium tracking-wide uppercase relative group transition-colors duration-300 cursor-pointer ${
                onDark ? "text-white/90 hover:text-white" : "text-white/80 hover:text-white"
              }`}
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full bg-[#2EC4B6]" />
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
            className={`group inline-flex items-center gap-2 px-4 lg:px-5 py-2 lg:py-2.5 text-xs lg:text-sm font-medium tracking-wide uppercase border transition-colors duration-300 cursor-pointer ${
              "bg-[#2EC4B6] text-white border-[#2EC4B6] hover:bg-transparent hover:text-[#2EC4B6]"
            }`}
          >
            Free Consultation
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden h-10 w-10 flex items-center justify-center transition-colors duration-300 ${
            onDark ? "text-white" : "text-white"
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-[#0A1424] border-t border-[rgba(46, 196, 182, 0.15)]"
          >
            <div className="px-5 sm:px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-xl font-display font-medium tracking-tight text-white text-left"
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.dispatchEvent(new CustomEvent("open-contact-modal"));
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#2EC4B6] text-white px-5 py-3 text-sm font-medium tracking-wide uppercase"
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
