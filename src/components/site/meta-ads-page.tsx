"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  DollarSign,
  Layers,
  MessageCircle,
  MessageSquare,
  Plus,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from "lucide-react";

type FunnelTab = "sales" | "pixel" | "bot";

const coreServices = [
  {
    no: "01",
    icon: MessageSquare,
    title: "Message Campaigns",
    badge: "Messenger · WhatsApp · IG",
    desc: "High-intent Messenger and WhatsApp ad campaigns engineered to start real buyer conversations that close into orders.",
  },
  {
    no: "02",
    icon: ShoppingBag,
    title: "Sales & Conversion Campaigns",
    badge: "Website · Catalog · ROAS",
    desc: "Advantage+ Shopping, catalog retargeting, and conversion-optimized website sales campaigns built for profitable scaling.",
  },
  {
    no: "03",
    icon: Activity,
    title: "Meta Pixel & CAPI Setup",
    badge: "Server-Side Tracking",
    desc: "Full browser Pixel + Conversions API (CAPI) with event deduplication so Meta learns from accurate purchase data.",
  },
  {
    no: "04",
    icon: Bot,
    title: "Page Auto-Reply Bot Setup",
    badge: "24/7 Smooth Operations",
    desc: "Smart instant auto-replies on Facebook Page, Messenger, and comments to answer prices, capture phone numbers, and speed up orders.",
  },
  {
    no: "05",
    icon: Layers,
    title: "Creative & Copy Optimization",
    badge: "Reels · Static · Hooks",
    desc: "Scroll-stopping Bengali & English ad creatives, offer angles, and weekly A/B testing to beat creative fatigue.",
  },
];

const valuePillars = [
  {
    icon: TrendingUp,
    title: "We Optimize for Real Business Needs",
    desc: "We don't just hit boost or spend your budget blindly. We analyze your product margin, delivery rate, and customer objections first.",
  },
  {
    icon: DollarSign,
    title: "Flexible Dollar Rate",
    desc: "Competitive, transparent USD ad-spend billing tailored to your campaign volume — no rigid hidden markups.",
  },
  {
    icon: Sparkles,
    title: "Minimal Service Charge",
    desc: "Keep more of your profit to reinvest into winning ads. Simple, fair management fees with zero bloated agency overhead.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Business & Margin Audit",
    duration: "Days 1–2",
    desc: "We study your products, profit margins, past ad data, and buyer behavior to plan the exact Message or Sales funnel you need.",
  },
  {
    step: "02",
    title: "Pixel, CAPI & Bot Setup",
    duration: "Days 3–5",
    desc: "We configure Meta Pixel, Conversions API (CAPI), domain verification, and your Page Auto-Reply Bot so zero leads slip away.",
  },
  {
    step: "03",
    title: "Creative & Campaign Launch",
    duration: "Week 1–2",
    desc: "We launch structured Message and Sales campaigns with tested hooks, clean audience signals, and scroll-stopping creatives.",
  },
  {
    step: "04",
    title: "Daily Sales Optimization",
    duration: "Ongoing",
    desc: "We cut wasted spend daily, scale winning ad sets, refresh creatives before fatigue hits, and optimize for net profit.",
  },
];

const featuredClients = [
  {
    title: "Zyro Fashion",
    logo: "/images/clients/zyro-fashion.webp",
    metric: "Ongoing Monthly Orders",
    tag: "Meta Ads · Fashion E-Commerce",
    href: "/case-studies/zyro-fashion",
  },
  {
    title: "Rimelle Footwear",
    logo: "/images/clients/rimelle-footwear.jpg",
    metric: "Profitable ROAS Scaling",
    tag: "Meta Ads · Footwear Brand",
    href: "/portfolio/rimelle-footwear",
  },
  {
    title: "SlimZenbd",
    logo: "/images/clients/slimzen.jpg",
    metric: "Consistent Daily Leads",
    tag: "Meta Ads · Health & Wellness",
    href: "/portfolio/slimzenbd",
  },
];

const metaFaqs = [
  {
    q: "How does your flexible dollar rate & minimal service charge work?",
    a: "Instead of locking you into rigid expensive retainers, we offer a flexible USD rate based on your monthly ad volume along with a minimal, transparent service charge. Share your budget and goals for a custom quote.",
  },
  {
    q: "Do you set up Meta Pixel and Conversions API (CAPI) as well?",
    a: "Yes. We configure both browser-side Meta Pixel and server-side Conversions API (CAPI) with proper event deduplication (ViewContent, AddToCart, InitiateCheckout, Purchase) on WordPress, Shopify, Next.js, or custom sites.",
  },
  {
    q: "What does the Page Auto-Reply Bot setup include?",
    a: "We set up automated Messenger & Page comment replies that instantly greet customers, share product pricing/delivery details, collect name/phone/address, and hand off hot buyers smoothly to your team.",
  },
  {
    q: "Should I run Message campaigns or Website Sales campaigns?",
    a: "It depends on your business model and ticket size. We often combine Website Sales campaigns for direct checkout with Message campaigns + retargeting for buyers who prefer confirming via inbox or WhatsApp.",
  },
  {
    q: "Do you create the ad copy and creatives in Bengali and English?",
    a: "Yes. We craft high-converting ad copy, hooks, static graphics, and video/Reels angles tailored to Bangladeshi and international buyers.",
  },
];

const otherServices = [
  { no: "01", slug: "web-development", name: "Website Development", tag: "WordPress · Shopify · Next.js" },
  { no: "03", slug: "google-ads", name: "Google Ads", tag: "Search · YouTube · PMax" },
  { no: "04", slug: "seo", name: "SEO & AI Search", tag: "Technical · Local · GEO" },
];

export default function MetaAdsPage() {
  const [activeTab, setActiveTab] = useState<FunnelTab>("sales");
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const openContactModal = () => {
    window.dispatchEvent(new CustomEvent("open-contact-modal"));
  };

  return (
    <div className="clear-both">
      {/* ============ 01. SPLIT INTERACTIVE HERO (LIVE AD FUNNEL VISUAL) ============ */}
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
                <span>02 · Meta Ads &amp; Sales Optimization</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-[10vw] sm:text-[6.6vw] md:text-[4.8vw] lg:text-[3.5rem] xl:text-[4.1rem] text-[#FFFCFF]"
              >
                We don&apos;t just run ads —{" "}
                <span className="violet-text-gradient">we optimize for sales.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-base sm:text-lg md:text-xl text-white/75 leading-relaxed max-w-xl"
              >
                Backed by deep hands-on experience, we understand your business needs first —
                combining Message &amp; Sales campaigns, Pixel + CAPI tracking, and Page Auto-Reply
                Bot automation at a flexible dollar rate with minimal service charge.
              </motion.p>

              {/* Flexible Rate & Minimal Fee Highlight Strip */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.19 }}
                className="mt-6 flex flex-wrap gap-2.5"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/12 border border-emerald-400/35 text-xs sm:text-sm font-medium text-emerald-200">
                  <DollarSign size={14} className="text-emerald-300" />
                  <span>Flexible Dollar Rate</span>
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#CA7AFF]/12 border border-[#CA7AFF]/35 text-xs sm:text-sm font-medium text-[#FFE3FF]">
                  <CheckCircle2 size={14} className="text-[#CA7AFF]" />
                  <span>Minimal Service Charge</span>
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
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

            {/* RIGHT: Interactive Live Ad Funnel / Results Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl border border-[#CA7AFF]/45 bg-gradient-to-b from-[#1A0736]/95 via-[#0F0322]/98 to-[#070112]/99 p-5 sm:p-7 shadow-[0_24px_80px_rgba(168,85,247,0.24)] overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/75 to-transparent" />

                {/* Interactive Switcher Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "sales" as FunnelTab, label: "Sales & ROAS", icon: TrendingUp },
                      { id: "pixel" as FunnelTab, label: "Pixel + CAPI", icon: Activity },
                      { id: "bot" as FunnelTab, label: "Auto-Reply Bot", icon: Bot },
                    ].map((t) => {
                      const TabIcon = t.icon;
                      const isActive = activeTab === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveTab(t.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            isActive
                              ? "bg-[#CA7AFF] text-[#090114] shadow-[0_0_20px_rgba(202,122,255,0.5)]"
                              : "bg-white/[0.05] border border-white/10 text-white/75 hover:text-white hover:border-[#CA7AFF]/40"
                          }`}
                        >
                          <TabIcon size={14} />
                          <span>{t.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>LIVE FUNNEL</span>
                  </span>
                </div>

                {/* Tab Content */}
                <div className="mt-6 min-h-[290px] sm:min-h-[310px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    {activeTab === "sales" && (
                      <motion.div
                        key="sales"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-2 gap-3.5">
                          <div className="rounded-2xl border border-[#CA7AFF]/25 bg-white/[0.04] p-4">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CA7AFF]">
                              Sales Optimization
                            </span>
                            <div className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                              4.8x ROAS
                            </div>
                            <span className="text-xs text-emerald-300">
                              +38% lower cost per order
                            </span>
                          </div>
                          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                              Active Channels
                            </span>
                            <div className="mt-1 font-display font-bold text-xl sm:text-2xl text-[#FFFCFF]">
                              Msg + Sales
                            </div>
                            <span className="text-xs text-white/75">
                              Messenger, WhatsApp &amp; Web
                            </span>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-[#0A0316]/85 p-4 space-y-3">
                          {[
                            { label: "Creative Hook & Audience Match", pct: "92%" },
                            { label: "Message & Checkout Conversion", pct: "86%" },
                            { label: "Retargeting & Repeat Buyers", pct: "79%" },
                          ].map((bar) => (
                            <div key={bar.label}>
                              <div className="flex justify-between text-xs text-white/80 mb-1.5">
                                <span>{bar.label}</span>
                                <span className="font-semibold text-[#CA7AFF]">{bar.pct}</span>
                              </div>
                              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-[#7D53C3] via-[#CA7AFF] to-emerald-400"
                                  style={{ width: bar.pct }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === "pixel" && (
                      <motion.div
                        key="pixel"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between rounded-2xl border border-emerald-400/35 bg-emerald-400/10 px-4 py-3.5">
                          <div>
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300 block">
                              Event Match Quality
                            </span>
                            <span className="font-display font-bold text-2xl text-[#FFFCFF]">
                              9.4 / 10 · Deduplicated
                            </span>
                          </div>
                          <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-xs font-bold text-emerald-200">
                            CAPI ACTIVE
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          {[
                            { event: "ViewContent", source: "Browser + Server", status: "Verified" },
                            { event: "AddToCart", source: "Browser + Server", status: "Verified" },
                            { event: "InitiateCheckout", source: "Browser + Server", status: "Verified" },
                            { event: "Purchase (৳ / $)", source: "CAPI Server Sync", status: "Matched" },
                          ].map((row) => (
                            <div
                              key={row.event}
                              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm"
                            >
                              <span className="font-semibold text-[#FFFCFF]">{row.event}</span>
                              <span className="text-white/60 hidden sm:inline">{row.source}</span>
                              <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                                <CheckCircle2 size={13} />
                                {row.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === "bot" && (
                      <motion.div
                        key="bot"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-3"
                      >
                        <div className="rounded-2xl border border-white/10 bg-[#0A0316]/90 p-4 space-y-3">
                          <div className="flex justify-start">
                            <div className="max-w-[82%] rounded-2xl rounded-tl-sm bg-white/10 px-4 py-2.5 text-xs sm:text-sm text-white/90">
                              Assalamu Alaikum, ei product-tar price koto ar Dhaka delivery charge?
                            </div>
                          </div>

                          <div className="flex justify-end">
                            <div className="max-w-[88%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-[#7D53C3]/80 to-[#572F88]/90 border border-[#CA7AFF]/40 px-4 py-3 text-xs sm:text-sm text-[#FFFCFF] space-y-1.5">
                              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-300">
                                <Bot size={12} />
                                <span>Auto-Reply Bot · Instant (1.2s)</span>
                              </div>
                              <p>
                                Walaikum Assalam! Price ৳1,450 (Dhaka delivery ৳60). Order confirm
                                korte apnar Name, Phone ar Address din — Cash on Delivery available!
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between rounded-2xl border border-[#CA7AFF]/25 bg-white/[0.03] px-4 py-3 text-xs">
                          <span className="text-white/80">
                            24/7 Comment + Inbox Auto-Reply &amp; Lead Capture
                          </span>
                          <span className="font-semibold text-[#CA7AFF]">Zero Missed Sales</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                    <span>Click tabs above to preview our Meta Ads system</span>
                    <span className="text-[#CA7AFF] font-semibold">BD &amp; Global</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ 02. CORE SERVICES (ALL 5 PILLARS) ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-3xl mb-12 md:mb-16">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              Complete Meta Growth Stack
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
              Everything required to turn ad clicks into{" "}
              <span className="violet-text-gradient">smooth daily sales.</span>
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
                Experienced sales optimization at a{" "}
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
              From ad setup to{" "}
              <span className="violet-text-gradient">scalable sales engine.</span>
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
                Brands scaling sales with{" "}
                <span className="violet-text-gradient">Cynlex Meta Ads.</span>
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

      {/* ============ 06. META ADS FAQs (COLLAPSED BY DEFAULT) ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
                Questions
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[0.98] text-4xl sm:text-5xl text-[#FFFCFF] lg:sticky lg:top-28">
                Meta Ads{" "}
                <span className="violet-text-gradient">FAQs.</span>
              </h2>
            </div>

            <div className="lg:col-span-7 border-t border-[#CA7AFF]/20">
              {metaFaqs.map((f, i) => {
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
              Ready to scale your{" "}
              <span className="violet-text-gradient">Meta Ads sales?</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
              Tell us about your products and monthly budget — we&apos;ll share a tailored Meta Ads
              + Pixel + Auto-Reply Bot plan with our flexible dollar rate.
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
