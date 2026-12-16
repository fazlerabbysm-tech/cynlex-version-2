"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Globe,
  Layers,
  MessageCircle,
  Plus,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  XCircle,
  Zap,
} from "lucide-react";

interface TechStackItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  whatWeBuild: string;
  leadAdvantage: string;
  bestFor: string;
  accent: string;
}

const techStacks: TechStackItem[] = [
  {
    id: "wordpress",
    name: "WordPress",
    category: "CMS & WooCommerce",
    tagline: "Flexible, SEO-ready websites you can manage effortlessly.",
    whatWeBuild:
      "Custom-themed business sites, WooCommerce stores with bKash/Nagad/SSL Commerz & Stripe, corporate portals, and content blogs.",
    leadAdvantage:
      "Fast landing page iterations, Yoast/RankMath SEO structure, instant WhatsApp & CRM lead forms.",
    bestFor: "Service businesses, BD & global e-commerce, content-driven brands",
    accent: "#38BDF8",
  },
  {
    id: "shopify",
    name: "Shopify",
    category: "Global & DTC E-Commerce",
    tagline: "High-converting online stores built to scale paid ad ROAS.",
    whatWeBuild:
      "Custom Shopify 2.0 storefronts, conversion-tuned product pages, upsell funnels, international checkout (Stripe/PayPal), and Pixel/CAPI sync.",
    leadAdvantage:
      "Frictionless mobile checkout engineered to cut cart abandonment and maximize ad return.",
    bestFor: "Fashion, beauty, DTC brands selling locally or worldwide",
    accent: "#34D399",
  },
  {
    id: "wix",
    name: "Wix",
    category: "Fast Visual Launch",
    tagline: "Clean, rapid-launch websites with simple visual editing.",
    whatWeBuild:
      "Polished Wix & Wix Studio sites for agencies, consultants, portfolios, clinics, and local service brands needing fast turnaround.",
    leadAdvantage:
      "Built-in booking flows, lead capture forms, and rapid campaign launch without heavy dev overhead.",
    bestFor: "Consultants, local service providers, quick MVP launches",
    accent: "#FBBF24",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "High-Speed Custom Web",
    tagline: "Sub-second performance, elite SEO & app-grade UX.",
    whatWeBuild:
      "Bespoke brand websites, headless e-commerce, high-speed ad landing pages, and full-stack TypeScript web applications.",
    leadAdvantage:
      "90+ Lighthouse scores & instant page loads that keep mobile ad traffic from bouncing.",
    bestFor: "Growth brands, SaaS, high-traffic e-commerce & conversion funnels",
    accent: "#FFFFFF",
  },
  {
    id: "react",
    name: "React",
    category: "Interactive Frontend",
    tagline: "Dynamic interfaces, calculators & interactive user journeys.",
    whatWeBuild:
      "Interactive SPAs, custom quote calculators, client portals, booking interfaces, and component-driven design systems.",
    leadAdvantage:
      "Engaging multi-step interactive funnels that qualify prospects and boost form completion rates.",
    bestFor: "Custom tools, interactive funnels, modern web interfaces",
    accent: "#61DAFB",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Scalable Backend & APIs",
    tagline: "Real-time APIs, integrations & automation engines.",
    whatWeBuild:
      "Custom REST/GraphQL backends, payment gateway webhooks (bKash, Nagad, SSL Commerz, Stripe), CRM pipelines, and SaaS APIs.",
    leadAdvantage:
      "Instant lead routing to WhatsApp, email, Slack, or CRM so your sales team responds in seconds.",
    bestFor: "SaaS backends, custom integrations, high-volume platforms",
    accent: "#68A063",
  },
  {
    id: "laravel",
    name: "Laravel",
    category: "Enterprise PHP & Portals",
    tagline: "Rock-solid custom business systems, ERPs & marketplaces.",
    whatWeBuild:
      "Multi-vendor marketplaces, custom e-commerce engines, inventory & booking management systems, and secure enterprise web portals.",
    leadAdvantage:
      "Tailored business workflows, automated invoicing, and reliable high-security lead & order databases.",
    bestFor: "Marketplaces, custom business portals, complex web applications",
    accent: "#FF4D4D",
  },
];

function TechBrandIcon({ id, active }: { id: string; active: boolean }) {
  const glow = active ? "scale-110" : "opacity-85 group-hover:opacity-100";

  if (id === "wordpress") {
    return (
      <svg viewBox="0 0 48 48" className={`w-7 h-7 transition-transform duration-300 ${glow}`} fill="none">
        <circle cx="24" cy="24" r="20" stroke="#38BDF8" strokeWidth="2.8" />
        <path
          d="M11 19.5L17.6 37.2L22.5 23.5L19.5 15.5M26.5 15.5L32.2 33.5L36.8 20.5C37.4 18.7 36.8 16.4 35.4 15.3M15.8 15.5H22.2M26.8 15.5H32.2"
          stroke="#38BDF8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "shopify") {
    return (
      <svg viewBox="0 0 48 48" className={`w-7 h-7 transition-transform duration-300 ${glow}`} fill="none">
        <path
          d="M13 15L10.5 38.5L34.5 42L38 15L13 15Z"
          fill="#34D399"
          fillOpacity="0.16"
          stroke="#34D399"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M19 15V12C19 9.2 21.2 7 24 7C26.8 7 29 9.2 29 12V15"
          stroke="#34D399"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M27.5 23.5C26.2 22.5 24 22.3 22.5 23.2C21 24.1 21 26 22.8 26.8L25.8 28C27.6 28.8 27.8 31 26 32.2C24.2 33.4 21.8 33 20.5 31.8"
          stroke="#34D399"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "wix") {
    return (
      <svg viewBox="0 0 48 48" className={`w-7 h-7 transition-transform duration-300 ${glow}`} fill="none">
        <path
          d="M6 17L10.5 32L15 20L19.5 32L24 17"
          stroke="#FBBF24"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M29.5 21V32" stroke="#FBBF24" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="29.5" cy="16" r="1.8" fill="#FBBF24" />
        <path
          d="M34.5 21L42 32M42 21L34.5 32"
          stroke="#FBBF24"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "nextjs") {
    return (
      <svg viewBox="0 0 48 48" className={`w-7 h-7 transition-transform duration-300 ${glow}`} fill="none">
        <circle cx="24" cy="24" r="20" fill="#0B0418" stroke="#FFFFFF" strokeWidth="2.4" />
        <path d="M17 33V15L35 37" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M31 15V26" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "react") {
    return (
      <svg viewBox="0 0 48 48" className={`w-7 h-7 transition-transform duration-300 ${glow}`} fill="none">
        <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
        <ellipse cx="24" cy="24" rx="18" ry="7.2" stroke="#61DAFB" strokeWidth="2.2" />
        <ellipse cx="24" cy="24" rx="18" ry="7.2" transform="rotate(60 24 24)" stroke="#61DAFB" strokeWidth="2.2" />
        <ellipse cx="24" cy="24" rx="18" ry="7.2" transform="rotate(120 24 24)" stroke="#61DAFB" strokeWidth="2.2" />
      </svg>
    );
  }

  if (id === "nodejs") {
    return (
      <svg viewBox="0 0 48 48" className={`w-7 h-7 transition-transform duration-300 ${glow}`} fill="none">
        <path
          d="M24 5L40.5 14.5V33.5L24 43L7.5 33.5V14.5L24 5Z"
          fill="#68A063"
          fillOpacity="0.16"
          stroke="#68A063"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 30V18L29.5 30V18"
          stroke="#68A063"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Laravel
  return (
    <svg viewBox="0 0 48 48" className={`w-7 h-7 transition-transform duration-300 ${glow}`} fill="none">
      <path
        d="M9 12L17 7.5L25 12V24L33 19.5L40 23.5V32.5L25 41L9 32V12Z"
        fill="#FF4D4D"
        fillOpacity="0.14"
        stroke="#FF4D4D"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M17 16.5V31.5L25 36M25 24L33 28.5"
        stroke="#FF4D4D"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const websiteTypes = [
  {
    no: "01",
    icon: Target,
    title: "Lead-Generation Business Websites",
    badge: "Conversion-First",
    desc: "Service, agency, clinic, real estate, and corporate websites structured around clear buyer journeys, trust proof, 1-tap WhatsApp buttons, and smart quote forms that turn visitors into booked calls.",
    stacks: ["WordPress", "Next.js", "Wix"],
  },
  {
    no: "02",
    icon: ShoppingBag,
    title: "E-Commerce Stores (Local + Global)",
    badge: "bKash · Nagad · Stripe",
    desc: "High-speed online stores with bKash, Nagad, SSL Commerz, Cash on Delivery (COD), Stripe, and PayPal — engineered for Bangladesh's 80%+ mobile buyers and international shoppers alike.",
    stacks: ["Shopify", "WooCommerce", "Next.js"],
  },
  {
    no: "03",
    icon: Zap,
    title: "High-Converting Ad Landing Pages",
    badge: "Built for Meta & Google Ads",
    desc: "Ultra-fast, distraction-free sales funnels and offer pages wired with Meta Pixel, Conversions API (CAPI), and GA4 tracking so every taka or dollar of ad spend brings higher ROAS.",
    stacks: ["Next.js", "React", "WordPress"],
  },
  {
    no: "04",
    icon: Layers,
    title: "Custom Web Apps, Dashboards & SaaS",
    badge: "Full-Stack Engineering",
    desc: "Tailor-made portals, booking platforms, multi-vendor marketplaces, CRM dashboards, and scalable SaaS products built cleanly from the ground up with full source code ownership.",
    stacks: ["Next.js", "React", "Node.js", "Laravel"],
  },
  {
    no: "05",
    icon: Copy,
    title: "Ethical Website Cloning & Migration",
    badge: "Clean Rebuild & Upgrade",
    desc: "Love a proven website layout or want to move your existing site to a faster platform? We recreate and upgrade structures ethically using your own brand, copy, and assets — faster and SEO-safe.",
    stacks: ["Any Platform → Modern Stack"],
  },
];

const painPoints = [
  "Slow mobile loading that makes 60%+ of ad clicks bounce before seeing your offer",
  "Pretty brochure layout with no clear CTA, buried WhatsApp button, or confusing lead flow",
  "Missing Meta Pixel, Conversions API (CAPI), or GA4 tracking — flying blind on ad ROI",
  "Clunky checkout without bKash/Nagad (for BD) or Stripe/PayPal (for global buyers)",
  "Weak technical SEO structure so Google and AI search engines never recommend you",
];

const cynlexStandards = [
  "Sub-2s mobile-first engineering built to capture leads on 3G/4G and desktop alike",
  "Above-the-fold conversion architecture: sharp positioning, social proof & instant WhatsApp/form CTAs",
  "End-to-end conversion tracking (Pixel, CAPI, GA4, call & WhatsApp lead attribution) wired on day one",
  "Seamless bKash, Nagad, SSL Commerz, COD, Stripe & PayPal payment integration",
  "Clean semantic HTML, schema markup, fast indexing & AI Search (GEO) foundations baked in",
];

const processSteps = [
  {
    step: "01",
    title: "Lead Audit & Stack Plan",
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
    metric: "40%+ Sales Increase",
    tag: "E-Commerce Rebuild · bKash & Nagad",
    desc: "Mobile-first e-commerce rebuild with 3-step checkout, bKash/Nagad/SSL Commerz integration, and under-2s load speed.",
    href: "/case-studies/bd71-pet-shop",
  },
  {
    title: "BD71Shop",
    metric: "32,000+ Organic Customers",
    tag: "WordPress + SEO Foundation",
    desc: "Scalable digital products storefront paired with clean technical SEO architecture that compounded organic demand.",
    href: "/case-studies/bd71shop",
  },
  {
    title: "Zaara's Beauty Lounge",
    metric: "Consistent Local Bookings",
    tag: "Lead-Gen Website + Local SEO",
    desc: "Conversion-focused service website with instant booking & WhatsApp lead capture for high-intent Dhaka clients.",
    href: "/portfolio/zaara-beauty-lounge",
  },
];

const webFaqs = [
  {
    q: "Which platforms and tech stacks do you build with?",
    a: "We build across every major platform based on what fits your goals and budget best — WordPress & WooCommerce, Shopify, Wix, as well as fully custom web apps and high-speed sites using Next.js, React, Node.js, and Laravel. Not sure which stack you need? We recommend the right option honestly during your free consultation.",
  },
  {
    q: "How do you make sure my website actually generates leads and sales?",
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
  const [selectedStackId, setSelectedStackId] = useState<string>("nextjs");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const selectedStack =
    techStacks.find((t) => t.id === selectedStackId) || techStacks[0];

  const openContactModal = () => {
    window.dispatchEvent(new CustomEvent("open-contact-modal"));
  };

  return (
    <div className="clear-both">
      {/* ============ 01. SPLIT INTERACTIVE HERO ============ */}
      <section className="relative overflow-hidden bg-[#04010A] text-white pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 md:pb-28 border-b border-[#CA7AFF]/20">
        {/* Ambient ultraviolet blooms (desktop blur, mobile lightweight radial) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full md:blur-[140px] opacity-35"
            style={{
              background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 45%, transparent 72%)",
            }}
          />
          <div
            className="absolute bottom-0 -right-24 h-[520px] w-[520px] rounded-full md:blur-[150px] opacity-30"
            style={{
              background: "radial-gradient(circle, #A855F7 0%, #572F88 45%, transparent 72%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT: Lead-Focused Positioning + Custom Quote CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#170034]/85 border border-[#CA7AFF]/35 text-xs sm:text-sm font-medium text-[#FFE3FF] mb-6"
              >
                <Sparkles size={14} className="text-[#CA7AFF]" />
                <span>01 · Website Development — BD &amp; Global</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold tracking-[-0.035em] leading-[1.0] text-4xl sm:text-5xl md:text-[56px] xl:text-[64px] text-[#FFFCFF]"
              >
                Websites engineered to{" "}
                <span className="violet-text-gradient">bring real leads.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-base sm:text-lg text-white/75 leading-relaxed max-w-xl"
              >
                From <strong className="text-[#FFFCFF] font-semibold">WordPress, Shopify, and Wix</strong>{" "}
                to custom{" "}
                <strong className="text-[#FFFCFF] font-semibold">
                  Next.js, React, Node.js, and Laravel
                </strong>{" "}
                — we build any kind of website tailored to your requirements, built for speed,
                conversions, and measurable revenue in Bangladesh and worldwide.
              </motion.p>

              {/* Quick Capability Pills */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="mt-6 flex flex-wrap gap-2"
              >
                {[
                  "Lead-Gen Architecture",
                  "bKash / Nagad + Stripe",
                  "Ethical Cloning & Redesign",
                  "Under 2s Speed",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-[#CA7AFF]/25 text-xs font-medium text-white/85"
                  >
                    <CheckCircle2 size={12} className="text-emerald-300 shrink-0" />
                    {tag}
                  </span>
                ))}
              </motion.div>

              {/* Dual Action Buttons — Custom Quote Only (No Fixed Prices) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.26 }}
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

                <a
                  href="https://wa.me/8801792112950"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-[#CA7AFF]/35 bg-[#120524]/85 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all duration-300"
                >
                  <MessageCircle size={16} className="text-emerald-400" />
                  <span>Free Audit on WhatsApp</span>
                </a>
              </motion.div>
            </div>

            {/* RIGHT: Interactive Clickable Tech Hub (WordPress, Shopify, Wix, Next.js, React, Node.js, Laravel) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl border border-[#CA7AFF]/30 bg-gradient-to-b from-[#160530]/95 via-[#0D031F]/96 to-[#060110]/98 p-5 sm:p-7 shadow-[0_24px_80px_rgba(4,1,10,0.8),0_0_50px_rgba(168,85,247,0.16)] overflow-hidden">
                {/* Top specular rim */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/65 to-transparent" />

                {/* Hub Header */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#CA7AFF]">
                      Interactive Tech Hub
                    </p>
                    <p className="text-xs sm:text-sm text-white/60 mt-0.5">
                      Tap or hover any platform to see what we build
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/12 border border-emerald-400/35 text-[11px] font-semibold text-emerald-200 whitespace-nowrap">
                    <Globe size={12} />
                    Any Stack
                  </span>
                </div>

                {/* Clickable / Hoverable 7-Platform Icon Selector */}
                <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-4 xl:grid-cols-7 gap-2.5">
                  {techStacks.map((stack) => {
                    const isActive = stack.id === selectedStack.id;
                    return (
                      <button
                        key={stack.id}
                        type="button"
                        onClick={() => setSelectedStackId(stack.id)}
                        onMouseEnter={() => setSelectedStackId(stack.id)}
                        aria-pressed={isActive}
                        className={`group relative flex flex-col items-center justify-center gap-2 py-3 px-2 rounded-2xl border transition-all duration-250 cursor-pointer ${
                          isActive
                            ? "bg-gradient-to-b from-[#2E0B5E] to-[#170433] border-[#DB84F9]/80 shadow-[0_0_24px_rgba(168,85,247,0.4)] -translate-y-0.5"
                            : "bg-[#090216]/85 border-white/10 hover:border-[#CA7AFF]/45 hover:bg-[#14052B]"
                        }`}
                      >
                        <TechBrandIcon id={stack.id} active={isActive} />
                        <span
                          className={`text-[10.5px] font-semibold tracking-tight leading-none ${
                            isActive ? "text-[#FFFCFF]" : "text-white/65 group-hover:text-white"
                          }`}
                        >
                          {stack.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Interactive Stack Preview Stage */}
                <div className="mt-5 rounded-2xl border border-[#CA7AFF]/22 bg-[#06010F]/90 p-5 sm:p-6 min-h-[250px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedStack.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 rounded-xl bg-[#170034] border border-[#CA7AFF]/35 flex items-center justify-center shrink-0">
                            <TechBrandIcon id={selectedStack.id} active />
                          </div>
                          <div>
                            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#FFFCFF] leading-tight">
                              {selectedStack.name}
                            </h2>
                            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#CA7AFF]">
                              {selectedStack.category}
                            </p>
                          </div>
                        </div>

                        <span
                          className="h-2.5 w-2.5 rounded-full mt-2 shrink-0"
                          style={{
                            backgroundColor: selectedStack.accent,
                            boxShadow: `0 0 12px ${selectedStack.accent}`,
                          }}
                        />
                      </div>

                      <p className="text-sm sm:text-[15px] text-[#FFE3FF] font-medium">
                        {selectedStack.tagline}
                      </p>

                      <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                        {selectedStack.whatWeBuild}
                      </p>

                      <div className="rounded-xl bg-emerald-400/10 border border-emerald-400/25 px-3.5 py-2.5 flex items-start gap-2.5">
                        <TrendingUp size={15} className="text-emerald-300 shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-[13px] text-emerald-100 leading-snug">
                          <strong className="font-semibold text-emerald-200">Lead-Gen Edge:</strong>{" "}
                          {selectedStack.leadAdvantage}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs text-white/55">
                          <strong className="text-white/80 font-medium">Best for:</strong>{" "}
                          {selectedStack.bestFor}
                        </span>
                        <button
                          type="button"
                          onClick={openContactModal}
                          className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] uppercase text-[#DB84F9] hover:text-[#FFFCFF] transition-colors cursor-pointer shrink-0"
                        >
                          <span>Build with {selectedStack.name}</span>
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ 02. LEAD-GENERATION FIRST: PROBLEM VS CYNLEX STANDARD ============ */}
      <section className="relative violet-section-dark py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-3xl mb-12 md:mb-16">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              Built for Revenue, Not Just Looks
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
              A pretty website without leads is an{" "}
              <span className="violet-text-gradient">expensive brochure.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed">
              Every line of layout, copy, speed optimization, and tracking we ship has one job:
              turn cold visitors into WhatsApp inquiries, booked strategy calls, and paid orders.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Typical Websites */}
            <div className="rounded-3xl border border-white/10 bg-[#0A0316]/90 p-7 sm:p-9">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/12 border border-rose-500/30 text-xs font-semibold tracking-[0.14em] uppercase text-rose-300 mb-6">
                <XCircle size={14} />
                <span>Why Most Websites Fail to Convert</span>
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

            {/* Cynlex Lead-Engine Standard */}
            <div className="rounded-3xl border border-[#CA7AFF]/50 bg-gradient-to-b from-[#24094A]/90 via-[#120428]/95 to-[#070112]/98 p-7 sm:p-9 shadow-[0_0_60px_rgba(168,85,247,0.2)]">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/15 border border-emerald-400/40 text-xs font-semibold tracking-[0.14em] uppercase text-emerald-200 mb-6">
                <Rocket size={14} />
                <span>The Cynlex Lead-Engine Standard</span>
              </div>
              <ul className="space-y-4">
                {cynlexStandards.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 rounded-full bg-emerald-400/20 border border-emerald-300/60 text-emerald-200 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={12} />
                    </span>
                    <span className="text-sm sm:text-base text-[#FFFCFF]/90 leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 03. EVERY TYPE OF WEBSITE WE BUILD ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div>
              <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
                What We Build
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]">
                Any website your business needs,{" "}
                <span className="violet-text-gradient">built right.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={openContactModal}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#CA7AFF] hover:text-[#FFE3FF] transition-colors cursor-pointer shrink-0"
            >
              <span>Discuss your project scope</span>
              <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websiteTypes.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.no}
                  className={`group rounded-3xl p-7 flex flex-col justify-between border transition-all duration-300 ${
                    idx === 4
                      ? "md:col-span-2 lg:col-span-2 border-[#CA7AFF]/45 bg-gradient-to-br from-[#210844]/90 via-[#110426]/95 to-[#070112]/98"
                      : "violet-glass-card"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="h-11 w-11 rounded-2xl bg-[#170034] border border-[#CA7AFF]/35 flex items-center justify-center text-[#CA7AFF] group-hover:text-[#FFE3FF] transition-colors">
                        <Icon size={20} />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-[#CA7AFF]/25 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FFE3FF]/85">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FFFCFF] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-white/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {item.stacks.map((st) => (
                        <span
                          key={st}
                          className="px-2.5 py-1 rounded-full bg-[#170034]/85 border border-[#CA7AFF]/25 text-[11px] font-medium text-[#E0B3FF]"
                        >
                          {st}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={openContactModal}
                      className="inline-flex items-center gap-1 text-xs font-bold tracking-[0.12em] uppercase text-[#CA7AFF] hover:text-[#FFFCFF] transition-colors cursor-pointer"
                    >
                      <span>Quote</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 04. ETHICAL CLONING + STRICT CONTENT POLICY ============ */}
      <section className="relative violet-section-dark py-16 sm:py-20 md:py-24 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Ethical Website Cloning Card */}
            <div className="rounded-3xl border border-[#CA7AFF]/35 bg-gradient-to-br from-[#1C073B]/92 via-[#0F0322]/96 to-[#070112]/98 p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-11 w-11 rounded-2xl bg-[#CA7AFF]/20 border border-[#CA7AFF]/45 flex items-center justify-center text-[#FFE3FF]">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#CA7AFF] block">
                    Ethical Recreation &amp; Migration
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FFFCFF]">
                    Ethical Website Cloning
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Seen a competitor or international website whose layout, speed, or conversion flow
                you love? Or want to migrate your existing site to Next.js, WordPress, or Shopify?
                We rebuild proven structures <strong className="text-[#FFFCFF]">ethically</strong>:
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-white/80">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-emerald-300 shrink-0" />
                  <span>100% customized to your brand colors, logo, copy &amp; legal assets</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-emerald-300 shrink-0" />
                  <span>Clean hand-written code or modern CMS — zero bloated ripped templates</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-emerald-300 shrink-0" />
                  <span>Upgraded speed, mobile responsiveness &amp; lead-capture performance</span>
                </li>
              </ul>
            </div>

            {/* Strict Ethical Policy Card (No 18+ / Forbidden Sites) */}
            <div className="rounded-3xl border border-amber-400/35 bg-gradient-to-br from-[#231206]/85 via-[#13061C]/96 to-[#070112]/98 p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-11 w-11 rounded-2xl bg-amber-400/15 border border-amber-300/40 flex items-center justify-center text-amber-300">
                  <ShieldAlert size={22} />
                </div>
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-amber-300 block">
                    Our Values &amp; Boundaries
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FFFCFF]">
                    Strict Ethical Project Policy
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Cynlex Digital is committed to building clean, trustworthy digital products. We
                respectfully <strong className="text-[#FFFCFF]">do not accept or build</strong> any
                projects involving:
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-white/80">
                <li className="flex items-center gap-2.5">
                  <XCircle size={15} className="text-rose-400 shrink-0" />
                  <span>18+ / adult, explicit, or inappropriate content websites</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle size={15} className="text-rose-400 shrink-0" />
                  <span>Gambling, online betting, casino, or prohibited platforms</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <XCircle size={15} className="text-rose-400 shrink-0" />
                  <span>Phishing, copyright theft, scam, or unethical/forbidden projects</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 05. 4-STEP BUILD PROCESS ============ */}
      <section className="relative bg-[#04010A] py-16 sm:py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="max-w-2xl mb-12 md:mb-16">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3">
              How We Work
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl text-[#FFFCFF]">
              From idea to live{" "}
              <span className="violet-text-gradient">lead engine.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl violet-glass-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-display font-bold text-3xl text-[#CA7AFF]">
                      {step.step}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-semibold tracking-[0.12em] uppercase text-white/65">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#FFFCFF]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/70 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((proj) => (
              <Link
                key={proj.title}
                href={proj.href}
                className="group rounded-3xl violet-glass-card p-7 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-400/12 border border-emerald-400/35 text-xs font-semibold text-emerald-200 mb-5">
                    {proj.metric}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#CA7AFF]">
                    {proj.tag}
                  </p>
                  <p className="mt-4 text-sm text-white/70 leading-relaxed">
                    {proj.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] uppercase text-[#FFE3FF] group-hover:text-[#CA7AFF] transition-colors">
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
              <span className="violet-text-gradient">brings in leads?</span>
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
