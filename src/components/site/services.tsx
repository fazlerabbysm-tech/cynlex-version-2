"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface ServiceItem {
  no: string;
  slug: string;
  title: string;
  shortTitle: string;
  desc: string;
  badge: string;
  highlights: string[];
  stagePills: { label: string; dotColor: string }[];
  visualType: "nextjs-logo" | "meta-logo" | "google-ads-logo" | "gsc-logo";
}

const services: ServiceItem[] = [
  {
    no: "01",
    slug: "web-development",
    title: "Website Development",
    shortTitle: "Web Development",
    desc: "Fast, mobile-first websites engineered for conversion. Built with Next.js & WordPress, optimized for Bangladesh's mobile-first buyers with bKash, Nagad & SSL Commerz.",
    badge: "Conversion-First · Under 2s Load",
    highlights: ["Next.js & WordPress", "bKash / Nagad Ready", "Mobile-First UI"],
    stagePills: [
      { label: "Next.js", dotColor: "#FFFFFF" },
      { label: "WordPress", dotColor: "#38BDF8" },
      { label: "bKash / Nagad", dotColor: "#34D399" },
    ],
    visualType: "nextjs-logo",
  },
  {
    no: "02",
    slug: "meta-ads",
    title: "Meta Ads",
    shortTitle: "Meta Ads",
    desc: "Facebook & Instagram ad campaigns powered by precision audience targeting, scroll-stopping weekly creatives, and Conversion API (CAPI) tracking that turn ad spend into orders.",
    badge: "Facebook · Instagram · CAPI",
    highlights: ["Weekly Ad Creatives", "Audience & Retargeting", "ROAS Optimization"],
    stagePills: [
      { label: "Facebook Ads", dotColor: "#1877F2" },
      { label: "Instagram Ads", dotColor: "#E1306C" },
    ],
    visualType: "meta-logo",
  },
  {
    no: "03",
    slug: "google-ads",
    title: "Google Ads",
    shortTitle: "Google Ads",
    desc: "Search, Display, YouTube, and Performance Max campaigns engineered strictly for revenue — capturing high-intent Bangladeshi buyers at the exact moment they search.",
    badge: "Search · YouTube · Performance Max",
    highlights: ["High-Intent Search", "YouTube & Display", "Conversion Tracking"],
    stagePills: [
      { label: "Search", dotColor: "#4285F4" },
      { label: "Display", dotColor: "#FBBC04" },
      { label: "Performance Max", dotColor: "#34A853" },
    ],
    visualType: "google-ads-logo",
  },
  {
    no: "04",
    slug: "seo",
    title: "Search Engine Optimization",
    shortTitle: "SEO & GEO",
    desc: "Technical SEO, high-intent content clusters, local Dhaka SEO, and AI Search Optimization (GEO) that put your brand #1 on Google, ChatGPT, and Perplexity.",
    badge: "53% Organic Traffic · AI Search (GEO)",
    highlights: ["Technical & Local SEO", "Content Clusters", "ChatGPT & AI Citations"],
    stagePills: [
      { label: "Search Console", dotColor: "#4285F4" },
      { label: "Local Dhaka", dotColor: "#34A853" },
      { label: "AI Search (GEO)", dotColor: "#CA7AFF" },
    ],
    visualType: "gsc-logo",
  },
];

interface Props {
  onServiceClick?: (slug: string) => void;
}

function UnifiedServiceStage({ service }: { service: ServiceItem }) {
  const glowBg =
    service.visualType === "meta-logo"
      ? "radial-gradient(circle, rgba(0, 129, 251, 0.55) 0%, rgba(168, 85, 247, 0.45) 48%, transparent 74%)"
      : service.visualType === "google-ads-logo"
      ? "radial-gradient(circle, rgba(66, 133, 244, 0.5) 0%, rgba(168, 85, 247, 0.45) 50%, transparent 75%)"
      : service.visualType === "gsc-logo"
      ? "radial-gradient(circle, rgba(52, 168, 83, 0.45) 0%, rgba(66, 133, 244, 0.4) 42%, rgba(168, 85, 247, 0.35) 65%, transparent 80%)"
      : "radial-gradient(circle, rgba(255, 255, 255, 0.32) 0%, rgba(168, 85, 247, 0.48) 48%, transparent 75%)";

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A0318] via-[#1B083B] to-[#060212] p-8 pb-24">
      {/* Radiant ambient aura */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-[90px] opacity-60"
        style={{ background: glowBg }}
      />
      {/* Subtle orbital rings */}
      <div className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#CA7AFF]/20" />
      <div className="pointer-events-none absolute h-88 w-88 rounded-full border border-dashed border-[#CA7AFF]/15" />

      {/* Unified Centered Luminous Rounded-Square Glass Tile (identical size for all 4 services) */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 h-40 w-40 sm:h-44 sm:w-44 rounded-[32px] violet-luminous-tile flex items-center justify-center overflow-hidden"
      >
        {service.visualType === "nextjs-logo" ? (
          /* Official Next.js Icon Mark */
          <svg viewBox="0 0 180 180" className="w-24 h-24 drop-shadow-[0_0_20px_rgba(255,255,255,0.45)]" fill="none">
            <defs>
              <linearGradient id="nextLine1" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="nextLine2" x1="121" y1="54" x2="120.8" y2="106.9" gradientUnits="userSpaceOnUse">
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle cx="90" cy="90" r="84" fill="#090414" stroke="rgba(255,255,255,0.22)" strokeWidth="4" />
            <path
              d="M149.5 157.5L69.1 54H54V125.97H66.1V69.4L140 164.85C143.3 162.6 146.5 160.15 149.5 157.5Z"
              fill="url(#nextLine1)"
            />
            <rect x="115" y="54" width="12" height="72" fill="url(#nextLine2)" />
          </svg>
        ) : service.visualType === "meta-logo" ? (
          <svg viewBox="0 0 64 42" className="w-24 h-16 drop-shadow-[0_0_20px_rgba(0,129,251,0.55)]" fill="none">
            <defs>
              <linearGradient id="metaStageGrad" x1="2" y1="21" x2="62" y2="21" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0081FB" />
                <stop offset="48%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#C084FC" />
              </linearGradient>
            </defs>
            <path
              d="M10.5 34.5C6.2 34.5 3.5 30.8 3.5 25.4C3.5 15.8 9.9 6.5 17.5 6.5C22.4 6.5 26 9.8 30.8 17.4L32 19.3L33.2 17.4C38 9.8 41.6 6.5 46.5 6.5C54.1 6.5 60.5 15.8 60.5 25.4C60.5 30.8 57.8 34.5 53.5 34.5C48.7 34.5 45.6 31.1 41.2 23.8L36.1 15.4C34.2 12.2 33 11 32 11C31 11 29.8 12.2 27.9 15.4L22.8 23.8C18.4 31.1 15.3 34.5 10.5 34.5Z"
              stroke="url(#metaStageGrad)"
              strokeWidth="5.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : service.visualType === "google-ads-logo" ? (
          <svg viewBox="0 0 64 64" className="w-24 h-24 drop-shadow-[0_0_18px_rgba(66,133,244,0.45)]" fill="none">
            <path
              d="M24.2 10.6L8.8 43.4C7.2 46.8 8.6 50.8 12 52.4C15.4 54 19.4 52.6 21 49.2L36.4 16.4C38 13 36.6 9 33.2 7.4C29.8 5.8 25.8 7.2 24.2 10.6Z"
              fill="#FBBC04"
            />
            <path
              d="M39.8 10.6L55.2 43.4C56.8 46.8 55.4 50.8 52 52.4C48.6 54 44.6 52.6 43 49.2L27.6 16.4C26 13 27.4 9 30.8 7.4C34.2 5.8 38.2 7.2 39.8 10.6Z"
              fill="#4285F4"
            />
            <circle cx="15.2" cy="46.4" r="6.8" fill="#34A853" />
          </svg>
        ) : (
          /* Official Google Search Console Icon */
          <svg viewBox="0 0 64 64" className="w-24 h-24 drop-shadow-[0_0_18px_rgba(66,133,244,0.45)]" fill="none">
            {/* Search Console analytics card base */}
            <rect x="6" y="10" width="44" height="36" rx="6" fill="#FFFFFF" fillOpacity="0.95" />
            <rect x="6" y="10" width="44" height="9" rx="4" fill="#4285F4" />
            <circle cx="12" cy="14.5" r="1.5" fill="#FFFFFF" />
            <circle cx="17" cy="14.5" r="1.5" fill="#FFFFFF" />
            <circle cx="22" cy="14.5" r="1.5" fill="#FFFFFF" />
            {/* Ascending performance bars */}
            <rect x="13" y="33" width="5" height="8" rx="1.5" fill="#EA4335" />
            <rect x="21" y="28" width="5" height="13" rx="1.5" fill="#FBBC04" />
            <rect x="29" y="24" width="5" height="17" rx="1.5" fill="#34A853" />
            {/* Iconic Search Console magnifying glass */}
            <circle cx="43" cy="41" r="10" fill="#170034" stroke="#4285F4" strokeWidth="4" />
            <path d="M50.5 48.5L58 56" stroke="#34A853" strokeWidth="5" strokeLinecap="round" />
            <path d="M39 41H47M43 37V45" stroke="#FBBC04" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        )}
      </motion.div>

      {/* Channel / Feature Pills */}
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2.5">
        {service.stagePills.map((pill) => (
          <span
            key={pill.label}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#06010F]/75 border border-[#CA7AFF]/30 backdrop-blur-md text-xs font-semibold text-white"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: pill.dotColor,
                boxShadow: `0 0 8px ${pill.dotColor}`,
              }}
            />
            {pill.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Services({ onServiceClick }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  return (
    <section
      id="services"
      className="relative violet-section-dark text-white py-16 sm:py-20 md:py-28 overflow-hidden border-t border-[#CA7AFF]/20"
    >
      {/* Container matched strictly to Hero max-w-[1440px] */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <span className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#CA7AFF] block mb-4">
              ( 04 ) — Capabilities
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold tracking-[-0.03em] leading-[0.96] text-4xl sm:text-5xl md:text-6xl text-[#FFFCFF]"
            >
              What can we{" "}
              <span className="font-light italic violet-text-gradient">help you with?</span>
            </motion.h2>
          </div>

          <p className="text-base text-white/65 max-w-md leading-relaxed">
            Select any capability below to preview how we engineer websites, paid campaigns, and
            organic growth for Bangladeshi brands.
          </p>
        </div>

        {/* Interactive Split Studio: Left Selectable Service List + Right Live Preview Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT: Interactive 4-Service Selector List */}
          <div className="lg:col-span-6 flex flex-col gap-3.5">
            {services.map((s, i) => {
              const isActive = i === activeIndex;
              return (
                <div
                  key={s.slug}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => setActiveIndex(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(i);
                    }
                  }}
                  className={`group relative rounded-2xl p-5 sm:p-6 transition-all duration-350 cursor-pointer border ${
                    isActive
                      ? "bg-gradient-to-r from-[#24094A]/95 via-[#160530]/90 to-[#0C031B]/95 border-[#DB84F9]/65 shadow-[0_0_40px_rgba(168,85,247,0.28),inset_0_1px_0_rgba(255,227,255,0.3)]"
                      : "bg-[#0B021A]/65 border-[#CA7AFF]/18 hover:border-[#CA7AFF]/45 hover:bg-[#130529]/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono text-xs sm:text-sm font-semibold h-9 w-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-br from-[#8B3DFF] to-[#CA7AFF] text-[#FFFCFF] shadow-[0_0_18px_rgba(168,85,247,0.55)]"
                            : "bg-[#170034]/80 border border-[#CA7AFF]/25 text-[#CA7AFF]"
                        }`}
                      >
                        {s.no}
                      </span>
                      <h3
                        className={`font-display font-bold text-xl sm:text-2xl tracking-tight transition-colors ${
                          isActive ? "text-[#FFFCFF]" : "text-white/80 group-hover:text-white"
                        }`}
                      >
                        {s.title}
                      </h3>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className={`shrink-0 transition-all duration-300 ${
                        isActive
                          ? "text-[#DB84F9] translate-x-0.5 -translate-y-0.5"
                          : "text-white/35 group-hover:text-[#CA7AFF]"
                      }`}
                    />
                  </div>

                  {/* Expandable Description & Deliverables on Active */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed pl-0 sm:pl-13">
                          {s.desc}
                        </p>

                        <div className="mt-4 pl-0 sm:pl-13 flex flex-wrap gap-2">
                          {s.highlights.map((h) => (
                            <span
                              key={h}
                              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-emerald-400/12 border border-emerald-400/35 text-emerald-200"
                            >
                              <CheckCircle2 size={12} className="text-emerald-300" />
                              {h}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 pl-0 sm:pl-13">
                          {onServiceClick ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onServiceClick(s.slug);
                              }}
                              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono tracking-[0.16em] uppercase text-[#DB84F9] hover:text-[#FFFCFF] transition-colors cursor-pointer"
                            >
                              Explore {s.shortTitle}
                              <ArrowRight size={14} />
                            </button>
                          ) : (
                            <Link
                              href={`/services/${s.slug}`}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono tracking-[0.16em] uppercase text-[#DB84F9] hover:text-[#FFFCFF] transition-colors"
                            >
                              Explore {s.shortTitle}
                              <ArrowRight size={14} />
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Live Interactive Visual Preview Stage */}
          <div className="lg:col-span-6">
            <div className="relative h-[420px] sm:h-[480px] lg:h-full lg:min-h-[520px] rounded-3xl overflow-hidden violet-glass-card">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/70 to-transparent z-30" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.slug}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <UnifiedServiceStage service={activeService} />

                  {/* Top-left Index + Top-right Status Badge */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2 z-20">
                    <span className="font-mono text-xs tracking-[0.18em] text-[#FFE3FF] bg-[#06010F]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#CA7AFF]/35">
                      {activeService.no} / 04
                    </span>
                    <span className="font-mono text-xs tracking-[0.12em] uppercase text-[#FFE3FF]/90 bg-[#170034]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#CA7AFF]/30">
                      {activeService.badge}
                    </span>
                  </div>

                  {/* Bottom Interactive Action Bar */}
                  <div className="absolute bottom-5 left-5 right-5 z-20 p-4 sm:p-5 rounded-2xl bg-[#070212]/82 backdrop-blur-xl border border-[#CA7AFF]/28 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display font-bold text-lg sm:text-xl text-[#FFFCFF]">
                        {activeService.title}
                      </p>
                      <p className="text-xs sm:text-sm text-white/60 mt-0.5">
                        Full-service strategy &amp; execution
                      </p>
                    </div>

                    {onServiceClick ? (
                      <button
                        type="button"
                        onClick={() => onServiceClick(activeService.slug)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold violet-btn-primary cursor-pointer shrink-0"
                      >
                        Explore
                        <ArrowUpRight size={15} />
                      </button>
                    ) : (
                      <Link
                        href={`/services/${activeService.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold violet-btn-primary shrink-0"
                      >
                        Explore
                        <ArrowUpRight size={15} />
                      </Link>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
