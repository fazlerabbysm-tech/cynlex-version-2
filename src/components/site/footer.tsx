"use client";

import { useEffect, useState } from "react";

const footerLinks = [
  {
    title: "Services",
    items: [
      { label: "Website Development", href: "/services/web-development" },
      { label: "Meta Ads", href: "/services/meta-ads" },
      { label: "Google Ads", href: "/services/google-ads" },
      { label: "SEO", href: "/services/seo" },
      { label: "Packages", href: "/packages" },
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

export default function Footer({ className = "" }: { className?: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const opts: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Dhaka",
      };
      setTime(now.toLocaleTimeString("en-GB", opts));
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <footer
      className={`relative bg-[#04010A] text-white border-t border-[#CA7AFF]/20 overflow-hidden ${className}`}
    >
      {/* Ambient diagonal violet/lavender corner light blooms */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full blur-[120px] opacity-35"
          style={{
            background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 45%, transparent 72%)",
          }}
        />
        <div
          className="absolute -bottom-24 -right-24 h-[460px] w-[460px] rounded-full blur-[130px] opacity-35"
          style={{
            background: "radial-gradient(circle, #DB84F9 0%, #572F88 45%, transparent 72%)",
          }}
        />
      </div>

      <div className="relative z-10 overflow-hidden">
        {/* Top specular hairline */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#CA7AFF]/50 to-transparent" />

        {/* Top section: links */}
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 pt-12 sm:pt-16 md:pt-24 pb-8 sm:pb-10">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-12 md:gap-8">
            {/* Brand + tagline + contact info */}
            <div className="col-span-2 md:col-span-5">
              <p className="text-white/65 text-sm md:text-base max-w-sm leading-relaxed">
                Bangladesh&apos;s premier digital marketing agency. We help local businesses grow
                online with Website Development, Meta Ads, Google Ads, and SEO. Free business
                growth consultation available.
              </p>
              <div className="mt-8 md:mt-10 space-y-3">
                <a
                  href="mailto:info@cynlex.com"
                  className="flex items-center gap-3 text-white/75 hover:text-[#DB84F9] transition-colors font-mono text-[11px] sm:text-xs tracking-[0.15em] uppercase"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#CA7AFF] shadow-[0_0_8px_#CA7AFF] shrink-0" />
                  info@cynlex.com
                </a>
                <a
                  href="tel:+8801792112950"
                  className="flex items-center gap-3 text-white/75 hover:text-[#DB84F9] transition-colors font-mono text-[11px] sm:text-xs tracking-[0.15em] uppercase"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#CA7AFF] shadow-[0_0_8px_#CA7AFF] shrink-0" />
                  +880 1792112950
                </a>
                <div className="flex items-start gap-3 text-white/70 font-mono text-[11px] sm:text-xs tracking-[0.15em] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#CA7AFF] shadow-[0_0_8px_#CA7AFF] shrink-0 mt-1" />
                  <span>
                    House 3, Road No. 5, F-Block,
                    <br />
                    Mirpur-1, Dhaka 1216, Bangladesh
                  </span>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-3 text-white/50 font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DB84F9] shadow-[0_0_10px_#DB84F9] animate-pulse" />
                Dhaka · {time || "—"}
              </div>
            </div>

            {/* Link columns */}
            {footerLinks.map((col) => (
              <div key={col.title} className="md:col-span-2">
                <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-[#CA7AFF]/70 mb-4 sm:mb-5">
                  {col.title}
                </p>
                <ul className="space-y-2 sm:space-y-3">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="text-sm md:text-base text-white/80 hover:text-[#DB84F9] relative inline-block group transition-colors"
                      >
                        {item.label}
                        <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-[#A855F7] to-[#DB84F9] transition-all duration-300 group-hover:w-full" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="md:col-span-1 hidden md:block" />
          </div>
        </div>

        {/* Mega wordmark — full-width, centered, single line */}
        <div
          className="w-full px-4 sm:px-6 md:px-10 pb-6 sm:pb-8"
          style={{ containerType: "inline-size" }}
        >
          <div
            className="w-full font-display font-bold tracking-[-0.03em] leading-[0.95] text-center select-none whitespace-nowrap drop-shadow-[0_0_45px_rgba(168,85,247,0.35)]"
            style={{
              fontSize: "clamp(2rem, 14.2cqw, 18rem)",
            }}
          >
            <span className="bg-gradient-to-r from-[#A855F7] via-[#CA7AFF] to-[#E8C5FF] bg-clip-text text-transparent">
              Cynlex Digital
            </span>
            <span className="text-[#FFFCFF] drop-shadow-[0_0_24px_rgba(255,227,255,0.65)]">.</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#CA7AFF]/20">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 py-5 sm:py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 text-[10px] sm:text-xs font-mono tracking-[0.15em] uppercase text-white/45">
            <span>© 2026 Cynlex Digital — Dhaka, Bangladesh</span>
            <div className="flex flex-wrap gap-4 sm:gap-6">
              <a href="#" className="hover:text-[#CA7AFF] transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-[#CA7AFF] transition-colors">
                Imprint
              </a>
              <a href="#" className="hover:text-[#CA7AFF] transition-colors">
                Cookies
              </a>
            </div>
            <span>Driving Growth, Engineered</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
