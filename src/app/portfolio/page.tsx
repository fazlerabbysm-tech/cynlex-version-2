"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";
import { portfolioDetails } from "@/data/portfolio";

export default function PortfolioIndexPage() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative min-h-[50vh] flex items-end overflow-hidden bg-[#04010A] text-white pt-24 md:pt-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#04010A] via-[#170034]/90 to-[#7D53C3]/40" />
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #CA7AFF 0%, transparent 70%)" }}
        />
        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-6 md:px-10 py-16 md:py-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-[#CA7AFF] mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#CA7AFF]" />
            Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[10vw] md:text-[7vw] lg:text-[5.5vw] break-words max-w-4xl"
          >
            Selected <span className="text-[#CA7AFF] italic font-light">work</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-white/70 leading-relaxed max-w-2xl"
          >
            A selection of projects we&apos;ve shipped for Bangladeshi businesses. From e-commerce
            stores to Meta Ads campaigns to SEO programs.
          </motion.p>
        </div>
      </section>

      {/* PORTFOLIO GRID */}
      <section className="bg-[#0D031E] py-20 md:py-32 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {portfolioDetails.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <Link href={`/portfolio/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#170034] rounded-xl border border-[#CA7AFF]/20 mb-4 group-hover:border-[#CA7AFF] transition-colors duration-500">
                    <img
                      src={p.heroImage}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04010A] via-[#04010A]/40 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#CA7AFF] bg-[#04010A]/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#CA7AFF]/20">
                        {p.no} / {String(portfolioDetails.length).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-white/70 bg-[#04010A]/60 backdrop-blur-md px-3 py-1 rounded-full border border-[#CA7AFF]/20">
                        {p.year}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight text-white group-hover:text-[#CA7AFF] transition-colors">
                        {p.title}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] tracking-[0.2em] uppercase text-white/60">
                        {p.services.join(" · ")}
                      </p>
                    </div>
                  </div>
                  <div className="px-1">
                    <p className="text-sm text-white/60 leading-relaxed">{p.subtitle}</p>
                    <div className="mt-3 inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-[#CA7AFF]">
                      <span>View Project</span>
                      <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#04010A] py-20 md:py-32 relative overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #CA7AFF 0%, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-[800px] px-6 md:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl"
          >
            Want to be our <span className="text-[#CA7AFF] italic font-light">next success story?</span>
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
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary"
            >
              <span className="text-sm font-medium tracking-wide uppercase">Free Consultation</span>
              <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors">
                <ArrowUpRight size={16} />
              </span>
            </button>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
