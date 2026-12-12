"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const slides = [
  {
    image: "/images/hero-web-dev.jpg",
    kicker: "Website Development · Conversion UI",
    title: "Websites engineered\nto convert.",
  },
  {
    image: "/images/hero-paid-ads.jpg",
    kicker: "Meta Ads · Google Ads · Paid Growth",
    title: "Campaigns that\ndrive revenue.",
  },
  {
    image: "/images/hero-seo.jpg",
    kicker: "SEO · Organic Authority · Growth",
    title: "Organic growth\nthat compounds.",
  },
];

const SLIDE_DURATION = 4500;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), []);

  useEffect(() => {
    slides.forEach((s, i) => {
      const img = new Image();
      img.onload = () => setLoaded((p) => ({ ...p, [i]: true }));
      img.onerror = () => setLoaded((p) => ({ ...p, [i]: false }));
      img.src = s.image;
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(t);
  }, [next, paused]);

  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[600px] sm:min-h-[640px] w-full overflow-hidden bg-[#04010A] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ===== Background image slider with smooth motion ===== */}
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{
            opacity: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 7, ease: "linear" },
          }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
            style={{
              backgroundImage: `url(${slides[index].image})`,
              backgroundColor: "#04010A",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Loading skeleton while first image loads */}
      {!loaded[0] && (
        <div className="absolute inset-0 bg-[#0B021A] animate-pulse" />
      )}

      {/* Subtle bottom & left legibility vignette — keeps right-side service visuals crisp */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#04010A] via-[#04010A]/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#04010A]/80 via-[#04010A]/25 to-transparent" />
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-[520px] w-[520px] rounded-full blur-[130px] opacity-55"
        style={{
          background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 42%, transparent 72%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-[520px] w-[520px] rounded-full blur-[130px] opacity-45"
        style={{
          background: "radial-gradient(circle, #DB84F9 0%, #572F88 45%, transparent 72%)",
        }}
      />

      {/* ===== Slide indicators (right side, vertical) ===== */}
      <div className="absolute right-4 sm:right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 hidden sm:flex flex-col gap-4">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
            className="group flex items-center gap-3 cursor-pointer"
          >
            <span
              className={`text-xs font-mono tabular-nums transition-opacity ${
                i === index ? "opacity-100 text-[#FFE3FF]" : "opacity-40 group-hover:opacity-80"
              }`}
            >
              0{i + 1}
            </span>
            <span className="relative h-px w-10 bg-white/25 overflow-hidden">
              {i === index && (
                <motion.span
                  key={index + "-bar"}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-[#A855F7] to-[#DB84F9] origin-left shadow-[0_0_12px_#CA7AFF]"
                />
              )}
            </span>
          </button>
        ))}
      </div>

      {/* ===== Minimal text — bottom aligned ===== */}
      <div className="relative z-10 h-full mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 flex flex-col justify-end pb-20 sm:pb-24 md:pb-28 pt-28 sm:pt-32 md:pt-36">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            {/* Minimal kicker */}
            <p className="font-mono text-[10px] sm:text-xs md:text-sm tracking-[0.25em] uppercase text-[#CA7AFF] mb-3 sm:mb-4 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DB84F9] shadow-[0_0_12px_#DB84F9]" />
              {slides[index].kicker}
            </p>

            {/* Minimal title — 2 lines */}
            <h1 className="font-display font-bold tracking-[-0.03em] leading-[0.94] text-[11vw] sm:text-[9vw] md:text-[6vw] lg:text-[5.5rem] xl:text-[6.5rem] break-words drop-shadow-[0_4px_30px_rgba(4,1,10,0.65)]">
              {slides[index].title.split("\n").map((line, i) => (
                <span
                  key={i}
                  className={i === 1 ? "block violet-text-gradient" : "block text-[#FFFCFF]"}
                >
                  {line}
                </span>
              ))}
            </h1>
          </motion.div>
        </AnimatePresence>

        {/* CTA row — minimal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-8 md:mt-10 flex items-end justify-between gap-4 sm:gap-6"
        >
          <a
            href="#services"
            className="group inline-flex items-center gap-2 sm:gap-3 pl-5 sm:pl-6 pr-1.5 sm:pr-2 py-1.5 sm:py-2 rounded-full violet-btn-primary"
          >
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase">
              Get Started
            </span>
            <span className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors duration-300 shadow-[0_0_18px_rgba(255,227,255,0.4)]">
              <ArrowUpRight size={16} strokeWidth={2.2} className="sm:hidden" />
              <ArrowUpRight size={18} strokeWidth={2.2} className="hidden sm:block" />
            </span>
          </a>

          {/* Slide counter */}
          <div className="flex items-baseline gap-2 font-mono text-sm tabular-nums text-white/80">
            <span className="text-2xl md:text-4xl font-display font-light text-[#FFE3FF]">
              0{index + 1}
            </span>
            <span className="text-white/40">/ 0{slides.length}</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60">
        <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="h-6 sm:h-8 w-px bg-gradient-to-b from-[#CA7AFF] to-transparent"
        />
      </div>
    </section>
  );
}
