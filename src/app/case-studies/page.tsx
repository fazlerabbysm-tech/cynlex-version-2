"use client";

import { useMemo, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Sparkles } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import { caseStudyDetails, type CaseStudyDetail } from "@/data/caseStudies";

function CaseStudyArchiveCard({
  cs,
  index,
}: {
  cs: CaseStudyDetail;
  index: number;
}) {
  const featureImg = cs.resultsImage || undefined;

  return (
    <Link
      href={`/case-studies/${cs.slug}`}
      className="group relative flex flex-col h-full rounded-3xl overflow-hidden violet-glass-card transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(4,1,10,0.85),0_0_45px_rgba(168,85,247,0.3)]"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/65 to-transparent z-20" />

      {/* SINGLE FEATURE IMAGE (or branded obsidian-violet logo fallback if omitted) */}
      <div className="relative aspect-[16/9] lg:aspect-auto lg:h-[220px] xl:h-[260px] w-full overflow-hidden bg-[#060110] shrink-0">
        {featureImg ? (
          <>
            <img
              src={featureImg}
              alt={cs.title}
              loading="lazy"
              className="h-full w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060110] via-[#060110]/20 to-transparent" />
          </>
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#170034] via-[#0A0218] to-[#04010A] flex items-center justify-center p-6">
            <div className="h-20 w-20 rounded-2xl bg-[#04010A]/80 border border-[#CA7AFF]/35 p-3 flex items-center justify-center">
              <img
                src={cs.clientLogo}
                alt={`${cs.clientName} logo`}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase px-3 py-1 rounded-full bg-[#120426]/85 backdrop-blur-md border border-[#CA7AFF]/40 text-[#FFE3FF]">
            Case {String(index + 1).padStart(2, "0")}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase px-3 py-1 rounded-full bg-[#04010A]/80 backdrop-blur-md border border-white/15 text-white/80">
            <Clock size={11} className="text-[#CA7AFF]" />
            {cs.snapshot.timeline}
          </span>
        </div>

        {/* Client Logo Chip bottom-left */}
        <div className="absolute bottom-3.5 left-4 flex items-center gap-2.5 z-10">
          <div className="h-9 w-9 rounded-xl bg-[#0A0218]/90 border border-[#CA7AFF]/40 p-1.5 flex items-center justify-center shrink-0 backdrop-blur-md">
            <img
              src={cs.clientLogo}
              alt={`${cs.clientName} logo`}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
          <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#FFE3FF] drop-shadow">
            {cs.clientName}
          </span>
        </div>
      </div>

      {/* EDITORIAL BODY */}
      <div className="flex-1 p-5 sm:p-6 xl:p-7 flex flex-col justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#CA7AFF]">
            {cs.snapshot.industry}
          </span>

          <h2 className="mt-2 font-display font-bold text-xl sm:text-2xl xl:text-[26px] tracking-tight text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors leading-[1.16] line-clamp-2">
            {cs.title}
          </h2>

          <p className="mt-2.5 text-sm sm:text-[15px] text-white/70 leading-relaxed line-clamp-2">
            {cs.shippedIntro}
          </p>

          {/* Compact 2 Key Metrics */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {cs.metrics.slice(0, 2).map((m, idx) => (
              <div
                key={idx}
                className="px-3.5 py-2.5 rounded-xl bg-[#04010A]/70 border border-[#CA7AFF]/20"
              >
                <div className="font-display font-bold text-lg xl:text-xl violet-text-gradient leading-tight">
                  {m.value}
                </div>
                <div className="mt-0.5 text-[10px] font-mono tracking-[0.12em] uppercase text-white/55 truncate">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA Row */}
        <div className="pt-3.5 border-t border-[#CA7AFF]/18 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono tracking-[0.16em] uppercase text-[#FFE3FF] group-hover:text-[#DB84F9] transition-colors">
            <Sparkles size={13} className="text-[#CA7AFF]" />
            Read Case Study
          </span>
          <span className="h-9 w-9 rounded-full bg-[#CA7AFF]/18 border border-[#CA7AFF]/40 flex items-center justify-center text-[#FFE3FF] group-hover:bg-[#A855F7] group-hover:border-[#DB84F9] transition-all">
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

interface PairLayerProps {
  pair: CaseStudyDetail[];
  pairIndex: number;
  totalPairs: number;
  progress: MotionValue<number>;
  isActive: boolean;
}

function InteractiveCasePairLayer({
  pair,
  pairIndex,
  totalPairs,
  progress,
  isActive,
}: PairLayerProps) {
  const span = totalPairs > 1 ? 1 / (totalPairs - 1) : 1;
  const isFirst = pairIndex === 0;
  const isLast = pairIndex === totalPairs - 1;

  // Entry window (rising from below as the previous pair parts left & right)
  const enterStart = isFirst ? -0.1 : (pairIndex - 1) * span + span * 0.28;
  const enterEnd = isFirst ? 0 : pairIndex * span - span * 0.08;

  // Exit window (parting outward left & right while the next pair rises from below)
  const exitStart = isLast ? 1.1 : pairIndex * span + span * 0.22;
  const exitEnd = isLast ? 1.2 : (pairIndex + 1) * span - span * 0.14;

  // Vertical rise from below (0 when settled)
  const riseY = useTransform(
    progress,
    isFirst ? [0, 1] : [enterStart, enterEnd],
    isFirst ? [0, 0] : [130, 0]
  );

  // Pair opacity: fades in while rising, stays 1 while centered, fades out while parting
  const opacityRange = isFirst && isLast
    ? [0, 1]
    : isFirst
    ? [0, exitStart, exitEnd]
    : isLast
    ? [enterStart, enterEnd, 1]
    : [enterStart, enterEnd, exitStart, exitEnd];

  const opacityOutput = isFirst && isLast
    ? [1, 1]
    : isFirst
    ? [1, 1, 0]
    : isLast
    ? [0, 1, 1]
    : [0, 1, 1, 0];

  const pairOpacity = useTransform(progress, opacityRange, opacityOutput);

  // Scale subtly up on entry, subtly down on exit
  const scaleOutput = isFirst && isLast
    ? [1, 1]
    : isFirst
    ? [1, 1, 0.9]
    : isLast
    ? [0.9, 1, 1]
    : [0.9, 1, 1, 0.9];

  const pairScale = useTransform(progress, opacityRange, scaleOutput);

  // Left card slides OUT to the LEFT; Right card slides OUT to the RIGHT
  const leftX = useTransform(
    progress,
    isLast ? [0, 1] : [exitStart, exitEnd],
    isLast ? ["0%", "0%"] : ["0%", "-46%"]
  );
  const leftRotate = useTransform(
    progress,
    isLast ? [0, 1] : [exitStart, exitEnd],
    isLast ? [0, 0] : [0, -5]
  );

  const rightX = useTransform(
    progress,
    isLast ? [0, 1] : [exitStart, exitEnd],
    isLast ? ["0%", "0%"] : ["0%", "46%"]
  );
  const rightRotate = useTransform(
    progress,
    isLast ? [0, 1] : [exitStart, exitEnd],
    isLast ? [0, 0] : [0, 5]
  );

  return (
    <motion.div
      style={{
        y: riseY,
        opacity: pairOpacity,
        scale: pairScale,
      }}
      className={`absolute inset-0 grid grid-cols-2 gap-6 xl:gap-8 items-stretch will-change-transform ${
        isActive ? "z-20 pointer-events-auto" : "z-10 pointer-events-none"
      }`}
    >
      {pair[0] && (
        <motion.div
          style={{ x: leftX, rotate: leftRotate }}
          className="h-full will-change-transform"
        >
          <CaseStudyArchiveCard cs={pair[0]} index={pairIndex * 2} />
        </motion.div>
      )}
      {pair[1] && (
        <motion.div
          style={{ x: rightX, rotate: rightRotate }}
          className="h-full will-change-transform"
        >
          <CaseStudyArchiveCard cs={pair[1]} index={pairIndex * 2 + 1} />
        </motion.div>
      )}
    </motion.div>
  );
}

export default function CaseStudiesIndexPage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activePair, setActivePair] = useState(0);

  // Group case studies into pairs of 2 cards side-by-side
  const pairs = useMemo(() => {
    const grouped: CaseStudyDetail[][] = [];
    for (let i = 0; i < caseStudyDetails.length; i += 2) {
      grouped.push(caseStudyDetails.slice(i, i + 2));
    }
    return grouped;
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 24,
    mass: 0.35,
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (pairs.length <= 1) return;
    const idx = Math.round(v * (pairs.length - 1));
    setActivePair(Math.max(0, Math.min(pairs.length - 1, idx)));
  });

  const jumpToPair = (idx: number) => {
    if (!stageRef.current || pairs.length <= 1) return;
    const rect = stageRef.current.getBoundingClientRect();
    const stageTop = window.scrollY + rect.top;
    const scrollable = stageRef.current.offsetHeight - window.innerHeight;
    const targetProgress = idx / (pairs.length - 1);
    window.scrollTo({
      top: stageTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  return (
    <PageShell>
      {/* ============ COMPACT HERO ============ */}
      <section className="relative overflow-hidden bg-[#04010A] text-white pt-28 md:pt-36 pb-14 md:pb-18">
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
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-[#CA7AFF] mb-5 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#CA7AFF]" />
            Growth Case Studies
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.035em] leading-[0.93] text-[10vw] sm:text-[7.5vw] lg:text-[5rem] break-words max-w-4xl"
          >
            Real businesses. Real numbers.{" "}
            <span className="italic font-light violet-text-gradient">Real growth.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-white/70 leading-relaxed max-w-2xl"
          >
            Scroll down to explore our case studies two at a time — click any story to read the
            full strategy, deliverables, and measurable impact.
          </motion.p>
        </div>
      </section>

      {/* ============ DESKTOP: INTERACTIVE SCROLL-PARTING 2-UP STAGE ============ */}
      <section
        ref={stageRef}
        className="hidden lg:block relative violet-section-dark border-t border-[#CA7AFF]/20"
        style={{
          height: `${Math.max(1, (pairs.length - 1) * 115 + 100)}vh`,
        }}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center pt-22 pb-6">
          {/* Subtle Center Violet Glow */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[760px] rounded-full blur-[150px] opacity-25"
            style={{
              background:
                "radial-gradient(circle, rgba(202, 122, 255, 0.5) 0%, rgba(87, 47, 136, 0.25) 55%, transparent 75%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1440px] w-full px-10 flex flex-col h-full max-h-[690px]">
            {/* Top Interactive Pair Switcher + Progress Bar */}
            <div className="mb-5 flex items-center justify-between gap-6 shrink-0">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#CA7AFF]">
                  Showing {String(activePair + 1).padStart(2, "0")} /{" "}
                  {String(pairs.length).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-1.5">
                  {pairs.map((pair, idx) => {
                    const startNo = String(idx * 2 + 1).padStart(2, "0");
                    const endNo = String(idx * 2 + pair.length).padStart(2, "0");
                    const selected = activePair === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => jumpToPair(idx)}
                        className={`px-3 py-1 rounded-full font-mono text-[11px] tracking-[0.14em] uppercase transition-all cursor-pointer ${
                          selected
                            ? "bg-[#CA7AFF]/25 border border-[#CA7AFF]/60 text-[#FFFCFF] shadow-[0_0_16px_rgba(202,122,255,0.35)]"
                            : "bg-[#0D031E]/80 border border-white/15 text-white/55 hover:text-white hover:border-[#CA7AFF]/40"
                        }`}
                      >
                        {startNo}–{endNo}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scroll Progress Track */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-white/50">
                  {activePair < pairs.length - 1
                    ? "Scroll for next pair ↓"
                    : "All case studies viewed"}
                </span>
                <div className="w-36 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    style={{ scaleX: smoothProgress }}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#8B5CF6] via-[#CA7AFF] to-[#FFE3FF]"
                  />
                </div>
              </div>
            </div>

            {/* Layered 2-Card Interactive Stage */}
            <div className="relative flex-1 w-full min-h-[460px]">
              {pairs.map((pair, pairIndex) => (
                <InteractiveCasePairLayer
                  key={pairIndex}
                  pair={pair}
                  pairIndex={pairIndex}
                  totalPairs={pairs.length}
                  progress={smoothProgress}
                  isActive={activePair === pairIndex}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ MOBILE / TABLET: RESPONSIVE SINGLE-IMAGE CARDS ============ */}
      <section className="lg:hidden relative violet-section-dark py-14 border-t border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseStudyDetails.map((cs, i) => (
            <motion.div
              key={cs.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.08 }}
            >
              <CaseStudyArchiveCard cs={cs} index={i} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="relative violet-section-deep py-20 md:py-28 border-t border-[#CA7AFF]/20 overflow-hidden">
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[380px] opacity-30 blur-[130px]"
          style={{ background: "radial-gradient(ellipse, #CA7AFF 0%, transparent 70%)" }}
        />
        <div className="relative z-10 mx-auto max-w-[800px] px-5 sm:px-6 md:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display font-bold tracking-[-0.03em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl"
          >
            Want results like{" "}
            <span className="italic font-light violet-text-gradient">these?</span>
          </motion.h2>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer"
            >
              <span className="text-sm font-semibold tracking-wider uppercase">
                Free Consultation
              </span>
              <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors">
                <ArrowUpRight size={16} />
              </span>
            </button>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase border border-[#CA7AFF]/40 bg-[#170034]/60 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all"
            >
              View Growth Packages
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
