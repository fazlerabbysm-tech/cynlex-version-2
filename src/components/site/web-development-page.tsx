"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  MessageCircle,
  Plus,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import WebDevSphere from "@/components/site/web-dev-sphere";

const websiteTypes = [
  {
    no: "01",
    icon: Target,
    title: "Lead-Generation Business Websites",
    badge: "Conversion-First",
    desc: "Service, agency, clinic, and corporate websites built around clear buyer journeys, 1-tap WhatsApp buttons, and smart quote forms.",
  },
  {
    no: "02",
    icon: ShoppingBag,
    title: "E-Commerce Stores",
    badge: "bKash · Nagad · Stripe",
    desc: "High-speed online stores with bKash, Nagad, SSL Commerz, COD, Stripe, and PayPal — engineered for mobile checkout.",
  },
  {
    no: "03",
    icon: Zap,
    title: "High-Converting Ad Landing Pages",
    badge: "Meta & Google Ads Ready",
    desc: "Ultra-fast, distraction-free funnels wired with Meta Pixel, CAPI, and GA4 tracking so every ad click converts better.",
  },
  {
    no: "04",
    icon: Layers,
    title: "Custom Web Apps, Portals & SaaS",
    badge: "Next.js · React · Node · Laravel",
    desc: "Tailor-made booking platforms, marketplaces, CRM dashboards, and scalable SaaS apps with full source ownership.",
  },
  {
    no: "05",
    icon: RefreshCw,
    title: "Website Redesign & Migration",
    badge: "Speed & SEO Upgrade",
    desc: "Upgrade slow legacy websites onto modern Next.js, WordPress, or Shopify stacks with better mobile speed and SEO.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Business Audit & Stack Plan",
    duration: "Days 1–3",
    desc: "We study your offer, buyers, competitors, and reference sites — then recommend the ideal platform (WordPress, Shopify, Wix, Next.js, Node.js, or Laravel) with a clear custom proposal.",
  },
  {
    step: "02",
    title: "Conversion-First UI Design",
    duration: "Week 1–2",
    desc: "We craft a mobile-first layout engineered to guide visitors straight to inquiries or checkout. You review and approve the visual design before development starts.",
  },
  {
    step: "03",
    title: "Build, Payments & Tracking",
    duration: "Week 2–4",
    desc: "Clean development, payment gateways (bKash/Nagad/SSL Commerz or Stripe/PayPal), CMS setup, Meta Pixel/CAPI, GA4, and technical SEO foundations.",
  },
  {
    step: "04",
    title: "Speed QA, Launch & Support",
    duration: "Launch + 30 Days",
    desc: "Real mobile & desktop QA testing, zero-downtime deployment, Bengali/English CMS walkthrough training, and 30 days of post-launch technical care.",
  },
];

const featuredProjects = [
  {
    title: "BD71 Pet Shop",
    logo: "/images/clients/bd71-pet.png",
    metric: "40%+ Sales Increase",
    tag: "E-Commerce Rebuild · bKash & Nagad",
    href: "/case-studies/bd71-pet-shop",
  },
  {
    title: "BD71Shop",
    logo: "/images/clients/bd71shop.png",
    metric: "32,000+ Organic Customers",
    tag: "WordPress + SEO Foundation",
    href: "/case-studies/bd71shop",
  },
  {
    title: "Zaara's Beauty Lounge",
    logo: "/images/clients/zaara-beauty.jpg",
    metric: "Consistent Local Bookings",
    tag: "Lead-Gen Website + Local SEO",
    href: "/portfolio/zaara-beauty-lounge",
  },
  {
    title: "CYOS",
    logo: "/images/clients/cyos.png",
    metric: "Lifestyle Storefront & Growth",
    tag: "Website Design + Meta Ads",
    href: "/portfolio/cyos",
  },
];

const webFaqs = [
  {
    q: "Which platforms and tech stacks do you build with?",
    a: "We build across every major platform based on what fits your goals and budget best — WordPress & WooCommerce, Shopify, Wix, as well as fully custom web apps and high-speed sites using Next.js, React, Node.js, and Laravel. Not sure which stack you need? We recommend the right option honestly during your free consultation.",
  },
  {
    q: "How do you make sure my website actually generates business and sales?",
    a: "Design alone doesn't pay the bills. We structure every page around conversion psychology: clear above-the-fold value proposition, real trust proof, fast under-2-second mobile speed, 1-tap WhatsApp and frictionless inquiry forms, plus full Meta Pixel, Conversions API (CAPI), and GA4 tracking so your website works hand-in-hand with your ads and SEO.",
  },
  {
    q: "How does your ethical website cloning & redesign service work?",
    a: "If you admire the layout structure or user flow of a reference website — or want to migrate and upgrade your own older site onto a faster modern stack like Next.js, WordPress, or Shopify — we recreate and modernize the structure ethically using your own brand identity, original copy, and licensed/owned assets. You get a clean, fast, original website with zero copyright issues.",
  },
  {
    q: "Are there any types of websites you do NOT build?",
    a: "Yes. We follow a strict ethical build policy: we do NOT build, redesign, or clone 18+ / adult content websites, gambling/betting/casino platforms, deceptive/scam sites, or any illegal or forbidden projects. We work exclusively with legitimate businesses across Bangladesh and internationally.",
  },
  {
    q: "Can you integrate both Bangladeshi and international payment gateways?",
    a: "Absolutely. For Bangladesh-focused stores we integrate bKash, Nagad, SSL Commerz, and Cash on Delivery (COD). For international clients and global DTC brands we integrate Stripe, PayPal, and multi-currency checkout flows.",
  },
  {
    q: "How do pricing and timelines work for a custom website?",
    a: "Every business has different goals — a high-converting ad landing page is very different from a custom Laravel marketplace or Next.js SaaS platform. Instead of one-size-fits-all pricing, we start with a free 30-minute strategy audit and send you a clear, fixed-scope custom quote and timeline upfront — zero hidden fees.",
  },
];

const otherServices = [
  { no: "02", slug: "meta-ads", name: "Meta Ads", tag: "Facebook · Instagram · CAPI" },
  { no: "03", slug: "google-ads", name: "Google Ads", tag: "Search · YouTube · PMax" },
  { no: "04", slug: "seo", name: "SEO & AI Search", tag: "Technical · Local · GEO" },
];

export default function WebDevelopmentPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [activePano, setActivePano] = useState(0);
  const [panoPaused, setPanoPaused] = useState(false);

  useEffect(() => {
    if (panoPaused) return;
    const timer = setInterval(() => {
      setActivePano((prev) => (prev + 1) % websiteTypes.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [panoPaused]);

  const openContactModal = () => {
    window.dispatchEvent(new CustomEvent("open-contact-modal"));
  };

  return (
    <div className="clear-both">
      {/* ============ 01. SPLIT INTERACTIVE HERO (MATCHING HOMEPAGE HERO STYLE) ============ */}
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* LEFT: Clean Headline + Pitch + Dual CTAs */}
            <div className="lg:col-span-5 flex flex-col items-start text-left">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#170034]/85 border border-[#CA7AFF]/35 text-xs sm:text-sm font-medium text-[#FFE3FF] mb-6"
              >
                <Sparkles size={14} className="text-[#CA7AFF]" />
                <span>01 · Website Development Service in Bangladesh</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[10vw] sm:text-[7vw] md:text-[5.2vw] lg:text-[3.6rem] xl:text-[4.2rem] text-[#FFFCFF]"
              >
                Websites engineered to{" "}
                <span className="violet-text-gradient">bring real business.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-base sm:text-lg md:text-xl text-white/75 leading-relaxed max-w-lg"
              >
                Our website development service in Bangladesh builds WordPress, Shopify, Wix,
                Next.js, React, Node.js, and Laravel sites tailored to your goals — engineered for
                conversions locally and worldwide.
              </motion.p>

              {/* Action Button — Custom Quote Only */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22 }}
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

            {/* RIGHT: Homepage-Sized Auto-Rotating Orbital Tech Wheel (Hidden on Mobile) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:flex lg:col-span-7 items-center justify-end"
            >
              <WebDevSphere />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ 02. WHAT WE BUILD — 3D PANORAMA VIEW ============ */}
      <section className="relative overflow-hidden bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-14">
            <div>
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
                What We Build
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
                Any website your business needs,{" "}
                <span className="violet-text-gradient">built right.</span>
              </h2>
            </div>

            {/* Panorama Navigation Arrows (Desktop) */}
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActivePano((prev) => (prev - 1 + websiteTypes.length) % websiteTypes.length)
                }
                aria-label="Previous website type"
                className="h-11 w-11 rounded-full border border-[#CA7AFF]/35 bg-[#120524]/85 text-[#FFE3FF] hover:border-[#DB84F9] hover:bg-[#A855F7]/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => setActivePano((prev) => (prev + 1) % websiteTypes.length)}
                aria-label="Next website type"
                className="h-11 w-11 rounded-full border border-[#CA7AFF]/35 bg-[#120524]/85 text-[#FFE3FF] hover:border-[#DB84F9] hover:bg-[#A855F7]/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* 3D Curved Panorama Stage */}
          <div
            onMouseEnter={() => setPanoPaused(true)}
            onMouseLeave={() => setPanoPaused(false)}
            className="relative h-[340px] sm:h-[400px] lg:h-[440px] w-full flex items-center justify-center [perspective:1400px] select-none"
          >
            {/* Mobile Left / Right Side Navigation Buttons */}
            <button
              type="button"
              onClick={() =>
                setActivePano((prev) => (prev - 1 + websiteTypes.length) % websiteTypes.length)
              }
              aria-label="Previous website type"
              className="sm:hidden absolute left-0 top-1/2 -translate-y-1/2 z-40 h-10 w-10 rounded-full border border-[#CA7AFF]/45 bg-[#120524]/90 text-[#FFE3FF] shadow-[0_8px_24px_rgba(0,0,0,0.7)] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => setActivePano((prev) => (prev + 1) % websiteTypes.length)}
              aria-label="Next website type"
              className="sm:hidden absolute right-0 top-1/2 -translate-y-1/2 z-40 h-10 w-10 rounded-full border border-[#CA7AFF]/45 bg-[#120524]/90 text-[#FFE3FF] shadow-[0_8px_24px_rgba(0,0,0,0.7)] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
            {websiteTypes.map((item, idx) => {
              const total = websiteTypes.length;
              let diff = idx - activePano;
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;

              const abs = Math.abs(diff);
              const isCenter = diff === 0;
              const translateX = diff * 62;
              const scale = isCenter ? 1 : abs === 1 ? 0.85 : 0.7;
              const rotateY = diff * -16;
              const opacity = isCenter ? 1 : abs === 1 ? 0.78 : 0.4;
              const zIndex = 30 - abs * 10;

              const Icon = item.icon;

              return (
                <button
                  key={item.no}
                  type="button"
                  onClick={() => setActivePano(idx)}
                  style={{
                    transform: `translate3d(${translateX}%, 0, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                    opacity,
                    zIndex,
                  }}
                  className={`absolute w-[280px] sm:w-[390px] lg:w-[460px] h-[300px] sm:h-[340px] lg:h-[370px] rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer text-left focus:outline-none ${
                    isCenter
                      ? "border-2 border-[#CA7AFF]/70 bg-gradient-to-b from-[#230946]/96 via-[#120428]/98 to-[#070112]/99 shadow-[0_26px_80px_rgba(0,0,0,0.85),0_0_55px_rgba(168,85,247,0.32)]"
                      : "border border-[#CA7AFF]/25 bg-gradient-to-b from-[#16062E]/92 via-[#0D031D]/95 to-[#060110]/98 shadow-[0_18px_45px_rgba(0,0,0,0.7)]"
                  }`}
                  aria-label={item.title}
                >
                  {/* Top specular rim & corner glow */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/75 to-transparent" />
                  <div
                    className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-35 md:blur-3xl"
                    style={{
                      background: "radial-gradient(circle, #CA7AFF 0%, transparent 70%)",
                    }}
                  />

                  {/* Top Row: Large Glowing Icon + Badge */}
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div
                      className={`h-14 w-14 sm:h-16 sm:w-16 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isCenter
                          ? "bg-[#FFFCFF] text-[#4C1D95] shadow-[0_12px_32px_rgba(202,122,255,0.45)]"
                          : "bg-[#1B0738] border border-[#CA7AFF]/35 text-[#CA7AFF]"
                      }`}
                    >
                      <Icon size={28} strokeWidth={2} />
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#170034]/90 border border-[#CA7AFF]/35 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FFE3FF]">
                      <span>{item.no}</span>
                      <span>·</span>
                      <span>{item.badge}</span>
                    </span>
                  </div>

                  {/* Bottom: Bold Title + Clean Concise Description */}
                  <div className="relative z-10">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FFFCFF] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-white/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Panorama Pagination Dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {websiteTypes.map((item, idx) => (
              <button
                key={item.no}
                type="button"
                onClick={() => setActivePano(idx)}
                aria-label={`Show ${item.title}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activePano === idx
                    ? "w-8 bg-[#CA7AFF] shadow-[0_0_10px_#CA7AFF]"
                    : "w-2 bg-white/25 hover:bg-white/45"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============ 04. 4-STEP BUILD PROCESS ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-2xl mb-12 md:mb-16">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              How We Work
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl text-[#FFFCFF]">
              From idea to live{" "}
              <span className="violet-text-gradient">business engine.</span>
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
                    {/* FRONT: Step No + Duration + Title Only */}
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

                    {/* BACK: Step Details */}
                    <div
                      className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-3xl border border-[#CA7AFF]/55 p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[0_20px_55px_rgba(168,85,247,0.28)]"
                      style={{
                        background:
                          "linear-gradient(155deg, rgba(56,16,104,0.98) 0%, rgba(22,6,48,0.98) 52%, rgba(10,2,24,0.99) 100%)",
                      }}
                    >
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/75 to-transparent" />

                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#CA7AFF]">
                          {step.step} · {step.title}
                        </span>
                      </div>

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

      {/* ============ 06. REAL RESULTS / SELECTED WEB PROJECTS ============ */}
      <section className="relative violet-section-dark py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
                Proven Results
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl text-[#FFFCFF]">
                Websites that actually{" "}
                <span className="violet-text-gradient">moved the needle.</span>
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProjects.map((proj) => (
              <Link
                key={proj.title}
                href={proj.href}
                className="group rounded-3xl violet-glass-card p-7 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div
                      className={`h-16 w-16 rounded-2xl flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.35)] overflow-hidden shrink-0 ${
                        proj.title === "CYOS" ? "border border-[#CA7AFF]/45" : "bg-[#FFFCFF] p-2"
                      }`}
                    >
                      <img
                        src={proj.logo}
                        alt={proj.title}
                        className={`h-full w-full ${
                          proj.title === "CYOS" ? "object-cover" : "object-contain"
                        }`}
                      />
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-400/12 border border-emerald-400/35 text-xs font-semibold text-emerald-200">
                      {proj.metric}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#CA7AFF]">
                    {proj.tag}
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

      {/* ============ 07. WEB DEVELOPMENT FAQs (ALL COLLAPSED BY DEFAULT) ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
                Questions
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[0.98] text-4xl sm:text-5xl text-[#FFFCFF] lg:sticky lg:top-28">
                Website development{" "}
                <span className="violet-text-gradient">FAQs.</span>
              </h2>
            </div>

            <div className="lg:col-span-7 border-t border-[#CA7AFF]/20">
              {webFaqs.map((f, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={f.q} className="border-b border-[#CA7AFF]/20">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="w-full py-5 sm:py-6 flex items-center gap-4 text-left group cursor-pointer"
                    >
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#CA7AFF]/75 tabular-nums shrink-0">
                        0{i + 1}
                      </span>
                      <span className="flex-1 font-display font-semibold text-lg sm:text-xl text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors">
                        {f.q}
                      </span>
                      <span
                        className={`shrink-0 h-8 w-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "bg-gradient-to-br from-[#8B3DFF] to-[#CA7AFF] border-[#FFE3FF]/50 text-white rotate-45"
                            : "border-[#CA7AFF]/30 text-white/75 group-hover:border-[#CA7AFF]"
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
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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

      {/* ============ 08. CUSTOM QUOTE CTA + OTHER SERVICES ============ */}
      <section className="relative violet-section-deep py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          {/* Custom Quote Banner */}
          <div className="rounded-3xl border border-[#CA7AFF]/40 bg-gradient-to-br from-[#280B54]/92 via-[#120428]/96 to-[#060110]/98 p-8 sm:p-12 md:p-16 text-center shadow-[0_0_80px_rgba(168,85,247,0.25)]">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-4">
              Free 30-Minute Strategy Audit
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-6xl text-[#FFFCFF] max-w-3xl mx-auto">
              Ready for a website that actually{" "}
              <span className="violet-text-gradient">brings in business?</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
              Tell us your business goals — or share a reference site you love — and we&apos;ll send
              a tailored stack recommendation, timeline, and custom fixed quote.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={openContactModal}
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer"
              >
                <span className="text-sm sm:text-base font-semibold tracking-wide">
                  Request Custom Quote
                </span>
                <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#04010A] group-hover:text-[#FFE3FF] transition-colors duration-300">
                  <ArrowUpRight size={18} strokeWidth={2.3} />
                </span>
              </button>

              <a
                href="https://wa.me/8801792112950"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-[#CA7AFF]/35 bg-[#120524]/85 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all"
              >
                <MessageCircle size={16} className="text-emerald-400" />
                <span>WhatsApp +880 1792112950</span>
              </a>
            </div>
          </div>

          {/* Explore Other Growth Services */}
          <div className="mt-14">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-white/50 mb-5">
              Explore Other Services
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-2xl violet-glass-card p-5 flex items-center justify-between gap-4 hover:border-[#DB84F9]/60 transition-all"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#CA7AFF]">{s.no}</span>
                    <h3 className="font-display font-bold text-lg text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors">
                      {s.name}
                    </h3>
                    <p className="text-xs text-white/55 mt-0.5">{s.tag}</p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-white/45 group-hover:text-[#CA7AFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
