"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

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
      { label: "Blog", href: "/blog" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Our Clients", href: "/portfolio" },
      { label: "Refer & Earn", href: "/refer-and-earn" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    items: [
      { label: "Free Consultation", href: "/#contact" },
      { label: "Facebook", href: "https://facebook.com/cynlex", external: true },
      { label: "Instagram", href: "https://instagram.com/cynlex", external: true },
      { label: "LinkedIn", href: "https://linkedin.com/company/cynlex", external: true },
      { label: "WhatsApp", href: "https://wa.me/8801792112950", external: true },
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

        {/* Top section: balanced 12-column edge-to-edge layout */}
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 pt-14 sm:pt-18 md:pt-22 pb-10 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* LEFT (5 cols): Brand tagline + Contact details + Live Dhaka Clock */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-white/75 text-base md:text-[17px] max-w-md leading-relaxed">
                  Bangladesh&apos;s premier digital marketing agency. We help local businesses grow
                  online with Website Development, Meta Ads, Google Ads, and SEO. Free business
                  growth consultation available.
                </p>

                <div className="mt-7 space-y-3">
                  <a
                    href="mailto:info@cynlex.com"
                    className="flex items-center gap-3 text-white/80 hover:text-[#DB84F9] transition-colors font-mono text-xs sm:text-sm tracking-[0.12em] uppercase"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#CA7AFF] shadow-[0_0_8px_#CA7AFF] shrink-0" />
                    info@cynlex.com
                  </a>
                  <a
                    href="tel:+8801792112950"
                    className="flex items-center gap-3 text-white/80 hover:text-[#DB84F9] transition-colors font-mono text-xs sm:text-sm tracking-[0.12em] uppercase"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#CA7AFF] shadow-[0_0_8px_#CA7AFF] shrink-0" />
                    +880 1792112950
                  </a>
                  <div className="flex items-start gap-3 text-white/75 font-mono text-xs sm:text-sm tracking-[0.1em] uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#CA7AFF] shadow-[0_0_8px_#CA7AFF] shrink-0 mt-1.5" />
                    <span>
                      House 3, Road No. 5, F-Block,
                      <br />
                      Mirpur-1, Dhaka 1216, Bangladesh
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7 inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 rounded-full bg-[#120524]/80 border border-[#CA7AFF]/25 text-white/70 font-mono text-xs tracking-[0.18em] uppercase">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse" />
                Dhaka · {time || "—"}
              </div>
            </div>

            {/* RIGHT (7 cols): Full-width 3 Link Columns + Bottom Quick Action Strip */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
                {footerLinks.map((col) => (
                  <div key={col.title}>
                    <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#CA7AFF] pb-3 mb-4 border-b border-[#CA7AFF]/18">
                      {col.title}
                    </p>
                    <ul className="space-y-3">
                      {col.items.map((item) => (
                        <li key={item.label}>
                          {"external" in item && item.external ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-base text-white/80 hover:text-[#DB84F9] relative inline-flex items-center gap-1.5 group transition-colors"
                            >
                              <span>{item.label}</span>
                              <ArrowUpRight
                                size={13}
                                className="opacity-45 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                              />
                              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-[#A855F7] to-[#DB84F9] transition-all duration-300 group-hover:w-full" />
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              className="text-base text-white/80 hover:text-[#DB84F9] relative inline-block group transition-colors"
                            >
                              {item.label}
                              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-[#A855F7] to-[#DB84F9] transition-all duration-300 group-hover:w-full" />
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Compact Quick-Action Bar — fills bottom-right harmoniously */}
              <div className="p-5 sm:p-6 rounded-2xl violet-glass-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#CA7AFF]">
                    Start Growing Today
                  </p>
                  <p className="mt-1 font-display font-semibold text-lg text-[#FFFCFF]">
                    Book your free 30-minute strategy audit.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold violet-btn-primary cursor-pointer"
                  >
                    <span>Free Call</span>
                    <ArrowUpRight size={15} />
                  </button>
                  <a
                    href="https://wa.me/8801792112950"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-[#CA7AFF]/35 bg-[#120524]/80 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all"
                  >
                    <MessageCircle size={15} className="text-emerald-400" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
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
          <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 py-5 sm:py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 text-xs font-mono tracking-[0.14em] uppercase text-white/50">
            <span>© 2026 Cynlex Digital — Dhaka, Bangladesh</span>
            <div className="flex flex-wrap gap-5 sm:gap-6">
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
