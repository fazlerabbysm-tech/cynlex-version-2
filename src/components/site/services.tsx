"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

interface ServiceItem {
  no: string;
  slug: string;
  title: string;
  tabLabel: string;
  mobileTabLabel: string;
  shortTitle: string;
  desc: string;
  badge: string;
  image: string;
  imageFit?: "cover" | "contain";
  cardBg?: string;
  featherMask?: boolean;
  imagePadding?: string;
  brandTint?: string;
  brandTintOpacity?: string;
  centerGlow?: string;
  pills: string[];
  visualType: "nextjs-logo" | "meta-logo" | "google-ads-logo" | "gsc-logo";
}

const services: ServiceItem[] = [
  {
    no: "01",
    slug: "web-development",
    title: "Website Development",
    tabLabel: "Website Development",
    mobileTabLabel: "Web Dev",
    shortTitle: "Web Development",
    desc: "Fast, mobile-first Next.js & WordPress websites engineered for conversion — built with bKash, Nagad & SSL Commerz checkout.",
    badge: "Under 2s Load",
    image: "/images/service-web-dev.jpg",
    imageFit: "cover",
    brandTint: "linear-gradient(155deg, #7C3AED 0%, #A855F7 55%, #CA7AFF 100%)",
    brandTintOpacity: "opacity-30 group-hover:opacity-20",
    centerGlow:
      "radial-gradient(circle at 50% 38%, rgba(202, 122, 255, 0.22) 0%, rgba(125, 83, 195, 0.12) 48%, transparent 74%)",
    pills: ["Next.js", "WordPress", "bKash / Nagad"],
    visualType: "nextjs-logo",
  },
  {
    no: "02",
    slug: "meta-ads",
    title: "Meta Ads",
    tabLabel: "Meta Ads",
    mobileTabLabel: "Meta Ads",
    shortTitle: "Meta Ads",
    desc: "Facebook & Instagram campaigns powered by weekly in-house creatives, precision targeting, and Conversions API (CAPI) ROAS tracking.",
    badge: "FB · IG · CAPI",
    image: "/images/service-meta-ads-custom.png",
    imageFit: "contain",
    cardBg: "linear-gradient(180deg, #0D0422 0%, #19073B 45%, #110428 74%, #04010A 100%)",
    featherMask: true,
    imagePadding: "pt-12 pb-28 sm:pb-32 px-2 sm:px-4",
    brandTint: "linear-gradient(150deg, #7C3AED 0%, #A855F7 52%, #DB84F9 100%)",
    brandTintOpacity: "opacity-75 group-hover:opacity-60",
    centerGlow:
      "radial-gradient(ellipse 68% 50% at 50% 42%, rgba(202, 122, 255, 0.28) 0%, rgba(124, 58, 237, 0.16) 52%, transparent 78%)",
    pills: ["Facebook Ads", "Instagram", "CAPI Tracking"],
    visualType: "meta-logo",
  },
  {
    no: "03",
    slug: "google-ads",
    title: "Google Ads",
    tabLabel: "Google Ads",
    mobileTabLabel: "Google Ads",
    shortTitle: "Google Ads",
    desc: "Search, Display, YouTube, and Performance Max campaigns engineered for revenue — capturing high-intent buyers the moment they search.",
    badge: "Search · YT · PMax",
    image: "/images/service-google-ads-custom.png",
    imageFit: "contain",
    cardBg: "linear-gradient(180deg, #13042B 0%, #240A4E 42%, #120429 74%, #04010A 100%)",
    featherMask: false,
    imagePadding: "pt-16 pb-32 sm:pb-36 px-8 sm:px-14",
    brandTint: "linear-gradient(150deg, #8B3DFF 0%, #CA7AFF 55%, #DB84F9 100%)",
    brandTintOpacity: "opacity-25 group-hover:opacity-15",
    centerGlow:
      "radial-gradient(ellipse 70% 50% at 50% 41%, rgba(248, 242, 255, 0.94) 0%, rgba(226, 198, 255, 0.68) 40%, rgba(168, 85, 247, 0.28) 66%, transparent 86%)",
    pills: ["Search", "YouTube", "Performance Max"],
    visualType: "google-ads-logo",
  },
  {
    no: "04",
    slug: "seo",
    title: "SEO & AI Search",
    tabLabel: "SEO & AI Search",
    mobileTabLabel: "SEO & GEO",
    shortTitle: "SEO & GEO",
    desc: "Technical SEO, local Dhaka visibility, Bengali & English content clusters, and GEO to rank across Google, ChatGPT, and Perplexity.",
    badge: "Organic · AI Search",
    image: "/images/service-seo-custom.png",
    imageFit: "contain",
    cardBg: "linear-gradient(180deg, #180638 0%, #2A0C5A 46%, #14052E 76%, #04010A 100%)",
    featherMask: true,
    imagePadding: "pt-12 pb-28 sm:pb-32 px-2 sm:px-4",
    brandTint: "linear-gradient(135deg, #6D28D9 0%, #9333EA 48%, #CA7AFF 100%)",
    brandTintOpacity: "opacity-95 group-hover:opacity-85",
    centerGlow:
      "radial-gradient(ellipse 68% 50% at 50% 42%, rgba(202, 122, 255, 0.28) 0%, rgba(109, 40, 217, 0.18) 54%, transparent 78%)",
    pills: ["Technical SEO", "Local Dhaka", "AI Search (GEO)"],
    visualType: "gsc-logo",
  },
];

interface Props {
  onServiceClick?: (slug: string) => void;
}

function MiniBrandIcon({
  visualType,
  idPrefix,
}: {
  visualType: ServiceItem["visualType"];
  idPrefix: string;
}) {
  if (visualType === "nextjs-logo") {
    return (
      <svg viewBox="0 0 180 180" className="w-5 h-5 shrink-0" fill="none">
        <defs>
          <linearGradient
            id={`${idPrefix}-n1`}
            x1="109"
            y1="116.5"
            x2="144.5"
            y2="160.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id={`${idPrefix}-n2`}
            x1="121"
            y1="54"
            x2="120.8"
            y2="106.9"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="90" cy="90" r="84" fill="#090414" stroke="rgba(255,255,255,0.28)" strokeWidth="6" />
        <path
          d="M149.5 157.5L69.1 54H54V125.97H66.1V69.4L140 164.85C143.3 162.6 146.5 160.15 149.5 157.5Z"
          fill={`url(#${idPrefix}-n1)`}
        />
        <rect x="115" y="54" width="12" height="72" fill={`url(#${idPrefix}-n2)`} />
      </svg>
    );
  }

  if (visualType === "meta-logo") {
    return (
      <svg viewBox="0 0 64 42" className="w-6 h-4 shrink-0" fill="none">
        <defs>
          <linearGradient id={`${idPrefix}-m`} x1="2" y1="21" x2="62" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0081FB" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#CA7AFF" />
          </linearGradient>
        </defs>
        <path
          d="M10.5 34.5C6.2 34.5 3.5 30.8 3.5 25.4C3.5 15.8 9.9 6.5 17.5 6.5C22.4 6.5 26 9.8 30.8 17.4L32 19.3L33.2 17.4C38 9.8 41.6 6.5 46.5 6.5C54.1 6.5 60.5 15.8 60.5 25.4C60.5 30.8 57.8 34.5 53.5 34.5C48.7 34.5 45.6 31.1 41.2 23.8L36.1 15.4C34.2 12.2 33 11 32 11C31 11 29.8 12.2 27.9 15.4L22.8 23.8C18.4 31.1 15.3 34.5 10.5 34.5Z"
          stroke={`url(#${idPrefix}-m)`}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (visualType === "google-ads-logo") {
    return (
      <svg viewBox="0 0 48 48" className="w-5 h-5 shrink-0" fill="none">
        <path
          fill="#EA4335"
          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
        />
        <path
          fill="#4285F4"
          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
        />
        <path
          fill="#FBBC05"
          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
        />
        <path
          fill="#34A853"
          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className="w-5 h-5 shrink-0" fill="none">
      <rect x="6" y="10" width="44" height="36" rx="6" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="6" y="10" width="44" height="9" rx="4" fill="#4285F4" />
      <rect x="13" y="33" width="5" height="8" rx="1.5" fill="#EA4335" />
      <rect x="21" y="28" width="5" height="13" rx="1.5" fill="#FBBC04" />
      <rect x="29" y="24" width="5" height="17" rx="1.5" fill="#34A853" />
      <circle cx="43" cy="41" r="10" fill="#170034" stroke="#4285F4" strokeWidth="4" />
      <path d="M50.5 48.5L58 56" stroke="#34A853" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function Services({ onServiceClick }: Props) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxTranslate, setMaxTranslate] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const activeIndexRef = useRef(0);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  // Measure horizontal overflow dynamically so right-to-left travel fits any screen width cleanly
  useEffect(() => {
    const measure = () => {
      setIsMobile(window.innerWidth < 768);
      if (!viewportRef.current || !trackRef.current) return;
      const overflow = Math.max(
        0,
        trackRef.current.scrollWidth - viewportRef.current.clientWidth
      );
      setMaxTranslate(overflow);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const HOLD_START = 0.14;
  const HOLD_END = 0.92;

  const trackX = useTransform(
    smoothProgress,
    [0, HOLD_START, HOLD_END, 1],
    [0, 0, -maxTranslate, -maxTranslate]
  );

  const barProgress = useTransform(smoothProgress, [HOLD_START, HOLD_END], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isMobile) return;
    const travel = Math.max(0, Math.min(1, (latest - HOLD_START) / (HOLD_END - HOLD_START)));
    const idx = Math.min(
      services.length - 1,
      Math.round(travel * (services.length - 1))
    );
    if (idx !== activeIndexRef.current) {
      activeIndexRef.current = idx;
      setActiveIndex(idx);
    }
  });

  const scrollMobileTo = (index: number) => {
    const container = mobileScrollRef.current;
    if (!container) return;
    const bounded = Math.max(0, Math.min(services.length - 1, index));
    const card = container.children[bounded] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({
        left: card.offsetLeft - 20,
        behavior: "smooth",
      });
    }
    setMobileIndex(bounded);
  };

  const handleMobileScroll = () => {
    const container = mobileScrollRef.current;
    if (!container) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDiff = Infinity;
    Array.from(container.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const diff = Math.abs(center - elCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    if (closestIdx !== mobileIndex) {
      setMobileIndex(closestIdx);
    }
  };

  const scrollToService = (index: number) => {
    if (!runwayRef.current) return;
    const bounded = Math.max(0, Math.min(services.length - 1, index));
    const rect = runwayRef.current.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const scrollableDistance = Math.max(1, runwayRef.current.offsetHeight - window.innerHeight);
    const targetProgress =
      bounded === 0
        ? 0
        : HOLD_START + (bounded / (services.length - 1)) * (HOLD_END - HOLD_START);
    const targetY = runwayTop + scrollableDistance * targetProgress;

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="services"
      className="relative violet-section-dark text-white border-t border-[#CA7AFF]/20 overflow-x-clip"
    >
      {/* Editorial Section Intro (scrolls naturally above the sticky horizontal runway) */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 pt-14 sm:pt-18 md:pt-24 pb-6 sm:pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <div>
            <span className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3 sm:mb-4">
              ( 04 ) — Capabilities
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold tracking-[-0.03em] leading-[0.98] text-4xl sm:text-5xl md:text-6xl text-[#FFFCFF]"
            >
              What can we{" "}
              <span className="violet-text-gradient">help you with?</span>
            </motion.h2>
          </div>

          <p className="text-sm sm:text-base text-white/65 max-w-md leading-relaxed">
            Scroll through our core growth services — from high-converting websites and paid ads
            to compounding organic &amp; AI search visibility.
          </p>
        </div>
      </div>

      {/* ============ MOBILE: NATIVE 60FPS SWIPE CAROUSEL (NO STICKY LAG) ============ */}
      <div className="md:hidden pb-14">
        {/* Mobile Tab Switcher */}
        <div className="px-5 mb-4">
          <div className="grid grid-cols-4 rounded-2xl border border-[#CA7AFF]/20 bg-[#080213] overflow-hidden divide-x divide-[#CA7AFF]/15">
            {services.map((s, idx) => {
              const isActive = idx === mobileIndex;
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => scrollMobileTo(idx)}
                  aria-pressed={isActive}
                  className={`py-3 px-1 text-center font-mono text-[10px] font-bold tracking-[0.06em] uppercase transition-colors ${
                    isActive
                      ? "bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#CA7AFF] text-[#FFFCFF]"
                      : "text-white/65"
                  }`}
                >
                  {s.mobileTabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Native Smooth Horizontal Scroll Track */}
        <div
          ref={mobileScrollRef}
          onScroll={handleMobileScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {services.map((s) => (
            <article
              key={s.slug}
              style={s.cardBg ? { background: s.cardBg } : undefined}
              className="relative w-[84vw] max-w-[360px] h-[430px] shrink-0 snap-center rounded-2xl border border-[#CA7AFF]/25 bg-[#070212] overflow-hidden"
            >
              {s.imageFit === "contain" ? (
                <div className="relative z-10 h-full w-full flex items-center justify-center pt-14 pb-32 px-5">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full w-full object-contain"
                  />
                </div>
              ) : (
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                    decoding="async"
                  className="relative z-10 h-full w-full object-cover object-center"
                />
              )}

              {/* Lightweight bottom gradient overlay */}
              <div
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(13,4,34,0.35) 0%, rgba(13,4,34,0.12) 38%, rgba(7,2,18,0.92) 80%, rgba(4,1,10,0.98) 100%)",
                }}
              />

              {/* Top Badge Row */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#06010F]/90 border border-[#CA7AFF]/35">
                  <MiniBrandIcon visualType={s.visualType} idPrefix={`mob-${s.slug}`} />
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#FFE3FF]">
                    {s.no} / 04
                  </span>
                </div>
                <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-full bg-[#170034]/90 border border-[#CA7AFF]/30 text-[#FFE3FF]/90">
                  {s.badge}
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-5">
                <h3 className="font-display font-bold uppercase tracking-[-0.02em] leading-[1.04] text-2xl text-[#FFFCFF]">
                  {s.title}
                </h3>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {s.pills.slice(0, 2).map((pill) => (
                      <span
                        key={pill}
                        className="px-2.5 py-1 rounded-full bg-[#14072A]/90 border border-white/15 font-mono text-[9.5px] tracking-[0.1em] uppercase text-white/90"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                  {onServiceClick ? (
                    <button
                      type="button"
                      onClick={() => onServiceClick(s.slug)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold violet-btn-primary"
                    >
                      <span>Explore</span>
                      <ArrowUpRight size={14} />
                    </button>
                  ) : (
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold violet-btn-primary"
                    >
                      <span>Explore</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Bottom Controls */}
        <div className="px-5 mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollMobileTo(mobileIndex - 1)}
              disabled={mobileIndex === 0}
              aria-label="Previous service"
              className="h-9 w-9 rounded-full border border-[#CA7AFF]/30 bg-[#120424]/80 flex items-center justify-center text-white/85 disabled:opacity-35"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => scrollMobileTo(mobileIndex + 1)}
              disabled={mobileIndex === services.length - 1}
              aria-label="Next service"
              className="h-9 w-9 rounded-full border border-[#CA7AFF]/30 bg-[#120424]/80 flex items-center justify-center text-white/85 disabled:opacity-35"
            >
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {services.map((s, idx) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => scrollMobileTo(idx)}
                aria-label={`Go to ${s.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === mobileIndex ? "w-6 bg-[#CA7AFF]" : "w-1.5 bg-white/25"
                }`}
              />
            ))}
          </div>

          <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#FFE3FF] font-semibold tabular-nums">
            {services[mobileIndex].no} / 0{services.length}
          </span>
        </div>
      </div>

      {/* ============ DESKTOP: STICKY SCROLL-DRIVEN RIGHT-TO-LEFT SHOWCASE ============ */}
      <div
        ref={runwayRef}
        className="hidden md:block relative h-[290vh] lg:h-[350vh] pb-8"
      >
        <div className="sticky top-[92px] sm:top-[104px] md:top-[110px] h-[calc(100svh-108px)] sm:h-[calc(100svh-124px)] md:h-[calc(100svh-132px)] flex flex-col overflow-hidden">
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 md:px-10 flex-1 min-h-0 flex flex-col">
            <div className="flex-1 min-h-0 flex flex-col rounded-2xl sm:rounded-3xl border border-[#CA7AFF]/20 overflow-hidden bg-[#070212]/95 shadow-[0_24px_80px_rgba(4,1,10,0.75)]">
              {/* TOP SEGMENTED TAB BAR (contained to site width) */}
              <div className="relative z-20 w-full border-b border-[#CA7AFF]/20 bg-[#080213]/95 md:backdrop-blur-xl">
                <div className="grid grid-cols-4 divide-x divide-[#CA7AFF]/15">
                  {services.map((s, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={s.slug}
                        type="button"
                        onClick={() => scrollToService(idx)}
                        aria-pressed={isActive}
                        className={`relative px-1 sm:px-4 md:px-6 py-3.5 sm:py-4 md:py-5 text-center transition-colors duration-200 cursor-pointer overflow-hidden ${
                          isActive
                            ? "bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#CA7AFF] text-[#FFFCFF] shadow-[inset_0_1px_0_rgba(255,227,255,0.4)]"
                            : "text-white/65 hover:text-[#FFFCFF] hover:bg-[#170034]/75"
                        }`}
                      >
                        {/* Top active accent hairline */}
                        {isActive && (
                          <span className="absolute inset-x-0 top-0 h-[2.5px] bg-[#FFE3FF]" />
                        )}
                        <span className="flex items-center justify-center gap-1.5 sm:gap-2 font-mono text-[9.5px] sm:text-xs md:text-[13px] font-bold tracking-[0.06em] sm:tracking-[0.16em] uppercase">
                          <span
                            className={`hidden md:inline text-[11px] ${
                              isActive ? "text-[#FFE3FF]" : "text-[#CA7AFF]/70"
                            }`}
                          >
                            {s.no}
                          </span>
                          <span className="md:hidden whitespace-nowrap">{s.mobileTabLabel}</span>
                          <span className="hidden md:inline truncate">{s.tabLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* HORIZONTAL TRACK — CARDS GLIDE RIGHT-TO-LEFT ON VERTICAL SCROLL */}
              <div
                ref={viewportRef}
                className="relative flex-1 min-h-0 w-full overflow-hidden"
              >
                <motion.div
                  ref={trackRef}
                  style={{ x: trackX }}
                  className="flex h-full w-max will-change-transform"
                >
                  {services.map((s, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <article
                        key={s.slug}
                        onClick={() => {
                          if (!isActive) scrollToService(idx);
                        }}
                        style={s.cardBg ? { background: s.cardBg } : undefined}
                        className={`group relative h-full w-[82vw] sm:w-[460px] md:w-[500px] lg:w-[560px] xl:w-[600px] shrink-0 overflow-hidden border-r border-[#CA7AFF]/20 bg-[#070212] ${
                          isActive ? "cursor-default" : "cursor-pointer"
                        }`}
                      >
                        {/* Ambient Brand Spotlight Glow behind artwork */}
                        {s.centerGlow && (
                          <div
                            className="pointer-events-none absolute inset-0 z-0"
                            style={{ background: s.centerGlow }}
                            aria-hidden="true"
                          />
                        )}

                        {/* Relevant Service Image (cover for portrait art, seamless uncropped contain for landscape visuals) */}
                        {s.imageFit === "contain" ? (
                          <div
                            className={`relative z-10 h-full w-full flex items-center justify-center ${
                              s.imagePadding ?? "pt-12 pb-28 px-4"
                            }`}
                          >
                            <img
                              src={s.image}
                              alt={s.title}
                              loading="lazy"
                            decoding="async"
                              style={
                                s.featherMask
                                  ? {
                                      maskImage:
                                        "radial-gradient(ellipse 84% 78% at 50% 50%, black 52%, transparent 100%)",
                                      WebkitMaskImage:
                                        "radial-gradient(ellipse 84% 78% at 50% 50%, black 52%, transparent 100%)",
                                    }
                                  : undefined
                              }
                              className={`max-h-full max-w-full w-full object-contain drop-shadow-[0_18px_42px_rgba(168,85,247,0.45)] transition-transform duration-500 ease-out ${
                                isActive
                                  ? "scale-[1.02]"
                                  : "scale-100 md:brightness-[0.82] md:group-hover:brightness-100 md:group-hover:scale-[1.02]"
                              }`}
                            />
                          </div>
                        ) : (
                          <img
                            src={s.image}
                            alt={s.title}
                            loading="lazy"
                            decoding="async"
                            className={`relative z-10 h-full w-full object-cover object-center transition-transform duration-500 ease-out ${
                              isActive
                                ? "scale-[1.02]"
                                : "scale-100 md:brightness-[0.68] md:group-hover:brightness-90 md:group-hover:scale-[1.02]"
                            }`}
                          />
                        )}

                        {/* Cynlex Brand Ultraviolet Color-Grading Wash */}
                        {s.brandTint && (
                          <div
                            className={`pointer-events-none absolute inset-0 z-10 mix-blend-color ${
                              s.brandTintOpacity ?? "opacity-55"
                            }`}
                            style={{ background: s.brandTint }}
                            aria-hidden="true"
                          />
                        )}

                        {/* Cynlex Brand-Colored Violet Shadow Overlay & Edge Vignette */}
                        <div
                          className="pointer-events-none absolute inset-0 z-10"
                          style={{
                            background:
                              s.imageFit === "contain"
                                ? "linear-gradient(180deg, rgba(46,12,92,0.42) 0%, rgba(124,58,237,0.14) 28%, rgba(87,47,136,0.34) 56%, rgba(23,5,48,0.88) 80%, rgba(7,2,18,0.98) 100%)"
                                : "linear-gradient(180deg, rgba(46,12,92,0.52) 0%, rgba(124,58,237,0.16) 32%, rgba(87,47,136,0.46) 64%, rgba(15,4,34,0.92) 86%, rgba(4,1,10,0.97) 100%)",
                            boxShadow:
                              "inset 0 0 90px rgba(139, 61, 255, 0.34), inset 0 -100px 90px -24px rgba(124, 58, 237, 0.42)",
                          }}
                        />

                        {/* Luminous Active Top Edge Rim */}
                        <div
                          className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                          style={{
                            background:
                              "linear-gradient(90deg, transparent, #CA7AFF, #FFE3FF, #CA7AFF, transparent)",
                          }}
                        />

                        {/* Top Metadata Row: Platform Icon + Index & Capability Badge */}
                        <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-20 flex items-center justify-between gap-2 sm:gap-3">
                          <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 rounded-full bg-[#06010F]/88 md:bg-[#06010F]/75 md:backdrop-blur-md border border-[#CA7AFF]/35 whitespace-nowrap shrink-0">
                            <MiniBrandIcon visualType={s.visualType} idPrefix={`card-${s.slug}`} />
                            <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.16em] text-[#FFE3FF]">
                              {s.no} / 04
                            </span>
                          </div>

                          <span className="font-mono text-[9.5px] sm:text-[11px] tracking-[0.1em] sm:tracking-[0.14em] uppercase px-2.5 sm:px-3 py-1.5 rounded-full bg-[#170034]/90 md:bg-[#170034]/80 md:backdrop-blur-md border border-[#CA7AFF]/30 text-[#FFE3FF]/90 whitespace-nowrap shrink-0">
                            {s.badge}
                          </span>
                        </div>

                        {/* Bottom Editorial Content Overlay */}
                        <div className="absolute inset-x-0 bottom-0 z-20 px-5 sm:px-7 md:px-9 pb-5 sm:pb-7 md:pb-9 pt-6">
                          <h3 className="font-display font-bold uppercase tracking-[-0.02em] leading-[1.02] text-2xl sm:text-3xl md:text-4xl text-[#FFFCFF] drop-shadow-[0_2px_18px_rgba(4,1,10,0.85)]">
                            {s.title}
                          </h3>

                          {/* Bottom Pills + Explore Service Action */}
                          <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2">
                              {s.pills.map((pill) => (
                                <span
                                  key={pill}
                                  className="px-3.5 py-1.5 rounded-full bg-[#14072A]/85 md:bg-white/12 hover:bg-white/20 md:backdrop-blur-md border border-white/20 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase text-white/95 transition-colors"
                                >
                                  {pill}
                                </span>
                              ))}
                            </div>

                            {onServiceClick ? (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onServiceClick(s.slug);
                                }}
                                className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer shrink-0 ${
                                  isActive
                                    ? "violet-btn-primary"
                                    : "bg-[#06010F]/88 md:bg-[#06010F]/75 border border-[#CA7AFF]/40 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/25 md:backdrop-blur-md"
                                }`}
                              >
                                <span>Explore</span>
                                <ArrowUpRight size={15} />
                              </button>
                            ) : (
                              <Link
                                href={`/services/${s.slug}`}
                                onClick={(e) => e.stopPropagation()}
                                className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-200 shrink-0 ${
                                  isActive
                                    ? "violet-btn-primary"
                                    : "bg-[#06010F]/88 md:bg-[#06010F]/75 border border-[#CA7AFF]/40 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/25 md:backdrop-blur-md"
                                }`}
                              >
                                <span>Explore</span>
                                <ArrowUpRight size={15} />
                              </Link>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </motion.div>
              </div>

              {/* BOTTOM INTERACTIVE CONTROLS + CONTINUOUS SCROLL PROGRESS BAR */}
              <div className="relative z-20 border-t border-[#CA7AFF]/20 bg-[#070212]/95 md:backdrop-blur-xl px-4 sm:px-6 md:px-8 py-3 sm:py-3.5">
                <div className="flex items-center justify-between gap-4">
                  {/* Prev / Next quick-step buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollToService(activeIndex - 1)}
                      disabled={activeIndex === 0}
                      aria-label="Previous service"
                      className="h-9 w-9 rounded-full border border-[#CA7AFF]/30 bg-[#120424]/80 flex items-center justify-center text-white/85 hover:border-[#DB84F9] hover:bg-[#A855F7]/25 disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                      <ArrowLeft size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToService(activeIndex + 1)}
                      disabled={activeIndex === services.length - 1}
                      aria-label="Next service"
                      className="h-9 w-9 rounded-full border border-[#CA7AFF]/30 bg-[#120424]/80 flex items-center justify-center text-white/85 hover:border-[#DB84F9] hover:bg-[#A855F7]/25 disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                      <ArrowRight size={15} />
                    </button>
                  </div>

                  {/* Continuous scroll progress bar */}
                  <div className="flex-1 max-w-md h-[3px] rounded-full bg-white/12 overflow-hidden">
                    <motion.div
                      style={{ scaleX: barProgress, transformOrigin: "0% 50%" }}
                      className="h-full w-full bg-gradient-to-r from-[#8B3DFF] via-[#CA7AFF] to-[#FFE3FF]"
                    />
                  </div>

                  {/* Active counter + subtle cue */}
                  <div className="flex items-center gap-3 font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-white/60 shrink-0">
                    <span className="hidden sm:inline">Scroll to slide</span>
                    <span className="text-[#FFE3FF] font-semibold tabular-nums">
                      {services[activeIndex].no} / 0{services.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
