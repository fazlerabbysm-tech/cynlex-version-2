"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  DollarSign,
  Layers,
  MessageCircle,
  PlayCircle,
  Plus,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

const coreServices = [
  {
    no: "01",
    icon: Search,
    title: "High-Intent Search Campaigns",
    badge: "Exact & Phrase · Negative Lists",
    desc: "Capture buyers actively searching for your products or services on Google — with strict negative keyword lists so zero budget leaks on irrelevant clicks.",
  },
  {
    no: "02",
    icon: Target,
    title: "Performance Max & Shopping",
    badge: "Search · Shopping · Discover",
    desc: "Structured asset groups and clean product feeds across Google's full network to scale e-commerce orders and qualified leads profitably.",
  },
  {
    no: "03",
    icon: PlayCircle,
    title: "YouTube & Display Retargeting",
    badge: "Video Funnels · Recall",
    desc: "Bring back website visitors and warm prospects across YouTube and the Google Display Network with conversion-focused creatives.",
  },
  {
    no: "04",
    icon: Activity,
    title: "GA4 & Server-Side Tracking",
    badge: "Calls · WhatsApp · Purchases",
    desc: "End-to-end Google Tag Manager, GA4, and Enhanced Conversions setup so Google's bidding algorithm optimizes for real revenue, not vanity clicks.",
  },
  {
    no: "05",
    icon: Layers,
    title: "Landing Page & Quality Score Sync",
    badge: "Higher Rank · Lower CPC",
    desc: "Tight alignment between search keywords, ad copy, sitelinks, and landing pages to raise Quality Score and cut cost per click.",
  },
];

const valuePillars = [
  {
    icon: TrendingUp,
    title: "Intent-First Optimization",
    desc: "We don't burn spend on broad vanity keywords. Every campaign is structured around commercial buyer intent, negative keyword hygiene, and net profit.",
  },
  {
    icon: DollarSign,
    title: "Flexible Dollar Rate",
    desc: "Transparent, flexible USD ad-spend billing tailored to your monthly Google Ads volume with zero hidden markups.",
  },
  {
    icon: Sparkles,
    title: "Minimal Service Charge",
    desc: "Fair, lean management fees designed so more of your budget goes directly into winning high-intent Google clicks.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Keyword & Margin Audit",
    duration: "Days 1–2",
    desc: "We research high-intent English & Bengali search demand, competitor ads, and your unit economics to build a focused campaign blueprint.",
  },
  {
    step: "02",
    title: "GA4, GTM & Conversion Setup",
    duration: "Days 3–5",
    desc: "We configure Google Tag Manager, GA4, Enhanced Conversions, phone call tracking, and WhatsApp/form attribution before spending a dollar.",
  },
  {
    step: "03",
    title: "Search, PMax & Ad Launch",
    duration: "Week 1–2",
    desc: "We launch tightly themed ad groups, sitelink extensions, negative keyword shields, and conversion-aligned ad copy.",
  },
  {
    step: "04",
    title: "Bid & ROAS Scaling",
    duration: "Ongoing",
    desc: "We prune wasted search terms weekly, A/B test ad angles, tune Smart Bidding, and scale the keywords driving real business.",
  },
];

const featuredClients = [
  {
    title: "BD71Shop",
    logo: "/images/clients/bd71shop.png",
    metric: "32,000+ Customers",
    tag: "Google Ads + SEO Growth",
    href: "/case-studies/bd71shop",
  },
  {
    title: "Dailyneed",
    logo: "/images/clients/dailyneed.png",
    metric: "Consistent Daily Orders",
    tag: "Google Ads + E-Commerce",
    href: "/portfolio/dailyneed",
  },
  {
    title: "Zaara's Beauty Lounge",
    logo: "/images/clients/zaara-beauty.jpg",
    metric: "High-Intent Local Bookings",
    tag: "Google Search + Local",
    href: "/portfolio/zaara-beauty-lounge",
  },
];

const googleFaqs = [
  {
    q: "How does your flexible dollar rate & minimal service charge work?",
    a: "We offer a flexible USD billing rate based on your monthly ad spend along with a minimal, transparent service charge — no bloated agency retainers. Share your budget and goals for a custom quote.",
  },
  {
    q: "Do you set up GA4, Google Tag Manager, and Enhanced Conversions?",
    a: "Yes. Every Google Ads engagement includes clean GTM, GA4, Enhanced Conversions, and call/WhatsApp/form tracking so you know exact cost per lead and ROAS.",
  },
  {
    q: "How do you prevent wasted budget on irrelevant Google searches?",
    a: "We use strict Exact and Phrase match structures alongside curated negative keyword lists and weekly search-term pruning so you never pay for 'free' or off-topic clicks.",
  },
  {
    q: "Can you run Google Ads in both Bangladesh and international markets?",
    a: "Yes. We manage Search, Performance Max, and YouTube campaigns for Bangladeshi brands (in English & Bengali) as well as international businesses targeting the US, UK, UAE, and global markets.",
  },
  {
    q: "How soon do Google Search ads start bringing inquiries?",
    a: "Because Search targets people actively looking for your solution right now, qualified calls and inquiries often begin within 1–2 weeks of launch, with scaling in months 2–3.",
  },
];

const otherServices = [
  { no: "01", slug: "web-development", name: "Website Development", tag: "WordPress · Shopify · Next.js" },
  { no: "02", slug: "meta-ads", name: "Meta Ads", tag: "Facebook · Instagram · CAPI" },
  { no: "04", slug: "seo", name: "SEO & AI Search", tag: "Technical · Local · GEO" },
];

export default function GoogleAdsPage() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const openContactModal = () => {
    window.dispatchEvent(new CustomEvent("open-contact-modal"));
  };

  return (
    <div className="clear-both">
      {/* ============ 01. SPLIT HERO ============ */}
      <section className="relative min-h-[92svh] flex items-center overflow-hidden bg-[#04010A] text-white pt-28 sm:pt-32 pb-16 sm:pb-20 border-b border-[#CA7AFF]/20">
        {/* Ambient ultraviolet blooms */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full md:blur-[140px] opacity-35"
            style={{
              background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 45%, transparent 72%)",
            }}
          />
          <div
            className="absolute top-1/2 -right-24 -translate-y-1/2 h-[560px] w-[560px] rounded-full md:blur-[150px] opacity-35"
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

        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* LEFT: Positioning + Pitch + Custom Quote CTA */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#170034]/85 border border-[#CA7AFF]/35 text-xs sm:text-sm font-medium text-[#FFE3FF] mb-6"
              >
                <Sparkles size={14} className="text-[#CA7AFF]" />
                <span>03 · Google Ads Service in Bangladesh</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[10vw] sm:text-[6.6vw] md:text-[4.8vw] lg:text-[3.5rem] xl:text-[4.1rem] text-[#FFFCFF]"
              >
                Capture buyers at the{" "}
                <span className="violet-text-gradient">moment of intent.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-base sm:text-lg md:text-xl text-white/75 leading-relaxed max-w-xl"
              >
                Our Google Ads service in Bangladesh delivers Search, Performance Max, and YouTube
                campaigns engineered around your business goals — with GA4 + Enhanced Conversions
                tracking, negative keyword protection, and a flexible dollar rate with minimal
                service charge.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="mt-9 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={openContactModal}
                  className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold tracking-wide">
                    Get Custom Quote
                  </span>
                  <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#04010A] group-hover:text-[#FFE3FF] transition-colors duration-300">
                    <ArrowUpRight size={18} strokeWidth={2.3} />
                  </span>
                </button>
              </motion.div>
            </div>

            {/* RIGHT: Google Ads 3D Icon Visual (Square / Portrait balanced with left column) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 flex items-center justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[480px] lg:max-w-[520px] aspect-square sm:aspect-[10/11] rounded-3xl border border-[#CA7AFF]/40 bg-[#1B1E24] p-2 shadow-[0_24px_80px_rgba(168,85,247,0.28)] overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/70 to-transparent" />
                <img
                  src="/images/google-ads-hero-icon.png"
                  alt="Google Ads"
                  className="w-full h-full rounded-2xl object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ 02. CORE SERVICES (5 PILLARS) ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-3xl mb-12 md:mb-16">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              Complete Google Ads Stack
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
              Turn active Google searches into{" "}
              <span className="violet-text-gradient">measurable revenue.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreServices.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.no}
                  className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between overflow-hidden border transition-all duration-300 hover:-translate-y-1 ${
                    idx === 3
                      ? "lg:col-span-2 border-[#CA7AFF]/45 bg-gradient-to-br from-[#210844]/90 via-[#110426]/95 to-[#070112]/98"
                      : "violet-glass-card"
                  }`}
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/60 to-transparent" />

                  <div>
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="h-14 w-14 rounded-2xl bg-[#FFFCFF] text-[#4C1D95] flex items-center justify-center shadow-[0_10px_28px_rgba(202,122,255,0.35)] shrink-0">
                        <Icon size={26} strokeWidth={2} />
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#170034]/90 border border-[#CA7AFF]/35 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FFE3FF]">
                        <span>{item.no}</span>
                        <span>·</span>
                        <span>{item.badge}</span>
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FFFCFF]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-white/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 03. POSITIONING: EXPERIENCE + FLEXIBLE DOLLAR RATE ============ */}
      <section className="relative violet-section-dark py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
            <div className="max-w-3xl">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
                Why Cynlex Digital
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
                High-intent Google Ads at a{" "}
                <span className="violet-text-gradient">flexible dollar rate.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={openContactModal}
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer shrink-0 self-start lg:self-auto"
            >
              <span className="text-sm sm:text-base font-semibold">Get Custom Quote</span>
              <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#04010A] group-hover:text-[#FFE3FF] transition-colors">
                <ArrowUpRight size={18} />
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {valuePillars.map((pillar) => {
              const PillarIcon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-[#CA7AFF]/30 bg-gradient-to-b from-[#170631]/92 to-[#0A0218]/96 p-7 sm:p-8"
                >
                  <div className="h-12 w-12 rounded-2xl bg-[#CA7AFF]/15 border border-[#CA7AFF]/40 text-[#FFE3FF] flex items-center justify-center mb-6">
                    <PillarIcon size={22} />
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FFFCFF]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-white/75 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 04. HOW WE WORK (HOVER-ONLY 3D FLIP CARDS) ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-2xl mb-12 md:mb-16">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              How We Work
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl text-[#FFFCFF]">
              From keyword audit to{" "}
              <span className="violet-text-gradient">profitable Google scale.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => {
              const isFlipped = hoveredStep === idx;

              return (
                <div
                  key={step.step}
                  onMouseEnter={() => setHoveredStep(idx)}
                  onMouseLeave={() => setHoveredStep(null)}
                  onClick={() => setHoveredStep((prev) => (prev === idx ? null : idx))}
                  className="h-[260px] sm:h-[280px] [perspective:1200px] cursor-pointer"
                >
                  <div
                    className={`relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] ${
                      isFlipped ? "[transform:rotateY(180deg)]" : ""
                    }`}
                  >
                    {/* FRONT */}
                    <div className="absolute inset-0 [backface-visibility:hidden] rounded-3xl violet-glass-card p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display font-bold text-4xl text-[#CA7AFF]">
                          {step.step}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-semibold tracking-[0.12em] uppercase text-white/65">
                          {step.duration}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display font-bold text-2xl text-[#FFFCFF] leading-snug">
                          {step.title}
                        </h3>
                        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] uppercase text-[#CA7AFF]">
                          <span>Hover for details</span>
                          <ArrowUpRight size={14} />
                        </div>
                      </div>
                    </div>

                    {/* BACK */}
                    <div
                      className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-3xl border border-[#CA7AFF]/55 p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[0_20px_55px_rgba(168,85,247,0.28)]"
                      style={{
                        background:
                          "linear-gradient(155deg, rgba(56,16,104,0.98) 0%, rgba(22,6,48,0.98) 52%, rgba(10,2,24,0.99) 100%)",
                      }}
                    >
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/75 to-transparent" />
                      <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#CA7AFF]">
                        {step.step} · {step.title}
                      </span>
                      <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 05. PROVEN RESULTS (REAL CLIENT LOGOS) ============ */}
      <section className="relative violet-section-dark py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
                Proven Results
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl text-[#FFFCFF]">
                Brands growing with{" "}
                <span className="violet-text-gradient">Cynlex Google Ads.</span>
              </h2>
            </div>

            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#CA7AFF] hover:text-[#FFE3FF] transition-colors shrink-0"
            >
              <span>View All Case Studies</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredClients.map((client) => (
              <Link
                key={client.title}
                href={client.href}
                className="group rounded-3xl violet-glass-card p-7 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="h-16 w-16 rounded-2xl bg-[#FFFCFF] p-2 flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.35)] overflow-hidden shrink-0">
                      <img
                        src={client.logo}
                        alt={client.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-400/12 border border-emerald-400/35 text-xs font-semibold text-emerald-200">
                      {client.metric}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors">
                    {client.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#CA7AFF]">
                    {client.tag}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/10 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] uppercase text-[#FFE3FF] group-hover:text-[#CA7AFF] transition-colors">
                  <span>View Project</span>
                  <ArrowUpRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 06. GOOGLE ADS FAQs (COLLAPSED BY DEFAULT) ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
                Questions
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[0.98] text-4xl sm:text-5xl text-[#FFFCFF] lg:sticky lg:top-28">
                Google Ads{" "}
                <span className="violet-text-gradient">FAQs.</span>
              </h2>
            </div>

            <div className="lg:col-span-7 border-t border-[#CA7AFF]/20">
              {googleFaqs.map((f, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={f.q} className="border-b border-[#CA7AFF]/20">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4 pr-4">
                        <span className="text-xs font-mono text-[#CA7AFF]/70 shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display font-semibold text-base sm:text-xl text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors">
                          {f.q}
                        </span>
                      </div>
                      <span
                        className={`h-8 w-8 rounded-full border border-[#CA7AFF]/35 flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "bg-[#A855F7] text-white rotate-45 border-[#A855F7]"
                            : "bg-[#170034]/60 text-[#CA7AFF]"
                        }`}
                      >
                        <Plus size={15} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-9 pr-8 text-sm sm:text-base text-white/75 leading-relaxed">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 07. CUSTOM QUOTE CTA + OTHER SERVICES ============ */}
      <section className="relative violet-section-deep py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="rounded-3xl border border-[#CA7AFF]/40 bg-gradient-to-br from-[#280B54]/92 via-[#120428]/96 to-[#060110]/98 p-8 sm:p-12 md:p-16 text-center shadow-[0_0_80px_rgba(168,85,247,0.25)]">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-4">
              Flexible Dollar Rate · Minimal Service Charge
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-6xl text-[#FFFCFF] max-w-3xl mx-auto">
              Ready to capture buyers searching{" "}
              <span className="violet-text-gradient">right now?</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
              Share your target services or products and monthly budget — we&apos;ll prepare a
              custom Google Search, PMax &amp; GA4 plan with our flexible dollar rate.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={openContactModal}
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer"
              >
                <span className="text-sm sm:text-base font-semibold tracking-wide">
                  Get Custom Quote
                </span>
                <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#04010A] group-hover:text-[#FFE3FF] transition-colors duration-300">
                  <ArrowUpRight size={18} strokeWidth={2.3} />
                </span>
              </button>

              <a
                href="https://wa.me/8801792112950"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-[#CA7AFF]/35 bg-[#120524]/85 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all duration-300"
              >
                <MessageCircle size={17} className="text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="mt-14 pt-12 border-t border-[#CA7AFF]/20">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#CA7AFF] block mb-6">
              Explore Other Services
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-2xl violet-glass-card p-6 flex items-center justify-between gap-4 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div>
                    <span className="text-xs font-mono text-[#CA7AFF]">{s.no}</span>
                    <h3 className="font-display font-bold text-lg text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors mt-0.5">
                      {s.name}
                    </h3>
                    <p className="text-xs text-white/55 mt-1">{s.tag}</p>
                  </div>
                  <span className="h-9 w-9 rounded-full border border-[#CA7AFF]/35 bg-[#170034]/70 text-[#FFE3FF] flex items-center justify-center group-hover:bg-[#A855F7] group-hover:border-[#A855F7] transition-colors shrink-0">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
