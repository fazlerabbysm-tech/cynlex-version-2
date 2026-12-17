"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers, Lock } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import {
  portfolioDetails,
  getProjectCaseStudyUrl,
  type PortfolioDetail,
} from "@/data/portfolio";
import { agencyStats } from "@/data/agencyStats";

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
    return (
      joined.includes("web") ||
      joined.includes("wordpress") ||
      joined.includes("e-commerce")
    );
  if (catId === "seo") return joined.includes("seo") || joined.includes("content");
  if (catId === "meta")
    return (
      joined.includes("meta") ||
      joined.includes("facebook") ||
      joined.includes("marketing")
    );
  if (catId === "creative")
    return (
      joined.includes("graphics") ||
      joined.includes("video") ||
      joined.includes("creative") ||
      joined.includes("social")
    );
  return true;
}

const agencyImpact = agencyStats;

function ClientLogoBadge({ project }: { project: PortfolioDetail }) {
  return (
    <div className="relative w-full h-48 sm:h-auto sm:w-[215px] md:w-[235px] shrink-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A0218] via-[#1A0738] to-[#060110] p-6 border-b sm:border-b-0 sm:border-r border-[#CA7AFF]/20">
      {/* Harmonious obsidian-violet ambient radial glow */}
      <div
        className="pointer-events-none absolute h-48 w-48 rounded-full blur-[65px] opacity-55 group-hover:opacity-80 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle, rgba(202, 122, 255, 0.5) 0%, rgba(125, 83, 195, 0.28) 48%, transparent 74%)",
        }}
      />
      {/* Subtle geometric rings */}
      <div className="pointer-events-none absolute h-44 w-44 rounded-full border border-[#CA7AFF]/15" />
      <div className="pointer-events-none absolute h-60 w-60 rounded-full border border-dashed border-[#CA7AFF]/10" />

      {/* Brand-harmonized Logo Holder (keeps crisp consistent size) */}
      {project.logoStyle === "light-circle" ? (
        <div className="relative z-10 h-36 w-36 rounded-full bg-[#FFFCFF] p-1.5 flex items-center justify-center overflow-hidden border border-[#FFE3FF]/85 shadow-[0_12px_32px_rgba(4,1,10,0.65),0_0_28px_rgba(202,122,255,0.3)] transition-transform duration-500 group-hover:scale-105">
          <img
            src={project.logo}
            alt={`${project.client} logo`}
            loading="lazy"
            className="h-full w-full object-contain rounded-full"
          />
        </div>
      ) : project.logoStyle === "dark-circle" ? (
        <div className="relative z-10 h-36 w-36 rounded-full bg-[#09070C] p-1 flex items-center justify-center overflow-hidden border border-[#CA7AFF]/45 shadow-[0_12px_36px_rgba(4,1,10,0.8),0_0_28px_rgba(168,85,247,0.32)] transition-transform duration-500 group-hover:scale-105">
          <img
            src={project.logo}
            alt={`${project.client} logo`}
            loading="lazy"
            className="h-full w-full object-cover rounded-full"
          />
        </div>
      ) : project.logoStyle === "light-plaque" ? (
        <div className="relative z-10 w-full max-w-[178px] h-28 px-4 py-3 rounded-2xl bg-[#FFFCFF] flex items-center justify-center overflow-hidden border border-[#FFE3FF]/85 shadow-[0_12px_32px_rgba(4,1,10,0.65),0_0_28px_rgba(202,122,255,0.28)] transition-transform duration-500 group-hover:scale-105">
          <img
            src={project.logo}
            alt={`${project.client} logo`}
            loading="lazy"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      ) : project.logoStyle === "full-bleed" ? (
        <div className="relative z-10 w-full max-w-[196px] h-36 rounded-2xl overflow-hidden border border-[#CA7AFF]/45 shadow-[0_12px_36px_rgba(4,1,10,0.8),0_0_28px_rgba(168,85,247,0.3)] transition-transform duration-500 group-hover:scale-105">
          <img
            src={project.logo}
            alt={`${project.client} logo`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="relative z-10 w-full max-w-[178px] h-32 px-4 py-4 rounded-2xl bg-[#05010B]/92 flex items-center justify-center overflow-hidden border border-[#CA7AFF]/35 shadow-[0_12px_36px_rgba(4,1,10,0.8),0_0_28px_rgba(168,85,247,0.3)] transition-transform duration-500 group-hover:scale-105">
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
                Our Clients &amp; Work Archive
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-display font-bold tracking-[-0.035em] leading-[0.93] text-[10vw] sm:text-[7.5vw] lg:text-[5rem] break-words"
              >
                Real clients.{" "}
                <span className="violet-text-gradient">
                  Proven execution.
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-6 text-base md:text-lg text-white/75 leading-relaxed max-w-2xl"
              >
                Explore the Bangladeshi brands we partner with across website development,
                search engine optimization, Meta Ads, and creative production.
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

      {/* ============ BRAND PORTFOLIO CARDS (1 UNIQUE CARD PER BRAND) ============ */}
      <section className="relative violet-section-dark py-16 md:py-24 border-t border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          {/* Section Header + Category Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
            <div>
              <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#CA7AFF] flex items-center gap-2">
                <Layers size={14} />
                Client Portfolio
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#FFFCFF]">
                Brands we{" "}
                <span className="violet-text-gradient">work with</span>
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

          {/* Horizontal Brand Cards Grid (Logo Left · Brand, Category, Short Desc, Work Chips & View Project Right) */}
          <motion.div
            layout
            className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => {
                const caseStudyUrl = getProjectCaseStudyUrl(p);
                const hasCaseStudy = Boolean(caseStudyUrl);

                return (
                  <motion.article
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4, delay: i * 0.03 }}
                    className="group relative flex flex-col sm:flex-row rounded-3xl overflow-hidden violet-glass-card"
                  >
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/55 to-transparent z-20" />

                    {/* LEFT: Client Logo in consistent crisp size */}
                    <ClientLogoBadge project={p} />

                    {/* RIGHT: Brand Name, Business Category, Short Description, Service Scope & View Project */}
                    <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between gap-5">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#CA7AFF]">
                            {p.industry}
                          </span>
                          {p.isNew && (
                            <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/45 text-emerald-200">
                              New
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2 font-display font-bold text-2xl sm:text-[26px] tracking-tight text-[#FFFCFF] leading-snug">
                          {p.title}
                        </h3>

                        <p className="mt-2.5 text-sm sm:text-base text-white/75 leading-relaxed">
                          {p.subtitle}
                        </p>

                        {/* Work Category / Scope Chips */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {p.services.map((s) => (
                            <span
                              key={s}
                              className="text-[11px] font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-[#170034]/80 border border-[#CA7AFF]/25 text-white/85"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* View Project Button — Enabled ONLY if Case Study exists for this brand */}
                      <div className="pt-4 border-t border-[#CA7AFF]/18 flex items-center justify-between gap-3">
                        {hasCaseStudy && caseStudyUrl ? (
                          <Link
                            href={caseStudyUrl}
                            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase bg-[#CA7AFF]/20 border border-[#CA7AFF]/50 text-[#FFFCFF] hover:bg-[#A855F7] hover:border-[#DB84F9] hover:shadow-[0_0_24px_rgba(168,85,247,0.45)] transition-all duration-300"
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
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase bg-white/5 border border-white/12 text-white/35 cursor-not-allowed"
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
            <span className="violet-text-gradient">next success story?</span>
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
