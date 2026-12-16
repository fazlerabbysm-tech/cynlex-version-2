"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Rocket,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

interface HomePlan {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  price: string;
  unit: string;
  featured?: boolean;
  ribbon?: string;
  icon: "rocket" | "growth" | "scale";
  features: string[];
  ctaLabel: string;
}

const plans: HomePlan[] = [
  {
    id: "launch-starter",
    name: "Launch Starter",
    badge: "For New Businesses",
    subtitle: "One-time · Custom Website Build + 1st Month SEO Support",
    price: "৳25,000",
    unit: "/ ONE-TIME",
    icon: "rocket",
    features: [
      "Custom Mobile-First Website (Up to 6 Pages)",
      "Lead Forms, WhatsApp & Messenger Chat",
      "Foundational SEO & Google Business Profile",
      "30 Days Post-Launch Support & GA4 Setup",
    ],
    ctaLabel: "Choose Launch Starter",
  },
  {
    id: "organic-growth",
    name: "Organic Growth",
    badge: "Already Have a Website",
    subtitle: "Monthly · Website Revamp + Full SEO + Organic Social Care",
    price: "৳45,000",
    unit: "/ MONTH",
    featured: true,
    ribbon: "Most Popular",
    icon: "growth",
    features: [
      "Website Redesign & Ongoing Maintenance",
      "Full Technical & Local Dhaka / BD SEO",
      "Monthly SEO Content & Organic Social Care",
      "Monthly Traffic, Ranking & Lead Reporting",
    ],
    ctaLabel: "Choose Organic Growth",
  },
  {
    id: "full-scale-dominance",
    name: "Full-Scale Dominance",
    badge: "Scale Leads Faster",
    subtitle: "Monthly Full-Scale Management (excl. ad spend)",
    price: "৳85,000",
    unit: "/ MONTH",
    icon: "scale",
    features: [
      "Everything in Organic Growth Included",
      "Meta Ads (Facebook & Instagram) Mastery",
      "Google Ads (Search, YouTube & PMax)",
      "Dedicated Project Manager & Weekly Calls",
    ],
    ctaLabel: "Choose Full-Scale Dominance",
  },
];

function PlanIcon({ icon, featured }: { icon: HomePlan["icon"]; featured?: boolean }) {
  const cls = featured ? "text-[#FFE3FF]" : "text-white/85";
  if (icon === "rocket") return <Rocket size={20} strokeWidth={1.9} className={cls} />;
  if (icon === "growth") return <TrendingUp size={20} strokeWidth={2} className={cls} />;
  return <Zap size={20} strokeWidth={1.9} className={cls} />;
}

export default function PackagesSection() {
  return (
    <section
      id="packages"
      className="hidden md:block relative violet-section-dark text-white py-16 sm:py-20 md:py-28 border-t border-[#CA7AFF]/20 overflow-hidden"
    >
      {/* Subtle ambient violet bloom behind center featured card */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[760px] rounded-full blur-[150px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, #A855F7 0%, #572F88 45%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
        {/* Header Row: Bold Title Left + Full Comparison Table Link Right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16">
          <div>
            <span className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#CA7AFF] block mb-3 font-medium">
              Growth Packages
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold tracking-[-0.03em] leading-[1.0] text-3xl sm:text-5xl md:text-[52px] text-[#FFFCFF]"
            >
              Simple Growth{" "}
              <span className="violet-text-gradient">Plans</span>
            </motion.h2>
          </div>

          <Link
            href="/packages#comparison"
            className="group inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#CA7AFF] hover:text-[#FFE3FF] transition-colors shrink-0"
          >
            <span>Full Comparison Table</span>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* 3-Column Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-7 items-stretch pt-3">
          {plans.map((plan, idx) => (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col rounded-[28px] p-7 sm:p-8 transition-all duration-400 ${
                plan.featured
                  ? "border-[1.5px] border-[#CA7AFF]/85 bg-gradient-to-b from-[#310C63]/92 via-[#16042E]/96 to-[#070112]/98 shadow-[0_0_75px_rgba(168,85,247,0.34),inset_0_1px_0_rgba(255,227,255,0.4)] lg:-translate-y-3"
                  : "border border-[#CA7AFF]/20 bg-gradient-to-b from-[#110421]/88 via-[#0A0216]/94 to-[#05010D]/98 hover:border-[#CA7AFF]/45 shadow-[0_16px_48px_rgba(4,1,10,0.65)]"
              }`}
            >
              {/* Floating Top Ribbon on Featured Card */}
              {plan.featured && plan.ribbon && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#8B3DFF] via-[#A855F7] to-[#CA7AFF] text-[#FFFCFF] text-[11px] font-bold tracking-[0.16em] uppercase shadow-[0_0_28px_rgba(168,85,247,0.7)] whitespace-nowrap">
                  <Sparkles size={12} />
                  <span>{plan.ribbon}</span>
                </div>
              )}

              {/* Subtle top ambient glow inside featured card */}
              {plan.featured && (
                <div
                  className="pointer-events-none absolute top-0 inset-x-0 h-44 rounded-t-[28px] opacity-40"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 70% at 50% 0%, rgba(202, 122, 255, 0.55) 0%, transparent 75%)",
                  }}
                  aria-hidden="true"
                />
              )}

              {/* Top Row: Icon Tile + Audience Pill */}
              <div className="relative z-10 flex items-center justify-between gap-3 mb-7">
                <div
                  className={`h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    plan.featured
                      ? "bg-[#CA7AFF]/22 border border-[#FFE3FF]/35 shadow-[0_0_24px_rgba(168,85,247,0.4)]"
                      : "bg-white/[0.04] border border-white/12"
                  }`}
                >
                  <PlanIcon icon={plan.icon} featured={plan.featured} />
                </div>

                <span
                  className={`px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase border whitespace-nowrap ${
                    plan.featured
                      ? "bg-[#CA7AFF]/18 border-[#FFE3FF]/30 text-[#FFE3FF]"
                      : "bg-white/[0.04] border-white/12 text-white/65"
                  }`}
                >
                  {plan.badge}
                </span>
              </div>

              {/* Plan Title & Subtitle */}
              <div className="relative z-10">
                <h3 className="font-display font-bold text-2xl sm:text-[28px] tracking-[-0.02em] text-[#FFFCFF] leading-tight">
                  {plan.name}
                </h3>
                <p className="mt-2.5 text-sm text-white/65 leading-relaxed min-h-[44px]">
                  {plan.subtitle}
                </p>
              </div>

              {/* Bold Price Display */}
              <div className="relative z-10 mt-6 pb-6 border-b border-white/12 flex items-baseline gap-2.5">
                <span className="font-display font-bold text-4xl sm:text-[46px] tracking-[-0.03em] text-[#FFFCFF] leading-none">
                  {plan.price}
                </span>
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#CA7AFF]">
                  {plan.unit}
                </span>
              </div>

              {/* Clean 4-Item Feature Checklist */}
              <ul className="relative z-10 mt-6 space-y-3.5 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3">
                    <span
                      className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                        plan.featured
                          ? "bg-emerald-500/20 border border-emerald-400/75 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.35)]"
                          : "bg-[#CA7AFF]/12 border border-[#CA7AFF]/45 text-[#CA7AFF]"
                      }`}
                    >
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span className="text-sm sm:text-[15px] text-white/85 leading-snug">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Bottom Full-Width Pill CTA Button */}
              <div className="relative z-10 mt-8 pt-1">
                <Link
                  href={`/packages?plan=${plan.id}#package-inquiry`}
                  className={`w-full py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2 text-sm font-bold tracking-wide transition-all duration-300 ${
                    plan.featured
                      ? "bg-[#FFFCFF] text-[#090214] hover:bg-[#F3E8FF] shadow-[0_12px_32px_rgba(255,252,255,0.2)]"
                      : "violet-btn-primary"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
