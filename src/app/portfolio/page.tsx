"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Sparkles,
  Lock,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import {
  portfolioDetails,
  getProjectCaseStudyUrl,
  type PortfolioDetail,
} from "@/data/portfolio";

const filterCategories = [
  { id: "all", label: "All Work" },
  { id: "web", label: "Web Development" },
  { id: "seo", label: "SEO & Organic" },
  { id: "meta", label: "Meta Ads" },
  { id: "creative", label: "Graphics & Video" },
];

function matchesCategory(services: string[], catId: string) {
  if (catId === "all") return true;
  const joined = services.join(" ").toLowerCase();
  if (catId === "web")
    return joined.includes("web") || joined.includes("wordpress") || joined.includes("e-commerce");
  if (catId === "seo") return joined.includes("seo") || joined.includes("content");
  if (catId === "meta")
    return joined.includes("meta") || joined.includes("facebook") || joined.includes("marketing");
  if (catId === "creative")
    return (
      joined.includes("graphics") ||
      joined.includes("video") ||
      joined.includes("creative") ||
      joined.includes("social")
    );
  return true;
}

const agencyImpact = [
  { value: "12+", label: "Featured Deliveries" },
  { value: "10+", label: "Active Client Brands" },
  { value: "32K+", label: "Organic Customers Driven" },
  { value: "40%+", label: "Sales Lift Delivered" },
];

function ClientLogoStage({
  project,
  featured = false,
}: {
  project: PortfolioDetail;
  featured?: boolean;
}) {
  return (
    <div className="relative h-full w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A0218] via-[#1A0738] to-[#060110] p-8">
      {/* Harmonious obsidian-violet ambient radial glow */}
      <div
        className="pointer-events-none absolute h-64 w-64 rounded-full blur-[80px] opacity-55 group-hover:opacity-80 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle, rgba(202, 122, 255, 0.5) 0%, rgba(125, 83, 195, 0.3) 48%, transparent 74%)",
        }}
      />
      {/* Subtle geometric rings */}
      <div className="pointer-events-none absolute h-56 w-56 rounded-full border border-[#CA7AFF]/15" />
      <div className="pointer-events-none absolute h-80 w-80 rounded-full border border-dashed border-[#CA7AFF]/12" />

      {/* Brand-harmonized Logo Holder */}
      {project.logoStyle === "light-circle" ? (
        <div
          className={`relative z-10 ${
            featured ? "h-48 w-48 sm:h-56 sm:w-56" : "h-36 w-36 sm:h-40 sm:w-40"
          } rounded-full bg-[#FFFCFF] p-1.5 flex items-center justify-center overflow-hidden border border-[#FFE3FF]/85 shadow-[0_14px_38px_rgba(4,1,10,0.65),0_0_32px_rgba(202,122,255,0.32)] transition-transform duration-500 group-hover:scale-105`}
        >
          <img
            src={project.logo}
            alt={`${project.client} logo`}
            loading="lazy"
            className="h-full w-full object-contain rounded-full"
          />
        </div>
      ) : project.logoStyle === "light-plaque" ? (
        <div
          className={`relative z-10 ${
            featured
              ? "px-9 py-6 max-w-[78%] h-36 sm:h-40"
              : "px-6 py-4 max-w-[82%] h-28 sm:h-30"
          } rounded-2xl bg-[#FFFCFF] flex items-center justify-center overflow-hidden border border-[#FFE3FF]/85 shadow-[0_14px_38px_rgba(4,1,10,0.65),0_0_32px_rgba(202,122,255,0.3)] transition-transform duration-500 group-hover:scale-105`}
        >
          <img
            src={project.logo}
            alt={`${project.client} logo`}
            loading="lazy"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      ) : (
        <div
          className={`relative z-10 ${
            featured
              ? "px-9 py-7 max-w-[80%] h-44 sm:h-52"
              : "px-6 py-5 max-w-[84%] h-34 sm:h-38"
          } rounded-2xl bg-[#05010B]/92 flex items-center justify-center overflow-hidden border border-[#CA7AFF]/35 shadow-[0_14px_42px_rgba(4,1,10,0.8),0_0_32px_rgba(168,85,247,0.32)] transition-transform duration-500 group-hover:scale-105`}
        >
          <img
            src={project.logo}
            alt={`${project.client} logo`}
            loading="lazy"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}

export default function PortfolioIndexPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = useMemo(
    () => portfolioDetails.filter((p) => matchesCategory(p.services, activeCategory)),
    [activeCategory]
  );

  const featuredProject = activeCategory === "all" ? filtered[0] : null;
  const featuredCaseStudyUrl = featuredProject
    ? getProjectCaseStudyUrl(featuredProject)
    : null;
  const gridProjects = activeCategory === "all" ? filtered.slice(1) : filtered;

  return (
    <PageShell>
      {/* ============ HERO ============ */}
      <section className="relative min-h-[54vh] flex items-end overflow-hidden bg-[#04010A] text-white pt-28 md:pt-32 pb-14 md:pb-20">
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

        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-[#CA7AFF] mb-5 flex items-center gap-3"
              >
                <span className="h-px w-8 bg-[#CA7AFF]" />
                Client Portfolio &amp; Work Archive
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-display font-bold tracking-[-0.035em] leading-[0.93] text-[10vw] sm:text-[7.5vw] lg:text-[5rem] break-words"
              >
                Real clients.{" "}
                <span className="italic font-light violet-text-gradient">
                  Proven execution.
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-6 text-base md:text-lg text-white/75 leading-relaxed max-w-2xl"
              >
                Explore the Bangladeshi brands we actively partner with — from high-converting
                e-commerce websites and compounding SEO engines to profitable Meta Ads and brand
                storytelling.
              </motion.p>
            </div>

            {/* Impact KPI Strip */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="lg:col-span-4 grid grid-cols-2 gap-3"
            >
              {agencyImpact.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl violet-glass-card text-left"
                >
                  <div className="font-display font-bold text-2xl sm:text-3xl violet-text-gradient">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[11px] tracking-[0.14em] uppercase text-white/60">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ VISUAL WORK SHOWCASE + INTERACTIVE FILTERS ============ */}
      <section className="relative violet-section-dark py-16 md:py-24 border-t border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          {/* Section Header + Category Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
            <div>
              <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#CA7AFF] flex items-center gap-2">
                <Layers size={14} />
                Project Portfolio
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#FFFCFF]">
                Selected{" "}
                <span className="italic font-light violet-text-gradient">deliveries</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {filterCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-mono tracking-[0.14em] uppercase transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "violet-btn-primary"
                        : "bg-[#0D031E]/80 border border-[#CA7AFF]/25 text-white/70 hover:border-[#CA7AFF] hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Flagship Spotlight Card */}
          {featuredProject && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-10"
            >
              <div className="group relative grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden violet-glass-card">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/70 to-transparent z-20" />

                {/* Left visual: Branded Client Logo Stage */}
                <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[460px] overflow-hidden bg-[#0A0216]">
                  <ClientLogoStage project={featuredProject} featured />
                  <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-2 z-20">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.16em] uppercase px-3 py-1.5 rounded-full violet-luminous-tile text-[#FFFCFF]">
                      <Sparkles size={12} />
                      Featured Project
                    </span>
                    <span className="font-mono text-xs tracking-[0.16em] uppercase px-3 py-1.5 rounded-full bg-[#04010A]/75 backdrop-blur-md border border-[#CA7AFF]/30 text-[#FFE3FF]">
                      {featuredProject.year}
                    </span>
                  </div>
                </div>

                {/* Right editorial project details */}
                <div className="lg:col-span-5 p-7 sm:p-9 md:p-10 flex flex-col justify-between bg-gradient-to-b from-[#170034]/40 to-[#06010F]/90">
                  <div>
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#CA7AFF]">
                      {featuredProject.no} · {featuredProject.industry}
                    </span>
                    <h3 className="mt-3 font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#FFFCFF]">
                      {featuredProject.title}
                    </h3>
                    <p className="mt-3 text-base text-white/75 leading-relaxed">
                      {featuredProject.overviewText[0]}
                    </p>

                    {/* Services Delivered */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {featuredProject.services.map((s) => (
                        <span
                          key={s}
                          className="text-xs font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-[#CA7AFF]/15 border border-[#CA7AFF]/30 text-[#FFE3FF]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {/* Key Metrics */}
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {featuredProject.results.slice(0, 4).map((r) => (
                        <div
                          key={r.label}
                          className="p-3.5 rounded-xl bg-[#04010A]/65 border border-[#CA7AFF]/20"
                        >
                          <div className="font-display font-bold text-xl sm:text-2xl violet-text-gradient">
                            {r.value}
                          </div>
                          <div className="text-[11px] font-mono tracking-[0.14em] uppercase text-white/55 mt-0.5">
                            {r.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Single Action Button — Enabled ONLY when this brand has a Case Study */}
                  <div className="mt-8 pt-5 border-t border-[#CA7AFF]/20 flex items-center justify-between gap-4">
                    {featuredCaseStudyUrl ? (
                      <Link
                        href={featuredCaseStudyUrl}
                        className="group/btn inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase violet-btn-primary"
                      >
                        <span>Explore Full Project</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform group-hover/btn:translate-x-1"
                        />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase bg-white/5 border border-white/15 text-white/35 cursor-not-allowed"
                      >
                        <Lock size={14} />
                        <span>Explore Full Project</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Main Visual Portfolio Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {gridProjects.map((p, i) => {
                const caseStudyUrl = getProjectCaseStudyUrl(p);
                const hasCaseStudy = Boolean(caseStudyUrl);

                return (
                  <motion.article
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, delay: i * 0.04 }}
                    className="group flex flex-col rounded-3xl overflow-hidden violet-glass-card"
                  >
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/50 to-transparent z-20" />

                    {/* Visual Header: Original Client Logo on Branded Obsidian-Violet Stage */}
                    <div className="relative aspect-[16/11] overflow-hidden bg-[#0A0216]">
                      <ClientLogoStage project={p} />

                      {/* Top Pills */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs tracking-[0.16em] text-[#FFE3FF] bg-[#06010F]/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#CA7AFF]/35">
                            {p.no} / {String(portfolioDetails.length).padStart(2, "0")}
                          </span>
                          {p.isNew && (
                            <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase px-2.5 py-1 rounded-full bg-emerald-400/20 border border-emerald-400/50 text-emerald-200 backdrop-blur-md">
                              New Client
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-xs tracking-[0.14em] text-white/80 bg-[#04010A]/75 backdrop-blur-md px-3 py-1 rounded-full border border-[#CA7AFF]/25">
                          {p.year}
                        </span>
                      </div>

                      {/* Top Highlight Result Pill */}
                      {p.results[0] && (
                        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 z-20">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#06010F]/80 backdrop-blur-md border border-[#CA7AFF]/40 text-[#FFFCFF]">
                            <Sparkles size={12} className="text-[#CA7AFF]" />
                            {p.results[0].value} · {p.results[0].label}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Inline Project Details Body */}
                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#CA7AFF]/90">
                          {p.industry}
                        </span>
                        <h3 className="mt-1.5 font-display font-bold text-2xl tracking-tight text-[#FFFCFF]">
                          {p.title}
                        </h3>
                        <p className="mt-2.5 text-sm sm:text-base text-white/70 leading-relaxed">
                          {p.overviewTitle}. {p.subtitle}.
                        </p>

                        {/* Work Scope Chips */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {p.services.map((s) => (
                            <span
                              key={s}
                              className="text-[11px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#170034]/75 border border-[#CA7AFF]/20 text-white/85"
                            >
                              {s}
                            </span>
                          ))}
                        </div>

                        {/* Compact 2-Metric Row right on the card */}
                        {p.results.length > 1 && (
                          <div className="mt-5 grid grid-cols-2 gap-2.5">
                            {p.results.slice(0, 2).map((r) => (
                              <div
                                key={r.label}
                                className="p-3 rounded-xl bg-[#04010A]/60 border border-[#CA7AFF]/18"
                              >
                                <div className="font-display font-bold text-base text-[#FFE3FF] truncate">
                                  {r.value}
                                </div>
                                <div className="text-[10px] font-mono uppercase tracking-wider text-white/50 truncate mt-0.5">
                                  {r.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Single View Project Button — Links directly to Case Study if available, disabled otherwise */}
                      <div className="mt-6 pt-4 border-t border-[#CA7AFF]/18 flex items-center justify-between gap-3">
                        {hasCaseStudy && caseStudyUrl ? (
                          <Link
                            href={caseStudyUrl}
                            className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase bg-[#CA7AFF]/18 border border-[#CA7AFF]/45 text-[#FFFCFF] hover:bg-[#A855F7] hover:border-[#DB84F9] hover:shadow-[0_0_24px_rgba(168,85,247,0.45)] transition-all duration-300"
                          >
                            <span>View Project</span>
                            <ArrowRight
                              size={15}
                              className="transition-transform group-hover:translate-x-1"
                            />
                          </Link>
                        ) : (
                          <button
                            type="button"
                            disabled
                            title="Case study not published yet for this brand"
                            className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase bg-white/5 border border-white/12 text-white/35 cursor-not-allowed"
                          >
                            <span>View Project</span>
                            <Lock size={14} className="opacity-70" />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="relative violet-section-deep py-20 md:py-28 border-t border-[#CA7AFF]/20 overflow-hidden">
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[380px] opacity-30 blur-[130px]"
          style={{ background: "radial-gradient(ellipse, #CA7AFF 0%, transparent 70%)" }}
        />
        <div className="relative z-10 mx-auto max-w-[850px] px-5 sm:px-6 md:px-10 text-center">
          <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#CA7AFF]">
            ✦ Next Could Be Your Brand
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-4 font-display font-bold tracking-[-0.03em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl"
          >
            Want to be our{" "}
            <span className="italic font-light violet-text-gradient">next success story?</span>
          </motion.h2>
          <p className="mt-5 text-base text-white/70 max-w-xl mx-auto">
            Choose one of our transparent growth packages or book a free strategy session to see
            how we&apos;d scale your business.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer"
            >
              <span className="text-sm font-semibold tracking-wider uppercase">
                Start Your Project
              </span>
              <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors">
                <ArrowUpRight size={16} />
              </span>
            </button>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase border border-[#CA7AFF]/40 bg-[#170034]/60 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all"
            >
              Explore Packages
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
