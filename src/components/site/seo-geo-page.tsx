"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Gauge,
  Layers,
  Link2,
  MapPin,
  MessageCircle,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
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

const coreServices = [
  {
    no: "01",
    icon: Search,
    title: "On-Page SEO & Intent Content",
    badge: "English & Bengali · CTR",
    desc: "Commercial keyword mapping, conversion-focused headings, and internal topic clusters built around real buyer search intent.",
  },
  {
    no: "02",
    icon: Gauge,
    title: "Technical SEO & Core Web Vitals",
    badge: "Crawl · Speed · Schema",
    desc: "Eliminate indexation blockers, boost mobile Core Web Vitals, and deploy clean JSON-LD schema across every key page.",
  },
  {
    no: "03",
    icon: MapPin,
    title: "Local SEO & Google Maps",
    badge: "GBP · 3-Pack · Citations",
    desc: "Google Business Profile optimization, local BD & global citations, and review velocity so nearby buyers find you first.",
  },
  {
    no: "04",
    icon: Link2,
    title: "Authority & Backlink Building",
    badge: "Digital PR · High-Trust Links",
    desc: "White-hat editorial backlinks, competitor link-gap outreach, and brand mentions that compound your domain authority safely.",
  },
  {
    no: "05",
    icon: Bot,
    title: "GEO · AI Search Citations",
    badge: "ChatGPT · Perplexity · Gemini",
    desc: "Answer-first structured content and entity clarity so AI search engines and Google AI Overviews cite your brand directly.",
  },
];

const valuePillars = [
  {
    icon: TrendingUp,
    title: "Revenue-First Organic Strategy",
    desc: "We don't chase empty vanity traffic. Every keyword cluster and page update is prioritized by buyer intent and real business inquiries.",
  },
  {
    icon: Layers,
    title: "Google + AI Search Combined",
    desc: "Traditional Page 1 rankings plus modern Generative Engine Optimization (GEO) so you capture buyers on both Google and AI assistants.",
  },
  {
    icon: Sparkles,
    title: "Transparent Monthly Growth",
    desc: "Clear monthly reporting on rankings, organic traffic, AI citations, and actual WhatsApp, call, and checkout conversions.",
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
    desc: "We map commercial, local, and AI-prompt queries in English and Bengali — prioritizing quick-win pages that bring business fastest.",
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

const featuredClients = [
  {
    title: "BD71Shop",
    logo: "/images/clients/bd71shop.png",
    metric: "32,000+ Organic Customers",
    tag: "Technical SEO + Content Scale",
    href: "/case-studies/bd71shop-seo",
  },
  {
    title: "BD71 Pet Shop",
    logo: "/images/clients/bd71-pet.png",
    metric: "Top Category Rankings",
    tag: "E-Commerce SEO + Speed",
    href: "/portfolio/bd71-pet-shop",
  },
  {
    title: "Zaara's Beauty Lounge",
    logo: "/images/clients/zaara-beauty.jpg",
    metric: "Maps 3-Pack Visibility",
    tag: "Local SEO + Lead Gen",
    href: "/portfolio/zaara-beauty-lounge",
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
    a: "Yes. For Bangladeshi businesses we optimize both English and Bengali queries, while for international brands we target regional and global English search markets.",
  },
  {
    q: "Can you optimize my existing WordPress, Shopify, or Next.js site?",
    a: "Yes. We work directly inside WordPress, WooCommerce, Shopify, Wix, Next.js, and Laravel codebases — implementing technical fixes, schema, and content without breaking your design.",
  },
  {
    q: "Do you guarantee #1 rankings on Google?",
    a: "No honest agency can guarantee a specific position because search and AI algorithms evolve continuously. We guarantee clean white-hat execution, transparent monthly reporting, and measurable growth in rankings, citations, and organic business.",
  },
];

const otherServices = [
  { no: "01", slug: "web-development", name: "Website Development", tag: "WordPress · Shopify · Next.js" },
  { no: "02", slug: "meta-ads", name: "Meta Ads", tag: "Facebook · Instagram · CAPI" },
  { no: "03", slug: "google-ads", name: "Google Ads", tag: "Search · YouTube · PMax" },
];

export default function SeoGeoPage() {
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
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
                <span>04 · SEO &amp; GEO Service in Bangladesh</span>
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
                Our SEO &amp; GEO service in Bangladesh connects five organic pillars to bring
                compounding business from Google Search, Maps, ChatGPT, Perplexity, and Gemini.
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

        {/* Hanging Wire + 5 Larger Interactive 3D Flip Cards (Swipeable on mobile, RTL marquee on desktop) */}
        <div className="relative pt-6 lg:pt-10 overflow-hidden">
          <style>{`
            @keyframes seo-marquee-rtl {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(-50%, 0, 0); }
            }
            @media (min-width: 1024px) {
              .seo-marquee-track {
                animation: seo-marquee-rtl 36s linear infinite;
              }
              .seo-marquee-wrap:hover .seo-marquee-track {
                animation-play-state: paused;
              }
            }
          `}</style>

          {/* Horizontal Hanging Wire across the viewport */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-[26px] inset-x-0 h-px bg-gradient-to-r from-transparent via-[#CA7AFF]/50 to-transparent z-0"
          />

          <div className="seo-marquee-wrap relative w-full overflow-x-auto lg:overflow-hidden snap-x snap-mandatory lg:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-4">
            {/* Soft edge fades (Desktop) */}
            <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#04010A] to-transparent z-20" />
            <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#04010A] to-transparent z-20" />

            <div className="seo-marquee-track flex w-max items-start gap-5 sm:gap-7 lg:gap-8 px-5 lg:px-4 will-change-transform">
              {[...seoPillars, ...seoPillars].map((pillar, idx) => {
                const key = `${pillar.id}-${idx}`;
                const isFlipped = flippedId === key;
                const isDuplicate = idx >= seoPillars.length;

                return (
                  <div
                    key={key}
                    className={`relative flex-col items-center shrink-0 snap-center ${
                      isDuplicate ? "hidden lg:flex" : "flex"
                    } ${pillar.drop}`}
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

      {/* ============ 02. CORE SERVICES (5 PILLARS) ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-3xl mb-12 md:mb-16">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              Complete SEO &amp; GEO Stack
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
              Everything required to rank on Google and{" "}
              <span className="violet-text-gradient">get cited by AI.</span>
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

      {/* ============ 03. POSITIONING: WHY CYNLEX DIGITAL ============ */}
      <section className="relative violet-section-dark py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
            <div className="max-w-3xl">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
                Why Cynlex Digital
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
                Compounding organic business at{" "}
                <span className="violet-text-gradient">search &amp; AI scale.</span>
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
              From technical cleanup to{" "}
              <span className="violet-text-gradient">compounding organic growth.</span>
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
                Brands ranking &amp; growing with{" "}
                <span className="violet-text-gradient">Cynlex SEO.</span>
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

      {/* ============ 06. SEO & GEO FAQs (COLLAPSED BY DEFAULT) ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
                Questions
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[0.98] text-4xl sm:text-5xl text-[#FFFCFF] lg:sticky lg:top-28">
                SEO &amp; GEO{" "}
                <span className="violet-text-gradient">FAQs.</span>
              </h2>
            </div>

            <div className="lg:col-span-7 border-t border-[#CA7AFF]/20">
              {seoFaqs.map((f, i) => {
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
              Free SEO &amp; AI Search Audit
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-6xl text-[#FFFCFF] max-w-3xl mx-auto">
              Ready to own Google &amp; AI search{" "}
              <span className="violet-text-gradient">in your niche?</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
              Share your website URL and target market — we&apos;ll send you a custom SEO &amp; GEO
              growth roadmap tailored to your business.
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
