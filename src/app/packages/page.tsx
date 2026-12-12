"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ArrowUpRight,
  Sparkles,
  Rocket,
  TrendingUp,
  Crown,
  Send,
  ShieldCheck,
  Loader2,
  UserCheck,
  ChevronDown,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";

interface PackagePlan {
  id: string;
  no: string;
  name: string;
  badge: string;
  price: string;
  billing: string;
  tagline: string;
  targetTitle: string;
  targetDesc: string;
  featured?: boolean;
  icon: "rocket" | "growth" | "crown";
  highlights: string[];
  ctaLabel: string;
}

const packages: PackagePlan[] = [
  {
    id: "launch-starter",
    no: "01",
    name: "Launch Starter",
    badge: "SEO + Web Development",
    price: "৳25,000",
    billing: "One-time setup · Includes 1st month foundational SEO",
    tagline: "Launch your business online with a conversion-ready website & SEO foundation.",
    targetTitle: "Built for businesses starting from scratch",
    targetDesc:
      "Ideal if you don't have a website yet and want to launch professionally without getting lost on Google.",
    icon: "rocket",
    highlights: [
      "Custom responsive, mobile-first business website (up to 6 pages)",
      "Modern high-speed architecture optimized for Bangladeshi mobile users",
      "WhatsApp, Messenger & lead capture form integration",
      "Foundational On-Page SEO setup (titles, meta tags, heading structure)",
      "Keyword research for your core local services & products",
      "Google Search Console, GA4 Analytics & Sitemap submission",
      "Google Business Profile setup & local search optimization",
      "30 days post-launch technical & SEO support",
    ],
    ctaLabel: "Select Launch Starter",
  },
  {
    id: "organic-growth",
    no: "02",
    name: "Organic Growth",
    badge: "Most Popular · Growth & Maintenance",
    price: "৳45,000",
    billing: "Per month · Full website care, SEO & organic social",
    tagline: "Revive an underperforming site and turn organic search & social into steady growth.",
    targetTitle: "Built for broken, outdated, or low-traffic websites",
    targetDesc:
      "Ideal if you already have a website that lacks maintenance, sees no improvement, and brings little to no traffic.",
    featured: true,
    icon: "growth",
    highlights: [
      "Complete website audit & full redesign / UI overhaul where needed",
      "Ongoing website maintenance, speed tuning, backups & security care",
      "Comprehensive Technical, On-Page & Local SEO execution",
      "Monthly SEO-optimized blog & landing page content creation",
      "Organic Social Media management (Facebook, Instagram & LinkedIn)",
      "Branded visual posts, copywriting & consistent posting calendar",
      "Conversion tracking, competitor monitoring & UX improvements",
      "Monthly transparent growth, traffic & keyword ranking report",
    ],
    ctaLabel: "Select Organic Growth",
  },
  {
    id: "full-scale-dominance",
    no: "03",
    name: "Full-Scale Dominance",
    badge: "All-in-One · Dedicated Manager",
    price: "৳85,000",
    billing: "Per month (excl. ad spend) · Complete 360° digital team",
    tagline: "Everything in Organic Growth plus paid media mastery and a dedicated project manager.",
    targetTitle: "Built for brands ready to dominate their market",
    targetDesc:
      "Complete expert-level digital marketing under one roof — organic + paid acquisition + dedicated daily support.",
    icon: "crown",
    highlights: [
      "Everything included in the Organic Growth package",
      "Full Meta Ads (Facebook & Instagram) strategy, creatives & scaling",
      "Google Ads mastery (Search, Display, YouTube & Performance Max)",
      "Multi-channel social media marketing across every active platform",
      "Scroll-stopping ad creatives, reels concepts & A/B split testing",
      "Advanced Meta Pixel, Conversion API (CAPI) & GA4 ROAS tracking",
      "Dedicated Project Manager connected with you at all times",
      "Weekly strategy calls & priority same-day campaign optimization",
    ],
    ctaLabel: "Select Full-Scale Dominance",
  },
];

const inquiryOptions = [
  ...packages.map((p) => ({
    id: p.id,
    label: `${p.name} (${p.price})`,
    short: p.name,
    price: p.price,
  })),
  {
    id: "custom-package",
    label: "Custom Package (Tailored Quote)",
    short: "Custom Plan",
    price: "Custom",
  },
];

export default function PackagesPage() {
  const [selectedPkg, setSelectedPkg] = useState<string>("organic-growth");
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    details: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [mathQ, setMathQ] = useState({ a: 0, b: 0, answer: "" });
  const [mathVerified, setMathVerified] = useState(false);

  const inquiryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    setMathQ({ a, b, answer: "" });
    setMathVerified(false);
  }, []);

  const handleSelectPackage = (pkgId: string) => {
    setSelectedPkg(pkgId);
    setShowInquiryForm(true);
    setStatus("idle");
    setErrorMsg("");
    setTimeout(() => {
      inquiryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const checkMath = (val: string) => {
    const num = parseInt(val, 10);
    setMathQ((prev) => ({ ...prev, answer: val }));
    setMathVerified(num === mathQ.a + mathQ.b);
  };

  const selectedOption =
    inquiryOptions.find((o) => o.id === selectedPkg) || inquiryOptions[1];

  const canSubmit =
    form.name.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.details.trim() &&
    mathVerified;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setStatus("submitting");
    setErrorMsg("");

    const compiledDetails = [
      `Selected Package: ${selectedOption.label}`,
      form.website.trim() ? `Current Website / Page: ${form.website.trim()}` : "Current Website: None / Not provided",
      "",
      `Client Query:`,
      form.details.trim(),
    ].join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: `Package Inquiry — ${selectedOption.label}`,
          details: compiledDetails,
          mathAnswer: mathQ.answer,
          mathExpected: mathQ.a + mathQ.b,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", website: "", details: "" });
        const a = Math.floor(Math.random() * 9) + 1;
        const b = Math.floor(Math.random() * 9) + 1;
        setMathQ({ a, b, answer: "" });
        setMathVerified(false);
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  const inputClass =
    "w-full bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/30 focus:border-[#DB84F9] focus:shadow-[0_0_18px_rgba(202,122,255,0.22)] focus:outline-none transition-all";
  const labelClass =
    "text-[10px] font-mono tracking-[0.14em] uppercase text-[#CA7AFF]/80 mb-1.5 block";

  const renderIcon = (icon: PackagePlan["icon"], featured?: boolean) => {
    const cls = featured
      ? "text-[#FFFCFF] drop-shadow-[0_0_12px_rgba(255,252,255,0.65)]"
      : "text-[#CA7AFF]";
    if (icon === "rocket") return <Rocket size={20} className={cls} />;
    if (icon === "growth") return <TrendingUp size={20} className={cls} />;
    return <Crown size={20} className={cls} />;
  };

  return (
    <PageShell>
      {/* ============ HERO ============ */}
      <section className="relative min-h-[54vh] flex items-end overflow-hidden bg-[#04010A] text-white pt-28 md:pt-32">
        <div className="absolute inset-0 bg-gradient-to-br from-[#04010A] via-[#170034]/90 to-[#7D53C3]/35" />
        <div
          className="pointer-events-none absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full opacity-45 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 45%, transparent 72%)",
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-[520px] h-[520px] rounded-full opacity-35 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #DB84F9 0%, #572F88 45%, transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] w-full px-5 sm:px-6 md:px-10 py-14 md:py-22">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-[#CA7AFF] mb-5 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#CA7AFF]" />
            Growth Packages
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.03em] leading-[0.94] text-[10vw] sm:text-[8vw] md:text-[6vw] lg:text-[4.8rem] break-words max-w-4xl"
          >
            Packages engineered for{" "}
            <span className="italic font-light violet-text-gradient">every stage of growth.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-white/70 leading-relaxed max-w-2xl"
          >
            Whether you are launching your very first website, fixing an underperforming online
            presence, or scaling nationwide with Meta &amp; Google Ads — pick the plan built for
            where your business is today.
          </motion.p>
        </div>
      </section>

      {/* ============ 3 PACKAGES PRICING GRID ============ */}
      <section className="relative violet-section-dark py-16 md:py-28 border-t border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-14">
            <span className="font-mono text-[11px] md:text-xs tracking-[0.25em] uppercase text-[#CA7AFF]/85">
              ✦ 03 Transparent Plans — Bangladesh Market Pricing
            </span>
            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase text-white/45">
              All plans are customizable to your business goals
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 md:gap-8 items-stretch">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex flex-col rounded-3xl p-7 sm:p-8 overflow-hidden transition-all duration-500 ${
                  pkg.featured
                    ? "border border-[#DB84F9]/65 bg-gradient-to-b from-[#2A0B57]/90 via-[#15042E]/95 to-[#080214]/98 shadow-[0_0_65px_rgba(168,85,247,0.32),inset_0_1px_1px_rgba(255,227,255,0.45)] lg:-translate-y-2"
                    : "violet-glass-card"
                }`}
              >
                {/* Specular top rim */}
                <div
                  className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                    pkg.featured ? "via-[#FFE3FF]/90" : "via-[#FFE3FF]/45"
                  } to-transparent`}
                />

                {/* Subtle top glow for featured plan */}
                {pkg.featured && (
                  <div
                    className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-72 rounded-full blur-[80px] opacity-45"
                    style={{
                      background:
                        "radial-gradient(circle, #DB84F9 0%, #8B3DFF 50%, transparent 75%)",
                    }}
                  />
                )}

                {/* Top row: icon tile + badge */}
                <div className="relative z-10 flex items-center justify-between gap-3 mb-6">
                  <div
                    className={`h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 ${
                      pkg.featured
                        ? "violet-luminous-tile"
                        : "bg-[#170034]/80 border border-[#CA7AFF]/30"
                    }`}
                  >
                    {renderIcon(pkg.icon, pkg.featured)}
                  </div>
                  <span
                    className={`font-mono text-[10px] tracking-[0.18em] uppercase px-3 py-1 rounded-full border ${
                      pkg.featured
                        ? "bg-[#CA7AFF]/20 border-[#FFE3FF]/40 text-[#FFE3FF]"
                        : "bg-[#170034]/70 border-[#CA7AFF]/25 text-[#CA7AFF]"
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                {/* Title & tagline */}
                <div className="relative z-10">
                  <span className="font-mono text-[11px] tracking-[0.22em] text-[#CA7AFF]/70">
                    PACKAGE {pkg.no}
                  </span>
                  <h2 className="mt-1 font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#FFFCFF]">
                    {pkg.name}
                  </h2>
                  <p className="mt-2.5 text-sm text-white/65 leading-relaxed">{pkg.tagline}</p>
                </div>

                {/* Price */}
                <div className="relative z-10 mt-6 pb-6 border-b border-[#CA7AFF]/20">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-bold text-4xl sm:text-5xl tracking-tight violet-text-gradient">
                      {pkg.price}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/45">
                      BDT
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-mono tracking-wide text-[#CA7AFF]/85">
                    {pkg.billing}
                  </p>
                </div>

                {/* Who this is for box */}
                <div className="relative z-10 mt-5 p-4 rounded-2xl bg-[#04010A]/55 border border-[#CA7AFF]/18">
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#DB84F9] mb-1">
                    Best For · {pkg.targetTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                    {pkg.targetDesc}
                  </p>
                </div>

                {/* Dedicated PM callout on Package 3 */}
                {pkg.id === "full-scale-dominance" && (
                  <div className="relative z-10 mt-4 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B3DFF]/25 to-[#CA7AFF]/15 border border-[#DB84F9]/35">
                    <UserCheck size={16} className="text-[#FFE3FF] shrink-0" />
                    <span className="text-xs font-medium text-[#FFE3FF]">
                      Includes a Dedicated Project Manager always connected with you
                    </span>
                  </div>
                )}

                {/* Feature checklist */}
                <ul className="relative z-10 mt-6 space-y-3 flex-1">
                  {pkg.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-white/80">
                      <span
                        className={`mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                          pkg.featured
                            ? "bg-[#CA7AFF]/25 text-[#FFE3FF] border border-[#DB84F9]/45"
                            : "bg-[#CA7AFF]/15 text-[#CA7AFF] border border-[#CA7AFF]/25"
                        }`}
                      >
                        <Check size={12} strokeWidth={2.5} />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Select button */}
                <div className="relative z-10 mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg.id)}
                    className={`w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase cursor-pointer transition-all duration-300 ${
                      pkg.featured
                        ? "violet-btn-primary"
                        : "border border-[#CA7AFF]/40 bg-[#170034]/60 text-white hover:bg-[#A855F7] hover:border-[#DB84F9] hover:shadow-[0_0_30px_rgba(168,85,247,0.42)]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DEDICATED PACKAGE QUOTE CTA & INTERACTIVE QUERY SECTION ============ */}
      <section
        id="package-inquiry"
        ref={inquiryRef}
        className="relative violet-section-deep py-20 md:py-32 border-t border-[#CA7AFF]/20 overflow-hidden scroll-mt-20"
      >
        {/* Radiant center violet spotlight */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[560px] w-[780px] rounded-full blur-[150px] opacity-30"
          style={{
            background: "radial-gradient(circle, #CA7AFF 0%, #572F88 48%, transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-6 md:px-10">
          {/* Separate luminous CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl p-7 sm:p-10 md:p-12 violet-luminous-tile text-center mb-10"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#FFE3FF]/90 mb-4">
              <Sparkles size={14} className="text-[#FFE3FF]" />
              Direct Package Inquiry
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.02] text-3xl sm:text-4xl md:text-5xl text-[#FFFCFF] max-w-2xl mx-auto">
              Ready to get a custom quote for your chosen package?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#FFE3FF]/80 max-w-xl mx-auto leading-relaxed">
              Select your preferred package below and send us a direct query. Our strategy team
              will review your business and contact you with a tailored proposal &amp; roadmap.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => setShowInquiryForm((v) => !v)}
                className="group inline-flex items-center gap-3 bg-[#04010A]/85 hover:bg-[#FFFCFF] text-[#FFFCFF] hover:text-[#04010A] border border-[#FFE3FF]/50 pl-6 pr-2.5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-[0_0_32px_rgba(4,1,10,0.45)]"
              >
                <span>
                  {showInquiryForm ? "Select Package & Send Query Below" : "Get Package Quote Now"}
                </span>
                <span className="h-9 w-9 rounded-full bg-[#CA7AFF] text-[#04010A] flex items-center justify-center transition-transform duration-300">
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${
                      showInquiryForm ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>
            </div>
          </motion.div>

          {/* Interactive Package Selector + Query Form */}
          <AnimatePresence initial={false}>
            {showInquiryForm && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl p-6 sm:p-8 md:p-10 violet-glass-card overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/60 to-transparent" />

                {status === "success" ? (
                  <div className="py-12 text-center">
                    <div className="h-16 w-16 mx-auto rounded-2xl violet-luminous-tile flex items-center justify-center mb-5">
                      <ShieldCheck size={30} className="text-[#FFFCFF]" />
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                      Package Query Received!
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-white/70 max-w-md mx-auto leading-relaxed">
                      Thank you for selecting{" "}
                      <span className="text-[#DB84F9] font-semibold">{selectedOption.label}</span>.
                      Our team will reach out to you shortly to discuss your goals and finalize
                      pricing.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-7 inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase violet-btn-primary cursor-pointer"
                    >
                      Send Another Query
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Step 1: Visual Package Selector Pills */}
                    <div>
                      <label className={labelClass}>
                        1. Choose Your Package *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-2">
                        {inquiryOptions.map((opt) => {
                          const active = selectedPkg === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setSelectedPkg(opt.id)}
                              className={`text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                                active
                                  ? "bg-gradient-to-br from-[#8B3DFF]/35 to-[#CA7AFF]/20 border-[#DB84F9] shadow-[0_0_26px_rgba(168,85,247,0.35)]"
                                  : "bg-[#06010F]/65 border-[#CA7AFF]/20 hover:border-[#CA7AFF]/50"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`font-display font-bold text-sm ${
                                    active ? "text-[#FFFCFF]" : "text-white/80"
                                  }`}
                                >
                                  {opt.short}
                                </span>
                                <span
                                  className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                                    active
                                      ? "bg-[#CA7AFF] border-[#FFE3FF] text-[#04010A]"
                                      : "border-[#CA7AFF]/35"
                                  }`}
                                >
                                  {active && <Check size={10} strokeWidth={3} />}
                                </span>
                              </div>
                              <p
                                className={`mt-1.5 font-mono text-xs ${
                                  active ? "text-[#FFE3FF]" : "text-[#CA7AFF]/70"
                                }`}
                              >
                                {opt.price}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Client Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className={labelClass}>2. Full Name *</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className={inputClass}
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Phone / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className={inputClass}
                          placeholder="+880 17XX-XXXXXX"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className={labelClass}>Email Address *</label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className={inputClass}
                          placeholder="you@yourbusiness.com"
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Current Website / Facebook Page{" "}
                          <span className="text-white/30 normal-case">(optional)</span>
                        </label>
                        <input
                          type="text"
                          value={form.website}
                          onChange={(e) => setForm({ ...form, website: e.target.value })}
                          className={inputClass}
                          placeholder="https://yourbusiness.com or FB page link"
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>
                        Tell Us About Your Business &amp; Goals *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={form.details}
                        onChange={(e) => setForm({ ...form, details: e.target.value })}
                        className={inputClass + " resize-none"}
                        placeholder={`Share your goals for ${selectedOption.short}, timeline, or any specific requirements...`}
                      />
                    </div>

                    {/* Math verification + Submit row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-2.5">
                          <span className="text-white text-xs font-mono">
                            {mathQ.a} + {mathQ.b} =
                          </span>
                          <input
                            type="number"
                            value={mathQ.answer}
                            onChange={(e) => checkMath(e.target.value)}
                            className="w-14 bg-transparent border-b border-[#CA7AFF]/35 text-white text-xs text-center focus:border-[#DB84F9] focus:outline-none"
                            placeholder="?"
                          />
                          {mathVerified && <ShieldCheck size={15} className="text-[#CA7AFF]" />}
                        </div>
                        <span className="text-[11px] font-mono tracking-[0.12em] uppercase text-white/40">
                          Quick verification
                        </span>
                      </div>

                      <button
                        type="submit"
                        disabled={!canSubmit || status === "submitting"}
                        className={`inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 ${
                          canSubmit && status !== "submitting"
                            ? "violet-btn-primary cursor-pointer"
                            : "bg-[#CA7AFF]/15 text-white/30 border border-[#CA7AFF]/15 cursor-not-allowed"
                        }`}
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 size={16} className="animate-spin" /> Sending Query...
                          </>
                        ) : (
                          <>
                            Request Quote for {selectedOption.short} <Send size={14} />
                          </>
                        )}
                      </button>
                    </div>

                    {status === "error" && (
                      <p className="text-xs text-rose-400">{errorMsg}</p>
                    )}
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </PageShell>
  );
}
