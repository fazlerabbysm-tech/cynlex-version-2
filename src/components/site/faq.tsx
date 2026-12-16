"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "What services does Cynlex Digital offer?",
    a: "We specialize in four core growth pillars: custom mobile-first Website Development (Next.js, WordPress & Shopify), Meta Ads (Facebook & Instagram), Google Ads (Search, Display, YouTube & Performance Max), and Search Engine Optimization (Technical SEO, Local Dhaka/BD SEO & AI Search / GEO). You can partner with us for a single service or a complete 360° growth package.",
  },
  {
    q: "How much do your packages and services cost?",
    a: "We offer transparent, fixed-price packages with no hidden fees. Launch Starter is ৳25,000 one-time (custom website, foundational SEO & 30-day support), Organic Growth is ৳45,000/month (website redesign & care, full SEO & organic social), and Full-Scale Dominance is ৳85,000/month excl. ad spend (everything in Growth plus Meta Ads, Google Ads & a dedicated project manager). Standalone services and custom quotes are also available after your free audit.",
  },
  {
    q: "Why should we choose Cynlex Digital over other agencies?",
    a: "Backed by 6+ years of marketing experience, 100+ delivered campaigns, and 25+ trusting clients, we focus strictly on revenue-tied outcomes — orders, qualified leads, and ROAS — never vanity metrics. You work directly with senior specialists, get in-house Bengali and English creatives, and benefit from proven playbooks like BD71 Pet Shop's 40%+ sales lift and 32,000+ organic customers driven for BD71Shop.",
  },
  {
    q: "How do we get started, and how soon will we see results?",
    a: "Every project starts with a free 30-minute strategy audit via call, WhatsApp (+880 1792112950), or at our Dhaka office. Once approved, landing pages launch in 1–2 weeks, full websites in 4–8 weeks, and Meta or Google Ads go live within 1–2 weeks — typically generating qualified leads in weeks 2–4. SEO delivers early technical wins in the first month and compounds strongly over 3–6+ months.",
  },
  {
    q: "Do you integrate bKash, Nagad & SSL Commerz and work in Bengali?",
    a: "Yes. Over 80% of Bangladeshi buyers browse on mobile, so we engineer fast, mobile-first websites with bKash, Nagad, SSL Commerz, Cash on Delivery (COD), and international gateways like Stripe. Our in-house team also crafts high-converting ad creatives, landing pages, and SEO content in both Bengali and English.",
  },
  {
    q: "How do you track ROI and report on campaign performance?",
    a: "We set up end-to-end conversion tracking — including Meta Pixel, Conversions API (CAPI), GA4, and phone/WhatsApp lead tracking — so every taka of ad spend is tied to real results. You get a live Looker Studio dashboard, weekly performance updates, and monthly strategy reviews.",
  },
  {
    q: "Where are you located, and do you work with clients outside Dhaka?",
    a: "Our studio is in Mirpur-1, Dhaka, Bangladesh, and we partner with businesses across Dhaka, Chittagong, Sylhet, and nationwide — as well as international brands. We meet in person in Dhaka whenever helpful and collaborate smoothly over WhatsApp, Google Meet, and Zoom for everything else.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative violet-section-dark text-white py-20 sm:py-24 md:py-36 border-t border-[#CA7AFF]/20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-10 sm:mb-12 md:mb-20">
          <span className="font-mono text-[11px] md:text-xs tracking-[0.25em] uppercase text-[#CA7AFF]/80">
            ( 07 ) — Questions
          </span>
          <span className="font-mono text-[11px] md:text-xs tracking-[0.25em] uppercase text-white/45 hidden sm:block">
            Still curious? Write to us.
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left: heading */}
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[11vw] sm:text-[9vw] lg:text-[5.5vw] lg:sticky lg:top-28 break-words"
            >
              Frequent
              <br />
              <span className="font-light italic violet-text-gradient">questions.</span>
            </motion.h2>
          </div>

          {/* Right: accordion */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#CA7AFF]/20">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={i} className="border-b border-[#CA7AFF]/20">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full py-5 sm:py-6 md:py-7 flex items-center gap-3 sm:gap-5 md:gap-6 text-left group cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-[#CA7AFF]/70 tabular-nums shrink-0">
                        0{i + 1}
                      </span>
                      <span className="flex-1 font-display font-semibold text-lg sm:text-xl md:text-2xl tracking-tight text-[#FFFCFF] group-hover:text-[#DB84F9] group-hover:translate-x-1 transition-all duration-300">
                        {f.q}
                      </span>
                      <span
                        className={`shrink-0 h-8 w-8 sm:h-9 sm:w-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "bg-gradient-to-br from-[#8B3DFF] to-[#CA7AFF] border-[#FFE3FF]/50 text-white rotate-45 shadow-[0_0_22px_rgba(168,85,247,0.65)]"
                            : "border-[#CA7AFF]/30 text-white/75 group-hover:border-[#CA7AFF]"
                        }`}
                      >
                        <Plus size={14} strokeWidth={2} className="sm:hidden" />
                        <Plus size={16} strokeWidth={2} className="hidden sm:block" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 sm:pb-7 md:pb-8 pl-8 sm:pl-10 md:pl-12 pr-9 sm:pr-12 md:pr-14 text-base sm:text-lg text-white/78 leading-relaxed max-w-2xl">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Contact nudge — luminous violet glass highlight banner */}
            <div className="mt-10 sm:mt-12 md:mt-16 flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6 md:p-8 rounded-2xl violet-luminous-tile text-white">
              <div>
                <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-[#FFE3FF]/80">
                  Didn&apos;t find it?
                </p>
                <p className="mt-2 font-display font-bold text-lg sm:text-xl md:text-2xl tracking-tight text-[#FFFCFF]">
                  Write to us directly.
                </p>
              </div>
              <a
                href="mailto:info@cynlex.com"
                className="inline-flex items-center gap-2 bg-[#04010A]/70 border border-[#FFE3FF]/40 hover:bg-[#FFFCFF] hover:text-[#04010A] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 backdrop-blur-md"
              >
                info@cynlex.com →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
