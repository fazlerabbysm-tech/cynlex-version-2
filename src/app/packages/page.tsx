"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Minus,
  ArrowUpRight,
  Sparkles,
  Rocket,
  TrendingUp,
  Crown,
  Send,
  ShieldCheck,
  Loader2,
  UserCheck,
  Star,
  X,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import TurnstileWidget from "@/components/site/turnstile-widget";

interface PackageFeature {
  title: string;
  detail: string;
  highlight?: boolean;
}

interface PackagePlan {
  id: string;
  no: string;
  eyebrow: string;
  name: string;
  price: string;
  cycle: string;
  audience: string;
  scopePills: string[];
  featured?: boolean;
  icon: "rocket" | "growth" | "crown";
  features: PackageFeature[];
  ctaLabel: string;
}

const packages: PackagePlan[] = [
  {
    id: "launch-starter",
    no: "01",
    eyebrow: "For New Businesses",
    name: "Launch Starter",
    price: "৳25,000",
    cycle: "One-time setup · + 1st Month SEO Support",
    audience: "No website yet? Launch online fast with a conversion-ready website & SEO foundation.",
    scopePills: ["Website Build", "Foundational SEO", "Launch Care"],
    icon: "rocket",
    features: [
      {
        title: "Custom Mobile-First Website",
        detail: "Fast, modern up to 6 pages engineered for BD mobile users",
      },
      {
        title: "Lead & WhatsApp Integration",
        detail: "Direct inquiry forms, WhatsApp & Messenger instant chat",
      },
      {
        title: "Foundational On-Page SEO",
        detail: "Core keywords, clean meta tags & search-ready structure",
      },
      {
        title: "Google Search & Analytics Setup",
        detail: "Search Console, GA4 tracking & sitemap indexing",
      },
      {
        title: "Google Business Profile",
        detail: "Local Dhaka / BD search visibility setup from day one",
      },
      {
        title: "30 Days Post-Launch Support",
        detail: "Initial SEO monitoring & technical guidance after launch",
      },
    ],
    ctaLabel: "Choose Launch Starter",
  },
  {
    id: "organic-growth",
    no: "02",
    eyebrow: "Most Popular",
    name: "Organic Growth",
    price: "৳45,000",
    cycle: "Per month · Website + SEO + Organic Social",
    audience: "Have a broken or low-traffic website? We fix, maintain & grow your business organically.",
    scopePills: ["Redesign & Care", "Full SEO", "Social Media"],
    featured: true,
    icon: "growth",
    features: [
      {
        title: "Website Redesign & Overhaul",
        detail: "Fix broken layouts, speed issues & conversion leaks",
        highlight: true,
      },
      {
        title: "Ongoing Website Maintenance",
        detail: "Updates, backups, security & speed care every month",
      },
      {
        title: "Full Technical & Local SEO",
        detail: "Rank higher on Google & capture compounding organic traffic",
        highlight: true,
      },
      {
        title: "Monthly SEO Content Engine",
        detail: "Search-optimized landing pages & high-intent articles",
      },
      {
        title: "Organic Social Media Care",
        detail: "Branded visuals, copywriting & consistent posting schedule",
      },
      {
        title: "Monthly Growth Reporting",
        detail: "Clear traffic, ranking & lead performance breakdowns",
      },
    ],
    ctaLabel: "Choose Organic Growth",
  },
  {
    id: "full-scale-dominance",
    no: "03",
    eyebrow: "Complete 360° Suite",
    name: "Full-Scale Dominance",
    price: "৳85,000",
    cycle: "Per month (excl. ad spend) · Full Expert Team",
    audience: "Want everything handled at expert level — organic, paid ads & dedicated daily support.",
    scopePills: ["Everything in Growth", "Meta & Google Ads", "Dedicated Manager"],
    icon: "crown",
    features: [
      {
        title: "Dedicated Project Manager",
        detail: "Direct 1-on-1 point of contact connected with you always",
        highlight: true,
      },
      {
        title: "Everything in Organic Growth",
        detail: "Full web care, redesign, SEO & organic social included",
      },
      {
        title: "Meta Ads (Facebook & IG)",
        detail: "Full campaign strategy, scroll-stopping creatives & scaling",
        highlight: true,
      },
      {
        title: "Google Ads Mastery",
        detail: "Search, Display, YouTube & Performance Max campaigns",
        highlight: true,
      },
      {
        title: "Multi-Platform Paid Social",
        detail: "Expand across every digital channel your buyers use",
      },
      {
        title: "Pixel, CAPI & Weekly Strategy",
        detail: "Conversion API tracking, ROAS tuning & weekly review calls",
      },
    ],
    ctaLabel: "Choose Full-Scale Dominance",
  },
];

const comparisonRows = [
  { label: "New Website Build / Redesign", p1: "New Build", p2: "Revamp Included", p3: "Full Revamp + CRO" },
  { label: "Ongoing Website Maintenance", p1: "30 Days", p2: true, p3: true },
  { label: "SEO & Google Visibility", p1: "Foundational", p2: "Full Growth SEO", p3: "Advanced SEO + GEO" },
  { label: "Organic Social Media Management", p1: false, p2: true, p3: true },
  { label: "Meta Ads (Facebook & Instagram)", p1: false, p2: false, p3: true },
  { label: "Google Ads (Search, YouTube, PMax)", p1: false, p2: false, p3: true },
  { label: "Dedicated Project Manager", p1: false, p2: false, p3: true },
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
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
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
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);

  const inquiryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMathQ({ a, b, answer: "" });
    setMathVerified(false);

    const planParam = new URLSearchParams(window.location.search).get("plan");
    if (planParam && inquiryOptions.some((o) => o.id === planParam)) {
      setSelectedPkg(planParam);
    }
  }, []);

  const handleSelectPackage = (pkgId: string) => {
    setSelectedPkg(pkgId);
    setShowInquiryForm(true);
    setStatus("idle");
    setErrorMsg("");
    setTurnstileToken(null);
    setTurnstileReset((n) => n + 1);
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
    mathVerified &&
    Boolean(turnstileToken);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setStatus("submitting");
    setErrorMsg("");

    const compiledDetails = [
      `Selected Package: ${selectedOption.label}`,
      form.website.trim()
        ? `Current Website / Page: ${form.website.trim()}`
        : "Current Website: None / Not provided",
      "",
      `Client Query:`,
      form.details.trim(),
    ].join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "packages",
          source: "packages-page",
          name: form.name,
          email: form.email,
          phone: form.phone,
          website: form.website,
          service: `Package Inquiry — ${selectedOption.label}`,
          details: compiledDetails,
          mathAnswer: mathQ.answer,
          mathExpected: mathQ.a + mathQ.b,
          turnstileToken,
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
        setTurnstileToken(null);
        setTurnstileReset((n) => n + 1);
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
    "w-full bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-3.5 text-white text-base placeholder:text-white/35 focus:border-[#DB84F9] focus:shadow-[0_0_18px_rgba(202,122,255,0.22)] focus:outline-none transition-all";
  const labelClass =
    "text-xs font-mono tracking-[0.14em] uppercase text-[#CA7AFF]/90 mb-2 block";

  const renderIcon = (icon: PackagePlan["icon"], featured?: boolean) => {
    const cls = featured
      ? "text-[#FFFCFF] drop-shadow-[0_0_12px_rgba(255,252,255,0.65)]"
      : "text-[#CA7AFF]";
    if (icon === "rocket") return <Rocket size={22} className={cls} />;
    if (icon === "growth") return <TrendingUp size={22} className={cls} />;
    return <Crown size={22} className={cls} />;
  };

  const renderCompareCell = (val: boolean | string, isFeaturedCol = false) => {
    if (val === true) {
      return (
        <span className="inline-flex h-7 w-7 rounded-full bg-emerald-400/20 border border-emerald-400/55 text-emerald-300 items-center justify-center shadow-[0_0_14px_rgba(52,211,153,0.35)]">
          <Check size={15} strokeWidth={2.8} />
        </span>
      );
    }
    if (val === false) {
      return (
        <span className="inline-flex h-7 w-7 rounded-full bg-white/5 text-white/25 items-center justify-center">
          <Minus size={14} />
        </span>
      );
    }
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1 rounded-full ${
          isFeaturedCol
            ? "bg-emerald-400/15 border border-emerald-400/40 text-emerald-200"
            : "bg-[#170034]/80 border border-[#CA7AFF]/25 text-white/85"
        }`}
      >
        <Check size={13} strokeWidth={2.8} className="text-emerald-300 shrink-0" />
        {val}
      </span>
    );
  };

  return (
    <PageShell>
      {/* ============ HERO ============ */}
      <section className="relative min-h-[50vh] flex items-end overflow-hidden bg-[#04010A] text-white pt-28 md:pt-32 pb-14 md:pb-20">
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

        <div className="relative z-10 mx-auto max-w-[1480px] w-full px-5 sm:px-6 md:px-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#CA7AFF] mb-5 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#CA7AFF]" />
            Growth Packages · Bangladesh Market
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.035em] leading-[0.95] text-[9.5vw] sm:text-[7vw] lg:text-[4.6rem] break-words max-w-4xl"
          >
            Simple, clear packages for{" "}
            <span className="violet-text-gradient">every stage of growth.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-white/75 leading-relaxed max-w-2xl"
          >
            Start fresh with a new website, revive an underperforming site organically, or scale
            with our complete paid + organic team and a dedicated project manager.
          </motion.p>
        </div>
      </section>

      {/* ============ 3 PACKAGES — CLEAN, SPACIOUS, EYE-CATCHING ============ */}
      <section className="relative violet-section-dark py-16 md:py-28 border-t border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex flex-col rounded-3xl p-7 sm:p-9 transition-all duration-500 ${
                  pkg.featured
                    ? "border-2 border-[#DB84F9]/80 bg-gradient-to-b from-[#2A0B57]/95 via-[#14042C]/96 to-[#070112]/98 shadow-[0_0_75px_rgba(168,85,247,0.36),inset_0_1px_1px_rgba(255,227,255,0.5)] lg:-translate-y-3"
                    : "violet-glass-card"
                }`}
              >
                {/* Floating Top Ribbon for Featured Plan */}
                {pkg.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#8B3DFF] via-[#CA7AFF] to-[#DB84F9] text-[#04010A] font-mono text-xs font-bold tracking-[0.16em] uppercase shadow-[0_0_25px_rgba(202,122,255,0.75)] whitespace-nowrap">
                    <Star size={12} fill="currentColor" />
                    Most Popular Choice
                  </div>
                )}

                {/* Subtle top glow */}
                {pkg.featured && (
                  <div
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-48 w-72 rounded-full blur-[90px] opacity-40"
                    style={{
                      background:
                        "radial-gradient(circle, #DB84F9 0%, #8B3DFF 50%, transparent 75%)",
                    }}
                  />
                )}

                {/* ZONE 1: Icon + Plan Label + Title + Audience */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        pkg.featured
                          ? "violet-luminous-tile"
                          : "bg-[#170034]/85 border border-[#CA7AFF]/35"
                      }`}
                    >
                      {renderIcon(pkg.icon, pkg.featured)}
                    </div>
                    <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#CA7AFF]">
                      Plan {pkg.no} · {pkg.eyebrow}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-3xl sm:text-[34px] tracking-tight text-[#FFFCFF] leading-tight">
                    {pkg.name}
                  </h2>
                  <p className="mt-3 text-base text-white/75 leading-relaxed">
                    {pkg.audience}
                  </p>
                </div>

                {/* ZONE 2: Bold Price + Quick Scope Pills */}
                <div className="relative z-10 mt-7 pb-7 border-b border-[#CA7AFF]/20">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display font-bold text-5xl sm:text-[54px] tracking-tight text-[#FFFCFF] leading-none">
                      {pkg.price}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#CA7AFF]">
                      BDT
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm text-white/60">{pkg.cycle}</p>

                  {/* 3 crisp scannable scope pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {pkg.scopePills.map((pill) => (
                      <span
                        key={pill}
                        className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                          pkg.featured
                            ? "bg-[#CA7AFF]/22 border-[#FFE3FF]/40 text-[#FFFCFF]"
                            : "bg-[#170034]/85 border-[#CA7AFF]/30 text-[#FFE3FF]/90"
                        }`}
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Dedicated PM Highlight for Plan 3 */}
                {pkg.id === "full-scale-dominance" && (
                  <div className="relative z-10 mt-6 flex items-center gap-3 px-4 py-3 rounded-2xl bg-emerald-400/12 border border-emerald-400/40 shadow-[0_0_24px_rgba(52,211,153,0.16)]">
                    <UserCheck size={20} className="text-emerald-300 shrink-0" />
                    <span className="text-sm font-semibold text-emerald-100">
                      Dedicated Project Manager Always Connected
                    </span>
                  </div>
                )}

                {/* ZONE 3: Clean Scannable Checklist with High-Contrast Emerald Glow Checkmarks */}
                <div className="relative z-10 mt-7 flex-1">
                  <p className="font-mono text-xs tracking-[0.18em] uppercase text-white/45 mb-5">
                    What&apos;s Included
                  </p>
                  <ul className="space-y-4">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-3.5">
                        <span
                          className={`mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${
                            feat.highlight
                              ? "bg-emerald-400/25 border border-emerald-300/75 text-emerald-200 shadow-[0_0_16px_rgba(52,211,153,0.5)]"
                              : "bg-emerald-400/15 border border-emerald-400/45 text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.28)]"
                          }`}
                        >
                          <Check size={14} strokeWidth={3} />
                        </span>
                        <div className="leading-snug">
                          <span
                            className={`block text-base font-semibold ${
                              feat.highlight ? "text-emerald-200" : "text-[#FFFCFF]"
                            }`}
                          >
                            {feat.title}
                          </span>
                          <span className="block text-sm text-white/62 mt-0.5">
                            {feat.detail}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ZONE 4: Prominent CTA Button */}
                <div className="relative z-10 mt-9 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg.id)}
                    className={`w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full text-sm sm:text-base font-semibold tracking-wider uppercase cursor-pointer transition-all duration-300 ${
                      pkg.featured
                        ? "violet-btn-primary"
                        : "border border-[#CA7AFF]/45 bg-[#170034]/75 text-white hover:bg-[#A855F7] hover:border-[#DB84F9] hover:shadow-[0_0_32px_rgba(168,85,247,0.45)]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ============ AT-A-GLANCE COMPARISON MATRIX ============ */}
          <div id="comparison" className="mt-16 md:mt-24 scroll-mt-24">
            <div className="text-center mb-10">
              <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#CA7AFF]">
                Quick Comparison
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-[#FFFCFF]">
                Compare all 3 plans{" "}
                <span className="violet-text-gradient">at a glance</span>
              </h2>
            </div>

            <div className="rounded-3xl overflow-hidden violet-glass-card">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#CA7AFF]/25 bg-[#170034]/60">
                      <th className="py-5 px-6 font-mono text-xs tracking-[0.18em] uppercase text-white/60">
                        Capability
                      </th>
                      <th className="py-5 px-4 text-center font-display font-bold text-base text-white">
                        Launch Starter
                        <span className="block font-mono text-xs font-normal text-[#CA7AFF] mt-0.5">
                          ৳25,000
                        </span>
                      </th>
                      <th className="py-5 px-4 text-center font-display font-bold text-base text-[#FFE3FF] bg-[#CA7AFF]/10">
                        Organic Growth ★
                        <span className="block font-mono text-xs font-normal text-emerald-300 mt-0.5">
                          ৳45,000 / mo
                        </span>
                      </th>
                      <th className="py-5 px-4 text-center font-display font-bold text-base text-white">
                        Full-Scale Dominance
                        <span className="block font-mono text-xs font-normal text-[#CA7AFF] mt-0.5">
                          ৳85,000 / mo
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row) => (
                      <tr
                        key={row.label}
                        className="border-b border-[#CA7AFF]/12 last:border-b-0 hover:bg-[#CA7AFF]/5 transition-colors"
                      >
                        <td className="py-4 px-6 text-base font-medium text-white/90">
                          {row.label}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {renderCompareCell(row.p1)}
                        </td>
                        <td className="py-4 px-4 text-center bg-[#CA7AFF]/5">
                          {renderCompareCell(row.p2, true)}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {renderCompareCell(row.p3)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ DEDICATED PACKAGE QUOTE CTA & INTERACTIVE QUERY SECTION ============ */}
      <section
        id="package-inquiry"
        ref={inquiryRef}
        className="relative violet-section-deep py-20 md:py-32 border-t border-[#CA7AFF]/20 overflow-hidden scroll-mt-20"
      >
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[560px] w-[780px] rounded-full blur-[150px] opacity-30"
          style={{
            background: "radial-gradient(circle, #CA7AFF 0%, #572F88 48%, transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-6 md:px-10">
          {/* Luminous CTA Banner with embedded Package Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl p-6 sm:p-10 md:p-12 violet-luminous-tile text-center"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] uppercase text-[#FFE3FF]/90 mb-4">
              <Sparkles size={14} className="text-[#FFE3FF]" />
              Direct Package Inquiry
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.04] text-3xl sm:text-4xl md:text-5xl text-[#FFFCFF] max-w-2xl mx-auto">
              Want a custom quote for your package?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#FFE3FF]/85 max-w-xl mx-auto leading-relaxed">
              Select your preferred package below and send us a direct query. We&apos;ll review your
              business and reach out with a tailored proposal.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setErrorMsg("");
                  setShowInquiryForm(true);
                }}
                className="group inline-flex items-center gap-3 bg-[#04010A]/85 hover:bg-[#FFFCFF] text-[#FFFCFF] hover:text-[#04010A] border border-[#FFE3FF]/50 pl-6 pr-2.5 py-2.5 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-[0_0_32px_rgba(4,1,10,0.45)]"
              >
                <span>Get Package Quote Now</span>
                <span className="h-9 w-9 rounded-full bg-[#CA7AFF] text-[#04010A] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Popup Modal for Package Selector + Query Form (portaled to body above navbar) */}
        {typeof document !== "undefined" &&
          createPortal(
            <AnimatePresence>
              {showInquiryForm && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  data-lenis-prevent
                  className="fixed inset-0 z-[220] flex items-center justify-center p-3 sm:p-6 bg-[#04010A]/82 md:backdrop-blur-md"
                  onClick={() => setShowInquiryForm(false)}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 14 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    onClick={(e) => e.stopPropagation()}
                    data-lenis-prevent
                    className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto text-left rounded-3xl p-5 sm:p-8 bg-[#090216] border border-[#CA7AFF]/40 shadow-[0_24px_80px_rgba(4,1,10,0.9),0_0_60px_rgba(168,85,247,0.28)]"
                  >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/60 to-transparent" />

                <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#CA7AFF]/20">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#CA7AFF]">
                      Direct Package Inquiry
                    </span>
                    <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl text-[#FFFCFF]">
                      Request Custom Package Quote
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowInquiryForm(false)}
                    aria-label="Close popup"
                    className="h-9 w-9 rounded-full bg-white/5 hover:bg-[#CA7AFF]/20 text-white/70 hover:text-[#FFE3FF] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <X size={18} />
                  </button>
                </div>

                {status === "success" ? (
                  <div className="py-12 text-center">
                    <div className="h-16 w-16 mx-auto rounded-2xl violet-luminous-tile flex items-center justify-center mb-5">
                      <ShieldCheck size={30} className="text-[#FFFCFF]" />
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                      Package Query Received!
                    </h3>
                    <p className="mt-3 text-base text-white/75 max-w-md mx-auto leading-relaxed">
                      Thank you for selecting{" "}
                      <span className="text-[#DB84F9] font-semibold">{selectedOption.label}</span>.
                      Our team will reach out within 24 hours to discuss your goals and finalize
                      pricing. A confirmation email has been sent to your inbox.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold tracking-wider uppercase violet-btn-primary cursor-pointer"
                    >
                      Send Another Query
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Step 1: Visual Package Selector Pills */}
                    <div>
                      <label className={labelClass}>1. Choose Your Package *</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-2">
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
                                  className={`font-display font-bold text-base ${
                                    active ? "text-[#FFFCFF]" : "text-white/85"
                                  }`}
                                >
                                  {opt.short}
                                </span>
                                <span
                                  className={`h-5 w-5 rounded-full border flex items-center justify-center ${
                                    active
                                      ? "bg-emerald-400 border-emerald-200 text-[#04010A]"
                                      : "border-[#CA7AFF]/35"
                                  }`}
                                >
                                  {active && <Check size={12} strokeWidth={3} />}
                                </span>
                              </div>
                              <p
                                className={`mt-1.5 font-mono text-sm ${
                                  active ? "text-emerald-300" : "text-[#CA7AFF]/80"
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
                          <span className="text-white/35 normal-case">(optional)</span>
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

                    {/* Cloudflare Turnstile */}
                    <div>
                      <TurnstileWidget onVerify={setTurnstileToken} resetSignal={turnstileReset} />
                    </div>

                    {/* Math verification + Submit row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-3">
                          <span className="text-white text-sm font-mono">
                            {mathQ.a} + {mathQ.b} =
                          </span>
                          <input
                            type="number"
                            value={mathQ.answer}
                            onChange={(e) => checkMath(e.target.value)}
                            className="w-14 bg-transparent border-b border-[#CA7AFF]/35 text-white text-sm text-center focus:border-[#DB84F9] focus:outline-none"
                            placeholder="?"
                          />
                          {mathVerified && <ShieldCheck size={16} className="text-emerald-300" />}
                        </div>
                        <span className="text-xs font-mono tracking-[0.12em] uppercase text-white/50">
                          Quick verification
                        </span>
                      </div>

                      <button
                        type="submit"
                        disabled={!canSubmit || status === "submitting"}
                        className={`inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-sm tracking-wider uppercase transition-all duration-300 ${
                          canSubmit && status !== "submitting"
                            ? "violet-btn-primary cursor-pointer"
                            : "bg-[#CA7AFF]/15 text-white/35 border border-[#CA7AFF]/15 cursor-not-allowed"
                        }`}
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 size={16} className="animate-spin" /> Sending Query...
                          </>
                        ) : (
                          <>
                            Request Quote for {selectedOption.short} <Send size={15} />
                          </>
                        )}
                      </button>
                    </div>

                    {status === "error" && (
                      <p className="text-sm text-rose-400">{errorMsg}</p>
                    )}
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
            document.body
          )}
      </section>
    </PageShell>
  );
}
