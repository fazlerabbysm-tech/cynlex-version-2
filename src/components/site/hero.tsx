"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import TechSphere from "@/components/site/tech-sphere";

export default function Hero() {
  const openContact = () =>
    window.dispatchEvent(new CustomEvent("open-contact-modal"));

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#04010A] text-white flex items-center pt-28 sm:pt-32 pb-16 sm:pb-20"
    >
      {/* Atmospheric Obsidian + Luminous Violet Corner Blooms */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-36 -left-32 h-[540px] w-[540px] rounded-full blur-[140px] opacity-45"
          style={{
            background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 42%, transparent 72%)",
          }}
        />
        <div
          className="absolute top-1/2 right-[-8%] -translate-y-1/2 h-[640px] w-[640px] rounded-full blur-[150px] opacity-45"
          style={{
            background: "radial-gradient(circle, #A855F7 0%, #572F88 45%, transparent 72%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(202, 122, 255, 0.8) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Main Split Container */}
      <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Editorial Headline + Pitch + Dual CTAs */}
          <div className="lg:col-span-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#170034]/80 border border-[#CA7AFF]/35 backdrop-blur-md text-xs sm:text-sm font-medium text-[#FFE3FF] mb-6 shadow-[0_0_24px_rgba(168,85,247,0.2)]"
            >
              <Sparkles size={14} className="text-[#CA7AFF]" />
              <span>Every platform, one growth engine</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold tracking-[-0.035em] leading-[1.0] text-[10vw] sm:text-[7vw] md:text-[5.5vw] lg:text-[4.1rem] xl:text-[4.7rem] text-[#FFFCFF]"
            >
              Scale across every platform,{" "}
              <span className="violet-text-gradient">not just one.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-base sm:text-lg md:text-xl text-white/75 leading-relaxed max-w-xl"
            >
              Website Development, Meta Ads, Google Ads, SEO, WordPress, Shopify, and AI Search —
              Cynlex Digital connects every digital touchpoint to turn traffic into measurable
              revenue.
            </motion.p>

            {/* Primary + Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={openContact}
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer"
              >
                <span className="text-sm sm:text-base font-semibold tracking-wide">
                  Start Growing Today
                </span>
                <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#04010A] group-hover:text-[#FFE3FF] transition-colors duration-300">
                  <ArrowUpRight size={18} strokeWidth={2.3} />
                </span>
              </button>

              <Link
                href="/packages"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-[#CA7AFF]/35 bg-[#140529]/75 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all duration-300 backdrop-blur-md"
              >
                <span>Explore Packages</span>
                <ArrowRight
                  size={16}
                  className="text-[#CA7AFF] transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            {/* Clean Trust Signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.38 }}
              className="mt-10 pt-7 border-t border-[#CA7AFF]/18 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/65"
            >
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                50+ Projects Delivered
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                32,000+ Organic Customers Driven
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                Mirpur-1, Dhaka Studio
              </span>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Interactive 3D Spinning Icon Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <TechSphere />
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Hint */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-1.5 text-white/45">
        <span className="text-[10px] font-mono tracking-[0.28em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="h-5 w-px bg-gradient-to-b from-[#CA7AFF] to-transparent"
        />
      </div>
    </section>
  );
}
