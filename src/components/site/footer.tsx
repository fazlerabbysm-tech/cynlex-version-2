"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const footerLinks = [
  {
    title: "Services",
    items: [
      { label: "Website Development", href: "/services/web-development" },
      { label: "Meta Ads", href: "/services/meta-ads" },
      { label: "Google Ads", href: "/services/google-ads" },
      { label: "SEO", href: "/services/seo" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    items: [
      { label: "Free Consultation", href: "/#contact" },
      { label: "Facebook", href: "https://facebook.com/cynlex" },
      { label: "Instagram", href: "https://instagram.com/cynlex" },
      { label: "LinkedIn", href: "https://linkedin.com/company/cynlex" },
    ],
  },
];

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const opts: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Los_Angeles",
      };
      setTime(now.toLocaleTimeString("en-GB", opts));
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <footer className="bg-[#0A1424] text-white border-t border-[rgba(46, 196, 182, 0.15)]">
      <div className="overflow-hidden">
        {/* Top section: links */}
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 pt-12 sm:pt-16 md:pt-24 pb-8 sm:pb-10">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-12 md:gap-8">
            {/* Brand + tagline + contact info */}
            <div className="col-span-2 md:col-span-5">
              <div className="mb-5 md:mb-6 flex items-baseline gap-1">
                <span className="font-display font-bold tracking-tight text-2xl md:text-3xl text-white">
                  Cynlex
                </span>
                <span className="font-display font-light tracking-tight text-2xl md:text-3xl text-[#2EC4B6]">.</span>
              </div>
              <p className="text-white/60 text-sm md:text-base max-w-sm leading-relaxed">
                Bangladesh&apos;s premier digital marketing agency. We help local businesses grow
                online with Website Development, Meta Ads, Google Ads, and SEO. Free business
                growth consultation available.
              </p>
              <div className="mt-8 md:mt-10 space-y-3">
                <a
                  href="mailto:info@cynlex.com"
                  className="flex items-center gap-3 text-white/70 hover:text-[#2EC4B6] transition-colors font-mono text-[11px] sm:text-xs tracking-[0.15em] uppercase"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2EC4B6] shrink-0" />
                  info@cynlex.com
                </a>
                <a
                  href="tel:+8801792112950"
                  className="flex items-center gap-3 text-white/70 hover:text-[#2EC4B6] transition-colors font-mono text-[11px] sm:text-xs tracking-[0.15em] uppercase"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2EC4B6] shrink-0" />
                  +880 1792112950
                </a>
                <div className="flex items-start gap-3 text-white/70 font-mono text-[11px] sm:text-xs tracking-[0.15em] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2EC4B6] shrink-0 mt-1" />
                  <span>House 3, Road No. 5, F-Block,<br />Mirpur-1, Dhaka 1216, Bangladesh</span>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-3 text-white/50 font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2EC4B6] animate-pulse" />
                Dhaka · {time || "—"}
              </div>
            </div>

            {/* Link columns */}
            {footerLinks.map((col) => (
              <div key={col.title} className="md:col-span-2">
                <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-white/40 mb-4 sm:mb-5">
                  {col.title}
                </p>
                <ul className="space-y-2 sm:space-y-3">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="text-sm md:text-base text-white/80 hover:text-[#2EC4B6] relative inline-block group"
                      >
                        {item.label}
                        <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#2EC4B6] transition-all duration-300 group-hover:w-full" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="md:col-span-1 hidden md:block" />
          </div>
        </div>

        {/* Mega wordmark — responsive, centered, one line with space */}
        <div className="px-5 sm:px-6 md:px-10 pb-6 sm:pb-8">
          <div
            className="font-display font-bold tracking-[-0.04em] leading-none text-center select-none whitespace-nowrap"
            style={{
              fontSize: "clamp(2rem, 13vw, 12rem)",
              color: "#2EC4B6",
            }}
          >
            Cynlex Digital
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(46, 196, 182, 0.15)]">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 py-5 sm:py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 text-[10px] sm:text-xs font-mono tracking-[0.15em] uppercase text-white/40">
            <span>© 2026 Cynlex Digital — Dhaka, Bangladesh</span>
            <div className="flex flex-wrap gap-4 sm:gap-6">
              <a href="#" className="hover:text-[#2EC4B6] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#2EC4B6] transition-colors">Imprint</a>
              <a href="#" className="hover:text-[#2EC4B6] transition-colors">Cookies</a>
            </div>
            <span>Driving Growth, Engineered</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
