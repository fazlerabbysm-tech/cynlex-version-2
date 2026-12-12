"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Lightbulb,
  Maximize2,
  X,
  Quote,
} from "lucide-react";
import { caseStudyDetails, type CaseStudyDetail } from "@/data/caseStudies";

interface Props {
  caseStudy: CaseStudyDetail;
}

const storyChapters = [
  { id: "challenge", no: "01", label: "The Challenge" },
  { id: "approach", no: "02", label: "Our Strategy" },
  { id: "visuals", no: "03", label: "Visual Highlights" },
  { id: "shipped", no: "04", label: "What We Shipped" },
  { id: "results", no: "05", label: "Results & Impact" },
  { id: "learnings", no: "06", label: "Key Learnings" },
];

export default function CaseStudyDetailPage({ caseStudy }: Props) {
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    if (!lightboxImg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImg(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxImg]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const otherCaseStudies = caseStudyDetails.filter((c) => c.slug !== caseStudy.slug);
  const currentIndex = caseStudyDetails.findIndex((c) => c.slug === caseStudy.slug);
  const prevCS =
    caseStudyDetails[(currentIndex - 1 + caseStudyDetails.length) % caseStudyDetails.length];
  const nextCS = caseStudyDetails[(currentIndex + 1) % caseStudyDetails.length];

  // Curated 3 visual showcase images for each case study
  const visualHighlights = [
    {
      src: caseStudy.challengeImage,
      tag: "Visual 01 · Discovery & Audit",
      caption: caseStudy.challengeTitle,
    },
    {
      src: caseStudy.approachImage,
      tag: "Visual 02 · Strategy & Execution",
      caption: caseStudy.approachTitle,
    },
    {
      src: caseStudy.resultsImage,
      tag: "Visual 03 · Outcome & Growth",
      caption: caseStudy.resultsTitle,
    },
  ];

  return (
    <div className="relative">
      {/* Reading progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-16 md:top-20 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#8B3DFF] via-[#CA7AFF] to-[#FFE3FF] origin-left z-40 shadow-[0_0_12px_rgba(202,122,255,0.85)]"
      />

      {/* ============ EDITORIAL SPLIT HERO ============ */}
      <section className="relative overflow-hidden bg-[#04010A] text-white pt-28 md:pt-36 pb-14 md:pb-20 border-b border-[#CA7AFF]/20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#04010A] via-[#170034]/85 to-[#7D53C3]/30" />
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full opacity-45 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 45%, transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          {/* Breadcrumb */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-white/60 hover:text-[#DB84F9] transition-colors"
            >
              <ArrowLeft size={14} />
              All Case Studies
            </Link>
            <span className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase text-[#CA7AFF]/85">
              <BookOpen size={13} />
              3 Min Visual Read · {caseStudy.snapshot.timeline}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left headline + identity */}
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl violet-luminous-tile overflow-hidden flex items-center justify-center shrink-0">
                  <img
                    src={caseStudy.clientLogo}
                    alt={`${caseStudy.clientName} logo`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#CA7AFF] block">
                    {caseStudy.clientName}
                  </span>
                  <span className="text-xs text-white/55">{caseStudy.snapshot.industry}</span>
                </div>
              </div>

              <h1 className="font-display font-bold tracking-[-0.03em] leading-[0.98] text-[9vw] sm:text-[6.5vw] lg:text-[3.8rem] text-[#FFFCFF] break-words">
                {caseStudy.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
                {caseStudy.shippedIntro}
              </p>

              {/* Services badges */}
              <div className="mt-6 flex flex-wrap gap-2">
                {caseStudy.snapshot.services.map((s) => (
                  <Link
                    key={s}
                    href={`/services/${caseStudy.serviceSlug}`}
                    className="text-[11px] font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-[#170034]/80 border border-[#CA7AFF]/30 text-[#FFE3FF] hover:border-[#DB84F9] transition-colors"
                  >
                    {s}
                  </Link>
                ))}
              </div>

              {/* Hero CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
                  className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase">
                    {caseStudy.ctaSticky}
                  </span>
                  <span className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors">
                    <ArrowUpRight size={17} strokeWidth={2.2} />
                  </span>
                </button>
                <a
                  href="#visuals"
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase text-white/70 hover:text-[#DB84F9] transition-colors"
                >
                  Jump to Visuals ↓
                </a>
              </div>
            </div>

            {/* Right: Hero Visual Preview Frame */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setLightboxImg({
                    src: caseStudy.resultsImage,
                    caption: `${caseStudy.clientName} — ${caseStudy.resultsTitle}`,
                  })
                }
                className="group relative w-full aspect-[4/3] rounded-3xl overflow-hidden violet-glass-card block cursor-pointer text-left"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/70 to-transparent z-20" />
                <img
                  src={caseStudy.resultsImage}
                  alt={caseStudy.title}
                  className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04010A]/85 via-transparent to-transparent" />
                <span className="absolute top-4 right-4 h-9 w-9 rounded-full bg-[#04010A]/75 backdrop-blur-md border border-[#CA7AFF]/35 flex items-center justify-center text-[#FFE3FF] group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors">
                  <Maximize2 size={14} />
                </span>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#CA7AFF]">
                    Featured Outcome Snapshot
                  </span>
                  <p className="mt-1 font-display font-semibold text-sm sm:text-base text-white">
                    {caseStudy.resultsTitle}
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* 4 Impact Metric Glass Tiles */}
          <div className="mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {caseStudy.metrics.map((m, i) => (
              <div
                key={i}
                className="p-5 sm:p-6 rounded-2xl violet-glass-card"
              >
                <div className="font-display font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight violet-text-gradient">
                  {m.value}
                </div>
                <div className="mt-1.5 text-[11px] font-mono tracking-[0.16em] uppercase text-white/55">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MAGAZINE 2-COLUMN READING EXPERIENCE ============ */}
      <section className="relative violet-section-dark py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* LEFT STICKY RAIL: Story Navigator + Quick Snapshot */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-6">
              <div className="p-6 rounded-2xl violet-glass-card">
                <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#CA7AFF] mb-4">
                  Story Outline
                </p>
                <nav className="space-y-2">
                  {storyChapters.map((ch) => (
                    <a
                      key={ch.id}
                      href={`#${ch.id}`}
                      className="group flex items-center gap-3 py-1.5 text-sm text-white/65 hover:text-[#FFE3FF] transition-colors"
                    >
                      <span className="font-mono text-[10px] tracking-[0.15em] text-[#CA7AFF]/70 group-hover:text-[#DB84F9]">
                        {ch.no}
                      </span>
                      <span className="font-medium">{ch.label}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="p-6 rounded-2xl violet-glass-card space-y-4">
                <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#CA7AFF]">
                  Project Brief
                </p>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/40 block">
                    Client
                  </span>
                  <span className="font-display font-bold text-sm text-white">
                    {caseStudy.snapshot.client}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/40 block">
                    Industry
                  </span>
                  <span className="text-sm text-white/80">{caseStudy.snapshot.industry}</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/40 block">
                    Timeline
                  </span>
                  <span className="text-sm text-white/80">{caseStudy.snapshot.timeline}</span>
                </div>
                <div className="pt-3 border-t border-[#CA7AFF]/15">
                  <Link
                    href="/packages"
                    className="inline-flex items-center gap-1.5 text-xs font-mono tracking-[0.16em] uppercase text-[#CA7AFF] hover:text-[#FFE3FF] transition-colors"
                  >
                    See Growth Packages →
                  </Link>
                </div>
              </div>
            </aside>

            {/* RIGHT EDITORIAL STORY CANVAS */}
            <div className="lg:col-span-9 space-y-16 md:space-y-20">
              {/* CHAPTER 01 — THE CHALLENGE */}
              <div id="challenge" className="scroll-mt-28">
                <span className="font-mono text-xs tracking-[0.24em] uppercase text-[#CA7AFF]">
                  01 — The Challenge
                </span>
                <h2 className="mt-3 font-display font-bold tracking-[-0.025em] leading-[1.08] text-3xl sm:text-4xl md:text-5xl text-[#FFFCFF]">
                  {caseStudy.challengeTitle}
                </h2>
                <div className="mt-7 grid grid-cols-1 gap-4">
                  {caseStudy.challengeText.map((para, i) => (
                    <div
                      key={i}
                      className="p-6 rounded-2xl bg-[#0D031E]/75 border border-[#CA7AFF]/18 flex items-start gap-4"
                    >
                      <span className="font-mono text-xs text-[#CA7AFF] bg-[#CA7AFF]/15 border border-[#CA7AFF]/30 h-7 w-7 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        0{i + 1}
                      </span>
                      <p className="text-base sm:text-[17px] text-white/78 leading-[1.75]">
                        {para}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CHAPTER 02 — OUR STRATEGY & APPROACH */}
              <div id="approach" className="scroll-mt-28">
                <span className="font-mono text-xs tracking-[0.24em] uppercase text-[#CA7AFF]">
                  02 — Strategy &amp; Approach
                </span>
                <h2 className="mt-3 font-display font-bold tracking-[-0.025em] leading-[1.08] text-3xl sm:text-4xl md:text-5xl text-[#FFFCFF]">
                  {caseStudy.approachTitle}
                </h2>
                <div className="mt-7 space-y-4">
                  {caseStudy.approachText.map((para, i) => (
                    <div
                      key={i}
                      className="p-6 rounded-2xl violet-glass-card flex items-start gap-4"
                    >
                      <CheckCircle2 size={20} className="text-[#DB84F9] shrink-0 mt-1" />
                      <p className="text-base sm:text-[17px] text-white/80 leading-[1.75]">
                        {para}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CHAPTER 03 — 3-IMAGE VISUAL STORY GALLERY */}
              <div id="visuals" className="scroll-mt-28">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                  <div>
                    <span className="font-mono text-xs tracking-[0.24em] uppercase text-[#CA7AFF] flex items-center gap-2">
                      <Sparkles size={13} />
                      03 — Visual Highlights
                    </span>
                    <h2 className="mt-2 font-display font-bold tracking-[-0.025em] text-2xl sm:text-3xl md:text-4xl text-[#FFFCFF]">
                      Inside the{" "}
                      <span className="italic font-light violet-text-gradient">transformation</span>
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-white/45">
                    Click any visual to inspect full size
                  </span>
                </div>

                {/* 3-Photo Editorial Bento Showcase */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  {/* Large Feature Photo #1 */}
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImg({
                        src: visualHighlights[0].src,
                        caption: visualHighlights[0].caption,
                      })
                    }
                    className="group md:col-span-12 relative aspect-[16/9] rounded-3xl overflow-hidden violet-glass-card cursor-pointer text-left"
                  >
                    <img
                      src={visualHighlights[0].src}
                      alt={visualHighlights[0].caption}
                      className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04010A]/90 via-[#170034]/20 to-transparent" />
                    <span className="absolute top-4 right-4 h-9 w-9 rounded-full bg-[#04010A]/75 backdrop-blur-md border border-[#CA7AFF]/35 flex items-center justify-center text-[#FFE3FF] group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors">
                      <Maximize2 size={14} />
                    </span>
                    <div className="absolute bottom-5 left-5 right-5">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#CA7AFF]">
                        {visualHighlights[0].tag}
                      </span>
                      <p className="mt-1 font-display font-semibold text-base sm:text-xl text-white">
                        {visualHighlights[0].caption}
                      </p>
                    </div>
                  </button>

                  {/* Side-by-side Photos #2 and #3 */}
                  {visualHighlights.slice(1).map((v, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setLightboxImg({ src: v.src, caption: v.caption })}
                      className="group md:col-span-6 relative aspect-[16/11] rounded-3xl overflow-hidden violet-glass-card cursor-pointer text-left"
                    >
                      <img
                        src={v.src}
                        alt={v.caption}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#04010A]/90 via-[#170034]/25 to-transparent" />
                      <span className="absolute top-4 right-4 h-8 w-8 rounded-full bg-[#04010A]/75 backdrop-blur-md border border-[#CA7AFF]/35 flex items-center justify-center text-[#FFE3FF] group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors">
                        <Maximize2 size={13} />
                      </span>
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#CA7AFF]">
                          {v.tag}
                        </span>
                        <p className="mt-1 font-display font-semibold text-sm sm:text-base text-white">
                          {v.caption}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* CHAPTER 04 — WHAT WE SHIPPED */}
              <div id="shipped" className="scroll-mt-28">
                <span className="font-mono text-xs tracking-[0.24em] uppercase text-[#CA7AFF]">
                  04 — Deliverables
                </span>
                <h2 className="mt-3 font-display font-bold tracking-[-0.025em] text-3xl sm:text-4xl md:text-5xl text-[#FFFCFF]">
                  {caseStudy.shippedTitle}
                </h2>
                <p className="mt-3 text-base text-white/65 max-w-2xl leading-relaxed">
                  {caseStudy.shippedIntro}
                </p>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
                  {caseStudy.shipItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="group rounded-2xl overflow-hidden violet-glass-card flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxImg({ src: item.image, caption: item.title })}
                        className="relative aspect-[16/10] overflow-hidden bg-[#04010A] cursor-pointer block w-full"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#080214] via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.18em] px-2.5 py-1 rounded-full bg-[#170034]/85 border border-[#CA7AFF]/35 text-[#FFE3FF]">
                          0{idx + 1}
                        </span>
                      </button>
                      <div className="p-5 flex-1">
                        <h3 className="font-display font-bold text-lg text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-white/65 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CHAPTER 05 — RESULTS & TESTIMONIAL */}
              <div id="results" className="scroll-mt-28">
                <span className="font-mono text-xs tracking-[0.24em] uppercase text-[#CA7AFF]">
                  05 — Measured Impact
                </span>
                <h2 className="mt-3 font-display font-bold tracking-[-0.025em] text-3xl sm:text-4xl md:text-5xl text-[#FFFCFF]">
                  {caseStudy.resultsTitle}
                </h2>

                <div className="mt-7 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {caseStudy.resultsMetrics.map((m, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl violet-luminous-tile text-left"
                    >
                      <div className="font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                        {m.value}
                      </div>
                      <div className="mt-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#FFE3FF]/80">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Editorial Pull Quote */}
                <div className="mt-8 p-7 sm:p-9 rounded-3xl violet-glass-card relative overflow-hidden">
                  <Quote size={34} className="text-[#CA7AFF]/45 mb-4" />
                  <blockquote className="font-display text-xl sm:text-2xl text-[#FFFCFF] leading-relaxed italic">
                    &ldquo;{caseStudy.testimonial.quote}&rdquo;
                  </blockquote>
                  <div className="mt-5 pt-4 border-t border-[#CA7AFF]/20">
                    <p className="font-display font-bold text-base text-white">
                      {caseStudy.testimonial.name}
                    </p>
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#CA7AFF]">
                      {caseStudy.testimonial.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* CHAPTER 06 — KEY LEARNINGS */}
              <div id="learnings" className="scroll-mt-28">
                <span className="font-mono text-xs tracking-[0.24em] uppercase text-[#CA7AFF] flex items-center gap-2">
                  <Lightbulb size={14} />
                  06 — Key Takeaways
                </span>
                <h2 className="mt-3 font-display font-bold tracking-[-0.025em] text-3xl sm:text-4xl text-[#FFFCFF]">
                  {caseStudy.learningsTitle}
                </h2>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                  {caseStudy.learningsText.map((para, i) => (
                    <div
                      key={i}
                      className="p-6 rounded-2xl violet-glass-card"
                    >
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#DB84F9]">
                        {i === 0 ? "What Worked Best" : "Next Evolution"}
                      </span>
                      <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                        {para}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* INLINE CTA BANNER */}
              <div className="p-7 sm:p-10 rounded-3xl violet-luminous-tile flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#FFE3FF]/85">
                    Ready To Replicate This?
                  </span>
                  <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                    {caseStudy.ctaTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
                  className="inline-flex items-center gap-2.5 bg-[#04010A]/85 hover:bg-[#FFFCFF] text-[#FFFCFF] hover:text-[#04010A] border border-[#FFE3FF]/50 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all cursor-pointer shrink-0"
                >
                  Book Strategy Call
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PREV / NEXT + RELATED CASE STUDIES ============ */}
      <section className="relative violet-section-deep py-16 md:py-24 border-t border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
            <Link
              href={`/case-studies/${prevCS.slug}`}
              className="group p-6 rounded-2xl violet-glass-card flex items-center gap-4"
            >
              <span className="h-11 w-11 rounded-full border border-[#CA7AFF]/40 flex items-center justify-center text-[#FFE3FF] group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors shrink-0">
                <ArrowLeft size={16} />
              </span>
              <div className="min-w-0">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/45 block">
                  Previous Case Study
                </span>
                <p className="font-display font-bold text-lg text-white group-hover:text-[#DB84F9] truncate transition-colors">
                  {prevCS.clientName}
                </p>
              </div>
            </Link>

            <Link
              href={`/case-studies/${nextCS.slug}`}
              className="group p-6 rounded-2xl violet-glass-card flex items-center justify-between gap-4 text-right"
            >
              <div className="min-w-0 flex-1">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/45 block">
                  Next Case Study
                </span>
                <p className="font-display font-bold text-lg text-white group-hover:text-[#DB84F9] truncate transition-colors">
                  {nextCS.clientName}
                </p>
              </div>
              <span className="h-11 w-11 rounded-full border border-[#CA7AFF]/40 flex items-center justify-center text-[#FFE3FF] group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors shrink-0">
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>

          <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#CA7AFF] mb-6">
            More Case Studies
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherCaseStudies.slice(0, 3).map((rel) => (
              <Link
                key={rel.slug}
                href={`/case-studies/${rel.slug}`}
                className="group p-6 rounded-2xl violet-glass-card block"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#CA7AFF]">
                  {rel.snapshot.industry}
                </span>
                <h4 className="mt-2 font-display font-bold text-xl text-white group-hover:text-[#DB84F9] transition-colors">
                  {rel.clientName}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-white/60 line-clamp-2">{rel.title}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-mono tracking-[0.18em] uppercase text-[#CA7AFF]">
                  Read Story <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LIGHTBOX MODAL FOR FULL-SIZE VISUAL INSPECTION ============ */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxImg && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxImg(null)}
                className="fixed inset-0 z-[220] bg-[#04010A]/92 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-5xl w-full rounded-3xl overflow-hidden violet-glass-card"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxImg(null)}
                    aria-label="Close preview"
                    className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-[#04010A]/85 border border-[#CA7AFF]/45 text-white hover:bg-[#CA7AFF] hover:text-[#04010A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                  <img
                    src={lightboxImg.src}
                    alt={lightboxImg.caption}
                    className="w-full max-h-[78vh] object-contain bg-[#04010A]"
                  />
                  <div className="px-6 py-4 bg-[#0D031E] border-t border-[#CA7AFF]/20">
                    <p className="font-display text-sm sm:text-base text-[#FFE3FF]">
                      {lightboxImg.caption}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
