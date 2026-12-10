"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import { caseStudyDetails } from "@/data/caseStudies";

export default function CaseStudiesIndexPage() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative min-h-[50vh] flex items-end overflow-hidden bg-[#0A1424] text-white pt-24 md:pt-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A1424] via-[#152238] to-[#1A8C81]/40" />
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #2EC4B6 0%, transparent 70%)" }}
        />
        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-6 md:px-10 py-16 md:py-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-[#2EC4B6] mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#2EC4B6]" />
            Case Studies
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[10vw] md:text-[7vw] lg:text-[5.5vw] break-words max-w-4xl"
          >
            Real businesses. Real numbers. <span className="text-[#2EC4B6] italic font-light">Real growth.</span>
          </motion.h1>
        </div>
      </section>

      {/* CASE STUDIES GRID */}
      <section className="bg-[#152238] py-20 md:py-32 border-b border-[rgba(46, 196, 182, 0.15)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {caseStudyDetails.map((c, i) => (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <Link
                  href={`/case-studies/${c.slug}`}
                  className="group block p-6 md:p-8 border border-[rgba(46, 196, 182, 0.15)] hover:border-[#2EC4B6] hover:bg-[#2EC4B6]/5 transition-all duration-500 rounded-2xl h-full"
                >
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#2EC4B6]">
                    {c.snapshot.industry}
                  </span>
                  <h3 className="mt-4 font-display font-bold text-2xl md:text-3xl tracking-tight text-white group-hover:text-[#2EC4B6] transition-colors">
                    {c.clientName}
                  </h3>
                  <p className="mt-2 text-sm text-white/55">{c.title}</p>

                  {/* Key metric */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    {c.metrics.slice(0, 2).map((m, idx) => (
                      <div key={idx}>
                        <div className="font-display font-bold text-2xl md:text-3xl tracking-tight text-[#2EC4B6]">
                          {m.value}
                        </div>
                        <div className="mt-1 text-[10px] font-mono tracking-[0.2em] uppercase text-white/50">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-[#2EC4B6]">
                    <span>Read Case Study</span>
                    <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A1424] py-20 md:py-32 relative overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #2EC4B6 0%, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-[800px] px-6 md:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl"
          >
            Want results like <span className="text-[#2EC4B6] italic font-light">these?</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10"
          >
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
              className="group inline-flex items-center gap-3 bg-[#2EC4B6] text-black pl-6 pr-2 py-2 rounded-full hover:bg-transparent hover:text-[#2EC4B6] border border-[#2EC4B6] transition-colors duration-300"
            >
              <span className="text-sm font-medium tracking-wide uppercase">Free Consultation</span>
              <span className="h-10 w-10 rounded-full bg-black text-[#2EC4B6] flex items-center justify-center group-hover:bg-[#2EC4B6] group-hover:text-black transition-colors">
                <ArrowUpRight size={16} />
              </span>
            </button>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
