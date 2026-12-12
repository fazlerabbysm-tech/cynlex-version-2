"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Sparkles, Clock } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import { caseStudyDetails } from "@/data/caseStudies";

export default function CaseStudiesIndexPage() {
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
            Deep-dive visual breakdowns of how we solve conversion bottlenecks, scale organic search,
            and build profitable acquisition engines for Bangladeshi brands.
          </motion.p>
        </div>
      </section>

      {/* ============ EDITORIAL CASE STUDIES LIST ============ */}
      <section className="relative violet-section-dark py-16 md:py-24 border-t border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 space-y-8 md:space-y-10">
          {caseStudyDetails.map((c, i) => {
            const featureImg = c.resultsImage || undefined;
            const breakdownImgs =
              c.breakdownImages && c.breakdownImages.length > 0
                ? c.breakdownImages.map((b) => b.src).slice(0, 2)
                : ([c.challengeImage, c.approachImage].filter(Boolean) as string[]).slice(0, 2);

            return (
              <motion.article
                key={c.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
              >
                <Link
                  href={`/case-studies/${c.slug}`}
                  className="group relative grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden violet-glass-card"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/60 to-transparent z-20" />

                  {/* Left: Optional Feature Image + Optional Up-to-2 Breakdown Thumbnails (or branded fallback) */}
                  <div className="lg:col-span-5 p-4 sm:p-5 bg-[#080214]/70 flex flex-col justify-center gap-3">
                    {featureImg ? (
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#CA7AFF]/25 bg-[#04010A]">
                        <img
                          src={featureImg}
                          alt={c.title}
                          loading="lazy"
                          className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#04010A]/85 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="font-mono text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 rounded-full bg-[#170034]/85 backdrop-blur-md border border-[#CA7AFF]/35 text-[#FFE3FF]">
                            Case 0{i + 1}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono tracking-[0.16em] uppercase text-white/75">
                          <span className="flex items-center gap-1.5">
                            <Clock size={11} className="text-[#CA7AFF]" />
                            {c.snapshot.timeline}
                          </span>
                          {breakdownImgs.length > 0 && (
                            <span className="text-[#DB84F9]">
                              Before &amp; After
                            </span>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#CA7AFF]/25 bg-gradient-to-br from-[#170034] via-[#0B021B] to-[#04010A] flex flex-col items-center justify-center p-6 text-center">
                        <div className="h-16 w-16 rounded-2xl bg-[#04010A]/75 border border-[#CA7AFF]/35 p-2.5 flex items-center justify-center mb-3">
                          <img
                            src={c.clientLogo}
                            alt={`${c.clientName} logo`}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#CA7AFF]">
                          Case 0{i + 1} · {c.snapshot.timeline}
                        </span>
                        <p className="mt-1 font-display font-bold text-xl text-white">
                          {c.clientName}
                        </p>
                      </div>
                    )}

                    {/* Optional up to 2 Before/After breakdown thumbnails (only shown when project has images) */}
                    {breakdownImgs.length > 0 && (
                      <div
                        className={`grid gap-3 ${
                          breakdownImgs.length > 1 ? "grid-cols-2" : "grid-cols-1"
                        }`}
                      >
                        {breakdownImgs.map((imgSrc, imgIdx) => (
                          <div
                            key={imgIdx}
                            className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#CA7AFF]/20 bg-[#04010A]"
                          >
                            <img
                              src={imgSrc}
                              alt={`${c.clientName} breakdown ${imgIdx + 1}`}
                              loading="lazy"
                              className="h-full w-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-95"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#04010A]/65 to-transparent" />
                            <span className="absolute bottom-2 left-2.5 font-mono text-[9px] tracking-[0.16em] uppercase text-[#FFE3FF]/85">
                              {imgIdx === 0 ? "Before" : "After"}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Story Overview & Metrics */}
                  <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-4">
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-[#CA7AFF]/15 border border-[#CA7AFF]/30 text-[#CA7AFF]">
                          {c.snapshot.industry}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] uppercase text-white/45">
                          <BookOpen size={11} className="text-[#CA7AFF]" />
                          3 min read
                        </span>
                      </div>

                      <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors leading-[1.1]">
                        {c.title}
                      </h2>

                      <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed line-clamp-3">
                        {c.challengeText[0]}
                      </p>

                      {/* Key Metrics Row */}
                      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {c.metrics.map((m, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-2xl bg-[#04010A]/65 border border-[#CA7AFF]/20"
                          >
                            <div className="font-display font-bold text-lg sm:text-xl violet-text-gradient leading-tight">
                              {m.value}
                            </div>
                            <div className="mt-1 text-[10px] font-mono tracking-[0.12em] uppercase text-white/50">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Services chips */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {c.snapshot.services.map((s) => (
                          <span
                            key={s}
                            className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#170034]/75 border border-[#CA7AFF]/20 text-white/75"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#CA7AFF]/20 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono tracking-[0.18em] uppercase text-[#FFE3FF] group-hover:text-[#DB84F9] transition-colors">
                        <Sparkles size={13} className="text-[#CA7AFF]" />
                        Read Full Case Study
                        <ArrowRight
                          size={15}
                          className="transition-transform group-hover:translate-x-1.5"
                        />
                      </span>
                      <span className="text-xs font-mono text-white/40 hidden sm:inline">
                        {c.clientName}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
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
