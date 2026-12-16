"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  MessageCircle,
  Plus,
  Rocket,
  Search,
  Sparkles,
  TrendingUp,
  XCircle,
} from "lucide-react";

interface PillarCard {
  no: string;
  id: string;
  title: string;
  subtitle: string;
  tilt: string;
  drop: string;
  accentFrom: string;
  accentTo: string;
  deliverables: string[];
  renderArtwork: () => React.ReactNode;
}

const seoPillars: PillarCard[] = [
  {
    no: "01",
    id: "on-page",
    title: "On-Page SEO",
    subtitle: "Search Intent & Conversion Copy",
    tilt: "lg:-rotate-2",
    drop: "lg:mt-4",
    accentFrom: "#CA7AFF",
    accentTo: "#7D53C3",
    deliverables: [
      "Commercial & buyer-intent keyword mapping",
      "English & Bengali search query optimization",
      "Conversion-focused H1–H3 heading structure",
      "High-CTR meta titles & descriptions",
      "Strategic internal linking & topic clusters",
      "Search-friendly FAQ & conversion copy",
    ],
    renderArtwork: () => (
      <svg viewBox="0 0 280 220" className="w-full h-full" fill="none">
        <defs>
          <linearGradient id="op-card" x1="36" y1="26" x2="244" y2="194" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2A0F54" stopOpacity="0.95" />
            <stop offset="1" stopColor="#120526" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="op-bar" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#CA7AFF" />
            <stop offset="1" stopColor="#F0ABFC" />
          </linearGradient>
        </defs>
        {/* Browser / Page Frame */}
        <rect x="26" y="22" width="204" height="164" rx="18" fill="url(#op-card)" stroke="#CA7AFF" strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="46" cy="40" r="4" fill="#F472B6" fillOpacity="0.8" />
        <circle cx="60" cy="40" r="4" fill="#FBBF24" fillOpacity="0.8" />
        <circle cx="74" cy="40" r="4" fill="#34D399" fillOpacity="0.8" />
        <rect x="92" y="34" width="118" height="12" rx="6" fill="#FFFFFF" fillOpacity="0.08" />

        {/* H1 Highlight + Copy Lines */}
        <rect x="44" y="64" width="128" height="18" rx="6" fill="url(#op-bar)" />
        <rect x="44" y="92" width="164" height="9" rx="4.5" fill="#FFFFFF" fillOpacity="0.22" />
        <rect x="44" y="109" width="140" height="9" rx="4.5" fill="#FFFFFF" fillOpacity="0.16" />
        <rect x="44" y="126" width="106" height="9" rx="4.5" fill="#FFFFFF" fillOpacity="0.12" />

        {/* Keyword Chip */}
        <rect x="44" y="146" width="74" height="22" rx="11" fill="#34D399" fillOpacity="0.18" stroke="#34D399" strokeOpacity="0.55" />
        <path d="M56 157H106" stroke="#6EE7B7" strokeWidth="2.5" strokeLinecap="round" />

        {/* Large Magnifying Glass */}
        <circle cx="196" cy="134" r="40" fill="#180736" fillOpacity="0.92" stroke="#FFE3FF" strokeWidth="4" />
        <circle cx="196" cy="134" r="28" fill="#CA7AFF" fillOpacity="0.2" />
        <path d="M180 142L190 130L198 136L212 120" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M225 163L250 188" stroke="#FFE3FF" strokeWidth="9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    no: "02",
    id: "technical",
    title: "Technical SEO",
    subtitle: "Speed, Crawl & Schema Markup",
    tilt: "lg:rotate-2",
    drop: "lg:mt-10",
    accentFrom: "#38BDF8",
    accentTo: "#8B5CF6",
    deliverables: [
      "Full site crawl & indexation cleanup",
      "Core Web Vitals & mobile speed fixes",
      "Clean XML sitemaps & robots.txt rules",
      "Product, Service & FAQ JSON-LD schema",
      "Canonical tags & duplicate URL removal",
      "Mobile-first & HTTPS security checks",
    ],
    renderArtwork: () => (
      <svg viewBox="0 0 280 220" className="w-full h-full" fill="none">
        <defs>
          <linearGradient id="ts-arc" x1="56" y1="150" x2="224" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="0.5" stopColor="#CA7AFF" />
            <stop offset="1" stopColor="#34D399" />
          </linearGradient>
        </defs>
        {/* Outer Speed Rings */}
        <circle cx="140" cy="112" r="80" stroke="#38BDF8" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="140" cy="112" r="64" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="14" />
        {/* 99 Score Gauge Arc */}
        <path
          d="M 86 146 A 64 64 0 1 1 198 140"
          stroke="url(#ts-arc)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <circle cx="140" cy="112" r="44" fill="#130529" stroke="#CA7AFF" strokeOpacity="0.35" strokeWidth="1.5" />
        <text x="140" y="118" textAnchor="middle" fill="#FFFCFF" fontSize="30" fontWeight="800" fontFamily="sans-serif">
          99
        </text>
        <text x="140" y="135" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700" letterSpacing="1.5" fontFamily="sans-serif">
          VITALS
        </text>

        {/* Schema Code Badges */}
        <rect x="20" y="34" width="66" height="28" rx="9" fill="#0F0424" stroke="#38BDF8" strokeOpacity="0.5" />
        <text x="53" y="52" textAnchor="middle" fill="#7DD3FC" fontSize="12" fontWeight="700" fontFamily="monospace">
          {"</>"}
        </text>

        <rect x="194" y="156" width="68" height="28" rx="9" fill="#0F0424" stroke="#34D399" strokeOpacity="0.5" />
        <text x="228" y="174" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700" fontFamily="monospace">
          INDEX
        </text>
      </svg>
    ),
  },
  {
    no: "03",
    id: "local",
    title: "Local SEO",
    subtitle: "Google Maps & City Visibility",
    tilt: "lg:-rotate-1",
    drop: "lg:mt-3",
    accentFrom: "#F59E0B",
    accentTo: "#A855F7",
    deliverables: [
      "Google Business Profile full optimization",
      "Google Maps 3-Pack ranking strategy",
      "Local BD & global directory citations",
      "Consistent NAP (Name, Address, Phone)",
      "Customer review generation & replies",
      "City & area-specific landing pages",
    ],
    renderArtwork: () => (
      <svg viewBox="0 0 280 220" className="w-full h-full" fill="none">
        {/* Stylized Map Grid */}
        <rect x="22" y="24" width="236" height="172" rx="20" fill="#14062C" stroke="#CA7AFF" strokeOpacity="0.3" />
        <path d="M22 86L258 62M22 142L258 118M94 24L74 196M186 24L206 196" stroke="#CA7AFF" strokeOpacity="0.18" strokeWidth="4" />

        {/* Radar Rings */}
        <ellipse cx="140" cy="148" rx="68" ry="22" fill="#F59E0B" fillOpacity="0.12" stroke="#FBBF24" strokeOpacity="0.38" strokeWidth="1.5" />
        <ellipse cx="140" cy="148" rx="38" ry="12" fill="#F59E0B" fillOpacity="0.22" />

        {/* Big Location Pin */}
        <path
          d="M140 34C114 34 94 54 94 80C94 114 140 154 140 154C140 154 186 114 186 80C186 54 166 34 140 34Z"
          fill="#FFFCFF"
          stroke="#FBBF24"
          strokeWidth="3"
        />
        <circle cx="140" cy="80" r="18" fill="#572F88" />

        {/* 5-Star Rating Pill */}
        <rect x="76" y="160" width="128" height="28" rx="14" fill="#090216" stroke="#FBBF24" strokeOpacity="0.6" />
        <text x="140" y="179" textAnchor="middle" fill="#FBBF24" fontSize="13" fontWeight="800" fontFamily="sans-serif">
          ★★★★★ 5.0
        </text>
      </svg>
    ),
  },
  {
    no: "04",
    id: "authority",
    title: "Authority Building",
    subtitle: "High-Trust Backlinks & PR",
    tilt: "lg:rotate-2",
    drop: "lg:mt-9",
    accentFrom: "#F472B6",
    accentTo: "#A855F7",
    deliverables: [
      "White-hat editorial & niche backlinks",
      "Competitor backlink gap analysis",
      "Digital PR & industry brand mentions",
      "Guest features on trusted publications",
      "Broken link reclamation & outreach",
      "Toxic spam link audit & disavow",
    ],
    renderArtwork: () => (
      <svg viewBox="0 0 280 220" className="w-full h-full" fill="none">
        {/* Connection Lines */}
        <path d="M140 110L56 54M140 110L224 54M140 110L52 162M140 110L228 162" stroke="#F472B6" strokeOpacity="0.5" strokeWidth="2.5" strokeDasharray="5 5" />

        {/* Satellite Backlink Nodes */}
        <circle cx="56" cy="54" r="22" fill="#1C083C" stroke="#F472B6" strokeWidth="2.5" />
        <circle cx="224" cy="54" r="22" fill="#1C083C" stroke="#CA7AFF" strokeWidth="2.5" />
        <circle cx="52" cy="162" r="20" fill="#1C083C" stroke="#38BDF8" strokeWidth="2.5" />
        <circle cx="228" cy="162" r="20" fill="#1C083C" stroke="#34D399" strokeWidth="2.5" />

        {/* Link Icons in Satellites */}
        <path d="M48 54H64M216 54H232M45 162H59M221 162H235" stroke="#FFE3FF" strokeWidth="3" strokeLinecap="round" />

        {/* Central Authority Shield */}
        <circle cx="140" cy="110" r="46" fill="#CA7AFF" fillOpacity="0.18" />
        <path
          d="M140 58L182 74V112C182 140 164 160 140 170C116 160 98 140 98 112V74L140 58Z"
          fill="#FFFCFF"
          stroke="#F472B6"
          strokeWidth="3"
        />
        <path d="M124 114L135 125L158 98" stroke="#572F88" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    no: "05",
    id: "geo",
    title: "GEO Optimize",
    subtitle: "AI Search & LLM Citations",
    tilt: "lg:-rotate-2",
    drop: "lg:mt-5",
    accentFrom: "#34D399",
    accentTo: "#A855F7",
    deliverables: [
      "ChatGPT, Perplexity & Gemini citations",
      "Google AI Overviews answer optimization",
      "Answer-first structured content blocks",
      "Brand entity & knowledge graph signals",
      "AI-readable comparison & proof tables",
      "Zero-click & LLM prompt visibility tracking",
    ],
    renderArtwork: () => (
      <svg viewBox="0 0 280 220" className="w-full h-full" fill="none">
        {/* Neural Orbit Rings */}
        <ellipse cx="140" cy="110" rx="86" ry="34" transform="rotate(-18 140 110)" stroke="#34D399" strokeOpacity="0.4" strokeWidth="2" />
        <ellipse cx="140" cy="110" rx="86" ry="34" transform="rotate(18 140 110)" stroke="#CA7AFF" strokeOpacity="0.4" strokeWidth="2" />

        {/* Central AI Spark Core */}
        <circle cx="140" cy="110" r="44" fill="#170633" stroke="#34D399" strokeWidth="2.5" />
        <path
          d="M140 78L147 103L172 110L147 117L140 142L133 117L108 110L133 103L140 78Z"
          fill="#FFFCFF"
        />

        {/* AI Citation Chips */}
        <rect x="24" y="30" width="76" height="24" rx="12" fill="#0B031B" stroke="#34D399" strokeOpacity="0.6" />
        <text x="62" y="46" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700" fontFamily="sans-serif">
          ChatGPT
        </text>

        <rect x="180" y="30" width="78" height="24" rx="12" fill="#0B031B" stroke="#CA7AFF" strokeOpacity="0.6" />
        <text x="219" y="46" textAnchor="middle" fill="#FFE3FF" fontSize="10" fontWeight="700" fontFamily="sans-serif">
          Perplexity
        </text>

        <rect x="86" y="168" width="108" height="26" rx="13" fill="#0B031B" stroke="#38BDF8" strokeOpacity="0.6" />
        <text x="140" y="185" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontWeight="700" fontFamily="sans-serif">
          AI OVERVIEWS
        </text>
      </svg>
    ),
  },
];

const painPoints = [
  "Your site has crawl blocks, slow mobile pages, or broken indexation holding back rankings",
  "Random blog posts targeting high-competition vanity keywords that never bring leads",
  "Unoptimized Google Business Profile — invisible when local buyers search on Maps",
  "Zero structured data or entity clarity, so ChatGPT and Google AI Overviews cite competitors instead",
  "Weak domain authority with no credible backlink or brand-mention strategy",
];

const cynlexStandards = [
  "Technical foundation & sub-2s mobile speed audited and fixed from week one",
  "High-intent English & Bengali keyword clusters mapped directly to revenue pages",
  "Google Business Profile + local citations tuned for Dhaka, nationwide BD, and global search",
  "GEO-ready answer blocks, schema graphs, and entity signals built for AI search engines",
  "Transparent monthly reporting tied to rankings, organic traffic, WhatsApp leads, and orders",
];

const geoVsSeo = [
  {
    icon: Search,
    label: "Classic Search (Google & Maps)",
    title: "Capture active buyers searching right now",
    points: [
      "Rank service & e-commerce category pages on Page 1",
      "Dominate Google Maps 3-Pack for high-intent local queries",
      "Win rich snippets with FAQ, Review & Product schema",
    ],
  },
  {
    icon: Sparkles,
    label: "AI Search (GEO)",
    title: "Become the brand AI engines recommend",
    points: [
      "Get cited inside ChatGPT, Perplexity, Gemini & AI Overviews",
      "Structure clear facts, pricing context, and proof tables LLMs trust",
      "Build consistent third-party brand mentions across the web",
    ],
  },
];

const processSteps = [
  {
    step: "01",
    title: "Technical & AI Audit",
    duration: "Week 1",
    desc: "We crawl your entire site, inspect Core Web Vitals, check Google indexation, and test how AI engines currently perceive your brand.",
  },
  {
    step: "02",
    title: "Intent & Entity Blueprint",
    duration: "Week 2",
    desc: "We map commercial, local, and AI-prompt queries in English and Bengali — prioritizing quick-win pages that bring leads fastest.",
  },
  {
    step: "03",
    title: "On-Page, Tech & GEO",
    duration: "Month 1–2",
    desc: "We fix technical bottlenecks, rewrite key landing pages, deploy JSON-LD schema, and publish answer-first topical clusters.",
  },
  {
    step: "04",
    title: "Authority & Compounding",
    duration: "Ongoing",
    desc: "We earn high-trust backlinks, strengthen Google Maps signals, track AI citations, and scale the pages driving real revenue.",
  },
];

const seoFaqs = [
  {
    q: "How long does SEO & GEO take to show results?",
    a: "Technical fixes and Google Business Profile updates can lift visibility within 2–4 weeks. On-page and content clusters typically gain strong traction in 2–3 months, while authority building compounds over 6–12 months.",
  },
  {
    q: "What is GEO (Generative Engine Optimization) and why does it matter?",
    a: "More buyers now ask ChatGPT, Perplexity, Gemini, and Google AI Overviews for recommendations before clicking websites. GEO structures your site's entities, schema, and answer-first proof so AI engines cite your brand as the trusted source.",
  },
  {
    q: "Do you optimize for both English and Bengali searches?",
    a: "Yes. For Bangladeshi businesses we optimize both English and Bengali (and Banglish-intent) queries, while for international brands we target regional and global English search markets.",
  },
  {
    q: "Can you optimize my existing WordPress, Shopify, or Next.js site?",
    a: "Yes. We work directly inside WordPress, WooCommerce, Shopify, Wix, Next.js, and Laravel codebases — implementing technical fixes, schema, and content without breaking your design.",
  },
  {
    q: "Do you guarantee #1 rankings on Google?",
    a: "No honest agency can guarantee a specific position because search and AI algorithms evolve continuously. We guarantee clean white-hat execution, transparent monthly reporting, and measurable growth in rankings, citations, and organic leads.",
  },
];

export default function SeoGeoPage() {
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const openContactModal = () => {
    window.dispatchEvent(new CustomEvent("open-contact-modal"));
  };

  return (
    <div className="clear-both">
      {/* ============ 01. HANGING 4-CARD FLIP HERO (MATCHING REFERENCE STYLE) ============ */}
      <section className="relative overflow-hidden bg-[#04010A] text-white pt-28 sm:pt-32 pb-16 sm:pb-24 border-b border-[#CA7AFF]/20">
        {/* Ambient ultraviolet blooms + subtle dot grid */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full md:blur-[140px] opacity-35"
            style={{
              background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 45%, transparent 72%)",
            }}
          />
          <div
            className="absolute top-1/3 -right-24 h-[520px] w-[520px] rounded-full md:blur-[150px] opacity-30"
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

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          {/* Top Split Header matching reference */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 lg:mb-6">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#170034]/85 border border-[#CA7AFF]/35 text-xs sm:text-sm font-medium text-[#FFE3FF] mb-5"
              >
                <Sparkles size={14} className="text-[#CA7AFF]" />
                <span>04 · SEO &amp; Generative Engine Optimization (GEO)</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold tracking-[-0.035em] leading-[1.0] text-[10vw] sm:text-[7vw] md:text-[5vw] lg:text-[3.7rem] xl:text-[4.3rem] text-[#FFFCFF]"
              >
                Rank on Google{" "}
                <span className="block violet-text-gradient">and AI Search.</span>
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-md flex flex-col items-start lg:items-end lg:text-right"
            >
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Five connected organic pillars engineered to bring compounding leads from Google
                Search, Maps, ChatGPT, Perplexity, and Gemini.
              </p>

              <div className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#CA7AFF]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                <span>05 Pillars · One Organic Engine</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openContactModal}
                  className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full violet-btn-primary cursor-pointer"
                >
                  <span className="text-sm font-semibold">Get Free SEO &amp; GEO Audit</span>
                  <span className="h-9 w-9 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#04010A] group-hover:text-[#FFE3FF] transition-colors duration-300">
                    <ArrowUpRight size={16} strokeWidth={2.3} />
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Hanging Wire + 5 Larger Interactive 3D Flip Cards Scrolling Right-to-Left */}
        <div className="relative pt-6 lg:pt-10 overflow-hidden">
          <style>{`
            @keyframes seo-marquee-rtl {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(-50%, 0, 0); }
            }
            .seo-marquee-track {
              animation: seo-marquee-rtl 36s linear infinite;
            }
            .seo-marquee-wrap:hover .seo-marquee-track {
              animation-play-state: paused;
            }
          `}</style>

          {/* Horizontal Hanging Wire across the viewport */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-[26px] inset-x-0 h-px bg-gradient-to-r from-transparent via-[#CA7AFF]/50 to-transparent z-0"
          />

          <div className="seo-marquee-wrap relative w-full overflow-hidden py-4">
            {/* Soft edge fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#04010A] to-transparent z-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#04010A] to-transparent z-20" />

            <div className="seo-marquee-track flex w-max items-start gap-6 sm:gap-8 px-4 will-change-transform">
              {[...seoPillars, ...seoPillars].map((pillar, idx) => {
                const key = `${pillar.id}-${idx}`;
                const isFlipped = flippedId === key;

                return (
                  <div
                    key={key}
                    className={`relative flex flex-col items-center shrink-0 ${pillar.drop}`}
                  >
                    {/* Vertical Lanyard String + Clip (Desktop) */}
                    <div className="hidden lg:flex flex-col items-center pointer-events-none -mb-2 z-10">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#CA7AFF] shadow-[0_0_10px_#CA7AFF]" />
                      <span className="w-px h-9 bg-gradient-to-b from-[#CA7AFF]/70 to-[#CA7AFF]/25" />
                      <span className="h-4 w-8 rounded-t-md border border-[#CA7AFF]/50 bg-[#1B0738] flex items-center justify-center">
                        <span className="h-1.5 w-3.5 rounded-full bg-[#FFE3FF]/70" />
                      </span>
                    </div>

                    {/* Larger 3D Perspective Flip Container */}
                    <div
                      className={`group w-[300px] sm:w-[345px] lg:w-[375px] h-[450px] sm:h-[485px] [perspective:1200px] transition-transform duration-500 ease-out ${pillar.tilt} hover:rotate-0 hover:-translate-y-1 cursor-pointer`}
                      onClick={() => setFlippedId((prev) => (prev === key ? null : key))}
                    >
                      <div
                        className={`relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
                          isFlipped ? "[transform:rotateY(180deg)]" : ""
                        }`}
                      >
                        {/* ============ CARD FRONT ============ */}
                        <div className="absolute inset-0 [backface-visibility:hidden] rounded-[28px] border border-[#CA7AFF]/35 bg-gradient-to-b from-[#170630]/95 via-[#0E0320]/95 to-[#080114]/98 p-6 flex flex-col justify-between shadow-[0_22px_55px_rgba(0,0,0,0.65),0_0_32px_rgba(168,85,247,0.16)] overflow-hidden">
                          {/* Top Badge Header */}
                          <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.18em] uppercase text-white/60">
                            <span>CYNLEX · SEO</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#CA7AFF]/15 border border-[#CA7AFF]/30 text-[#FFE3FF]">
                              {pillar.no}
                            </span>
                          </div>

                          {/* Full-Frame Visual Illustration Box */}
                          <div
                            className="relative my-4 flex-1 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center p-2"
                            style={{
                              background: `radial-gradient(circle at 30% 25%, ${pillar.accentFrom}38 0%, ${pillar.accentTo}26 48%, rgba(8,2,18,0.94) 100%)`,
                            }}
                          >
                            <div
                              className="pointer-events-none absolute inset-0 opacity-20"
                              style={{
                                backgroundImage:
                                  "radial-gradient(rgba(255,227,255,0.45) 1px, transparent 1px)",
                                backgroundSize: "18px 18px",
                              }}
                            />
                            <div className="relative z-10 w-full h-full">
                              {pillar.renderArtwork()}
                            </div>
                          </div>

                          {/* Title + Footer */}
                          <div>
                            <h2 className="font-display font-bold text-2xl text-[#FFFCFF] leading-tight">
                              {pillar.title}
                            </h2>
                            <p className="mt-1.5 text-sm text-white/65">{pillar.subtitle}</p>

                            <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] uppercase text-[#CA7AFF]">
                              <span>Hover for details</span>
                              <span className="h-7 w-7 rounded-full bg-[#CA7AFF]/20 border border-[#CA7AFF]/40 flex items-center justify-center text-[#FFE3FF]">
                                <ArrowUpRight size={13} />
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* ============ CARD BACK (ONLY BULLET POINTS) ============ */}
                        <div
                          className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-[28px] border border-[#FFE3FF]/45 p-7 sm:p-8 flex flex-col justify-center overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.8),0_0_45px_rgba(202,122,255,0.35)]"
                          style={{
                            background:
                              "linear-gradient(145deg, rgba(64,18,118,0.98) 0%, rgba(28,8,58,0.98) 46%, rgba(16,4,36,0.99) 100%)",
                          }}
                        >
                          <div
                            className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-35 blur-2xl"
                            style={{
                              background: `radial-gradient(circle, ${pillar.accentFrom} 0%, transparent 70%)`,
                            }}
                          />
                          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/80 to-transparent" />

                          <ul className="relative z-10 space-y-4">
                            {pillar.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-3 text-sm sm:text-[15px] text-white/95 leading-snug"
                              >
                                <CheckCircle2
                                  size={18}
                                  className="text-emerald-300 shrink-0 mt-0.5"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 02. WHY MOST SEO FAILS VS CYNLEX SEO & GEO ============ */}
      <section className="relative violet-section-dark py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-3xl mb-12 md:mb-16">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              Compounding Organic Growth
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
              Traffic without buyer intent is{" "}
              <span className="violet-text-gradient">just vanity numbers.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed">
              We build SEO and GEO systems around commercial keywords, Google Maps visibility, and
              AI citations that generate real WhatsApp inquiries and orders month after month.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="rounded-3xl border border-white/10 bg-[#0A0316]/90 p-7 sm:p-9">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/12 border border-rose-500/30 text-xs font-semibold tracking-[0.14em] uppercase text-rose-300 mb-6">
                <XCircle size={14} />
                <span>Why Most SEO Stalls</span>
              </div>
              <ul className="space-y-4">
                {painPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 rounded-full bg-rose-500/15 border border-rose-400/35 text-rose-300 flex items-center justify-center shrink-0">
                      <XCircle size={12} />
                    </span>
                    <span className="text-sm sm:text-base text-white/70 leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#CA7AFF]/45 bg-gradient-to-b from-[#170530]/95 to-[#0B0218]/95 p-7 sm:p-9 shadow-[0_20px_60px_rgba(168,85,247,0.16)]">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/15 border border-emerald-400/35 text-xs font-semibold tracking-[0.14em] uppercase text-emerald-300 mb-6">
                <CheckCircle2 size={14} />
                <span>The Cynlex SEO + GEO Standard</span>
              </div>
              <ul className="space-y-4">
                {cynlexStandards.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 rounded-full bg-emerald-400/20 border border-emerald-400/45 text-emerald-300 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={12} />
                    </span>
                    <span className="text-sm sm:text-base text-white/90 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 03. GOOGLE SEARCH + AI SEARCH (GEO) DUAL ENGINE ============ */}
      <section className="relative violet-section-deep py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-3xl mb-12 md:mb-16">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              Search Is Now Hybrid
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
              Built for Google today,{" "}
              <span className="violet-text-gradient">and AI answers tomorrow.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {geoVsSeo.map((block) => {
              const BlockIcon = block.icon;
              return (
                <div
                  key={block.label}
                  className="violet-glass-card rounded-3xl p-7 sm:p-9 border border-[#CA7AFF]/25"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-12 w-12 rounded-2xl bg-[#CA7AFF]/15 border border-[#CA7AFF]/35 text-[#FFE3FF] flex items-center justify-center">
                      <BlockIcon size={22} />
                    </div>
                    <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#CA7AFF]">
                      {block.label}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#FFFCFF] mb-5">
                    {block.title}
                  </h3>
                  <ul className="space-y-3">
                    {block.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm sm:text-base text-white/80">
                        <CheckCircle2 size={16} className="text-[#CA7AFF] shrink-0 mt-1" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 04. EXECUTION ROADMAP ============ */}
      <section className="relative violet-section-dark py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-3xl mb-12 md:mb-16">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              How We Execute
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
              From technical cleanup to{" "}
              <span className="violet-text-gradient">compounding organic leads.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl border border-[#CA7AFF]/25 bg-[#0D031D]/90 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-display font-bold text-3xl violet-text-gradient">
                      {step.step}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#CA7AFF]/12 border border-[#CA7AFF]/30 text-[11px] font-semibold text-[#FFE3FF]">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#FFFCFF] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 05. PROVEN CASE STUDY HIGHLIGHT ============ */}
      <section className="relative violet-section-deep py-16 sm:py-20 md:py-24 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="rounded-3xl border border-[#CA7AFF]/35 bg-gradient-to-br from-[#170631]/95 via-[#0E0320]/95 to-[#080114]/98 p-7 sm:p-10 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/15 border border-emerald-400/35 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300 mb-5">
                <TrendingUp size={14} />
                <span>Verified Organic Growth</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#FFFCFF] leading-tight">
                32,000+ organic customers in 16 months for{" "}
                <span className="violet-text-gradient">BD71Shop.</span>
              </h2>
              <p className="mt-4 text-base text-white/75 leading-relaxed">
                Through technical SEO cleanup, product-category optimization, and consistent
                content clusters, we turned organic Google search into a predictable revenue channel.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 shrink-0">
              <Link
                href="/case-studies/bd71shop-seo"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full violet-btn-primary text-sm sm:text-base font-semibold"
              >
                <span>Read BD71Shop Case Study</span>
                <ArrowUpRight size={17} />
              </Link>
              <Link
                href="/portfolio/bd71shop"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#CA7AFF]/35 bg-[#120524]/85 text-white text-sm sm:text-base font-semibold hover:border-[#DB84F9] transition-colors"
              >
                <Globe2 size={16} className="text-[#CA7AFF]" />
                <span>View Project</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 06. FAQs ============ */}
      <section className="relative violet-section-dark py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-3xl mb-12">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              Common Questions
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl text-[#FFFCFF]">
              SEO &amp; GEO <span className="violet-text-gradient">questions answered.</span>
            </h2>
          </div>

          <div className="max-w-4xl space-y-3.5">
            {seoFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-[#CA7AFF]/25 bg-[#0D031D]/90 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-[#FFFCFF]">
                      {faq.q}
                    </span>
                    <span
                      className={`h-8 w-8 rounded-full border border-[#CA7AFF]/35 flex items-center justify-center text-[#CA7AFF] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-45 bg-[#CA7AFF]/20" : ""
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm sm:text-base text-white/75 leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 07. FINAL CTA + RELATED SERVICES ============ */}
      <section className="relative violet-section-deep py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="rounded-3xl border border-[#CA7AFF]/40 bg-gradient-to-br from-[#1C073B]/95 via-[#0E0321]/95 to-[#060110]/98 p-8 sm:p-12 md:p-14 text-center max-w-4xl mx-auto shadow-[0_24px_80px_rgba(168,85,247,0.2)]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CA7AFF]/15 border border-[#CA7AFF]/35 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFE3FF] mb-6">
              <Rocket size={14} className="text-[#CA7AFF]" />
              <span>Free SEO &amp; AI Search Audit</span>
            </div>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.02] text-3xl sm:text-5xl text-[#FFFCFF]">
              Ready to own Google &amp; AI search{" "}
              <span className="violet-text-gradient">in your niche?</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
              Share your website URL and target market — we will send you a custom SEO &amp; GEO
              growth roadmap tailored to your business.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={openContactModal}
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer"
              >
                <span className="text-sm sm:text-base font-semibold">Request Free Audit</span>
                <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#04010A] group-hover:text-[#FFE3FF] transition-colors">
                  <ArrowUpRight size={18} />
                </span>
              </button>

              <a
                href="https://wa.me/8801792112950"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#CA7AFF]/35 bg-[#120524]/85 text-white text-sm sm:text-base font-semibold hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all"
              >
                <MessageCircle size={17} className="text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-white/50">
              Explore Other Services
            </span>
            <div className="flex flex-wrap gap-3">
              {[
                { name: "Website Development", href: "/services/web-development" },
                { name: "Meta Ads", href: "/services/meta-ads" },
                { name: "Google Ads", href: "/services/google-ads" },
              ].map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/[0.04] text-xs sm:text-sm font-medium text-white/85 hover:border-[#CA7AFF]/50 hover:text-white transition-colors"
                >
                  <span>{s.name}</span>
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
