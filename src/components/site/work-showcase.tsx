"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getCaseStudyUrlByPortfolioSlug } from "@/data/portfolio";

type CardVariant = "photo" | "dark" | "violet" | "pearl";

interface ShowcaseCard {
  slug: string;
  tag: string;
  title: string;
  metric: string;
  variant: CardVariant;
  image?: string;
  tall?: boolean;
}

const col1: ShowcaseCard[] = [
  {
    slug: "bd71-pet-shop",
    tag: "WEB + SEO",
    title: "BD71 PET SHOP",
    metric: "+40% Sales Lift",
    variant: "pearl",
    tall: false,
  },
  {
    slug: "zyro-fashion",
    tag: "META ADS",
    title: "ZYRO FASHION",
    metric: "Ongoing Monthly Orders",
    variant: "dark",
    tall: true,
  },
  {
    slug: "zaara-beauty-lounge",
    tag: "WEB DESIGN",
    title: "ZAARA'S BEAUTY",
    metric: "Live Booking Store",
    variant: "photo",
    image: "/images/portfolio-maison-7.jpg",
    tall: true,
  },
];

const col2: ShowcaseCard[] = [
  {
    slug: "bd71shop",
    tag: "E-COMMERCE",
    title: "BD71SHOP STORE",
    metric: "Built From Scratch",
    variant: "photo",
    image: "/images/portfolio-agency-1.jpg",
    tall: false,
  },
  {
    slug: "bd71shop-seo",
    tag: "ORGANIC SEO",
    title: "32K+ ORGANIC CUSTOMERS",
    metric: "16 Months Growth",
    variant: "pearl",
    tall: true,
  },
  {
    slug: "kiddo-need",
    tag: "VIDEO + SOCIAL",
    title: "KIDDO NEED 36K+",
    metric: "+220% Engagement",
    variant: "violet",
    tall: true,
  },
];

const col3: ShowcaseCard[] = [
  {
    slug: "shoe-brand",
    tag: "PAID MEDIA",
    title: "FOOTWEAR SCALING",
    metric: "Profitable ROAS",
    variant: "photo",
    image: "/images/portfolio-maison-4.jpg",
    tall: true,
  },
  {
    slug: "dailyneed",
    tag: "MAINTENANCE",
    title: "DAILYNEED CARE",
    metric: "99.9% Uptime",
    variant: "pearl",
    tall: true,
  },
  {
    slug: "slimzenbd",
    tag: "META ADS",
    title: "SLIMZENBD",
    metric: "Intent-Driven Leads",
    variant: "dark",
    tall: false,
  },
];

interface Props {
  onWorkClick?: (slug: string) => void;
}

export default function WorkShowcase({ onWorkClick }: Props) {
  const openContact = () =>
    window.dispatchEvent(new CustomEvent("open-contact-modal"));

  return (
    <section
      id="work"
      className="relative violet-section-dark text-white py-16 sm:py-20 md:py-24 overflow-hidden border-t border-[#CA7AFF]/20"
    >
      {/* Ambient right-side violet glow */}
      <div
        className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 h-[540px] w-[540px] rounded-full blur-[150px] opacity-30"
        style={{
          background: "radial-gradient(circle, #A855F7 0%, #572F88 48%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1520px] px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN: Editorial Headline + Copy + Dual Pill CTAs */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#CA7AFF] mb-4"
            >
              ( 05 ) — Selected Work
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.98] text-4xl sm:text-5xl md:text-[52px] xl:text-[58px] text-[#FFFCFF]"
            >
              What We <span className="violet-text-gradient">Achieved</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-base sm:text-lg text-white/70 leading-relaxed max-w-md"
            >
              Websites, SEO engines, Meta Ads, and brand systems delivered for Bangladeshi
              e-commerce and service brands — from{" "}
              <strong className="font-semibold text-[#FFFCFF]">40%+ sales lifts</strong> to{" "}
              <strong className="font-semibold text-[#FFFCFF]">32,000+ organic customers</strong>.
            </motion.p>

            {/* Dual Pill Action Row — matching reference */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold violet-btn-primary"
              >
                View Case Studies
              </Link>

              <button
                type="button"
                onClick={openContact}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-[#CA7AFF]/35 bg-[#120524]/75 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all duration-300 cursor-pointer backdrop-blur-md"
              >
                <span>Book a Call</span>
                <ArrowUpRight
                  size={16}
                  className="text-[#CA7AFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: 3-Column Vertical Staggered Auto-Scrolling Card Wall */}
          <div className="lg:col-span-7">
            <div className="relative h-[540px] sm:h-[620px] md:h-[680px] overflow-hidden">
              {/* Top & Bottom Obsidian Fade Masks */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#04010A] via-[#04010A]/75 to-transparent z-20" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#04010A] via-[#04010A]/75 to-transparent z-20" />

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 h-full">
                {/* Column 1 (Left) — scrolls UP seamlessly */}
                <div className="overflow-hidden">
                  <div className="flex flex-col marquee-track-up hover:[animation-play-state:paused]">
                    <div className="flex flex-col gap-4 pb-4">
                      {col1.map((card, i) => (
                        <BentoWorkCard key={`c1-a-${i}`} card={card} onClick={onWorkClick} />
                      ))}
                    </div>
                    <div className="flex flex-col gap-4 pb-4" aria-hidden="true">
                      {col1.map((card, i) => (
                        <BentoWorkCard key={`c1-b-${i}`} card={card} onClick={onWorkClick} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Column 2 (Middle) — scrolls DOWN seamlessly */}
                <div className="overflow-hidden">
                  <div className="flex flex-col marquee-track-down hover:[animation-play-state:paused]">
                    <div className="flex flex-col gap-4 pb-4">
                      {col2.map((card, i) => (
                        <BentoWorkCard key={`c2-a-${i}`} card={card} onClick={onWorkClick} />
                      ))}
                    </div>
                    <div className="flex flex-col gap-4 pb-4" aria-hidden="true">
                      {col2.map((card, i) => (
                        <BentoWorkCard key={`c2-b-${i}`} card={card} onClick={onWorkClick} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Column 3 (Right) — scrolls UP seamlessly */}
                <div className="hidden sm:block overflow-hidden">
                  <div
                    className="flex flex-col marquee-track-up hover:[animation-play-state:paused]"
                    style={{ animationDuration: "40s" }}
                  >
                    <div className="flex flex-col gap-4 pb-4">
                      {col3.map((card, i) => (
                        <BentoWorkCard key={`c3-a-${i}`} card={card} onClick={onWorkClick} />
                      ))}
                    </div>
                    <div className="flex flex-col gap-4 pb-4" aria-hidden="true">
                      {col3.map((card, i) => (
                        <BentoWorkCard key={`c3-b-${i}`} card={card} onClick={onWorkClick} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BentoWorkCard({
  card,
  onClick,
}: {
  card: ShowcaseCard;
  onClick?: (slug: string) => void;
}) {
  const heightClass = card.tall ? "h-[280px] sm:h-[310px]" : "h-[215px] sm:h-[235px]";

  const content = (
    <div
      className={`group relative w-full ${heightClass} rounded-[24px] overflow-hidden transition-all duration-400 hover:-translate-y-1 ${
        card.variant === "pearl"
          ? "bg-gradient-to-b from-[#F5F0FF] to-[#E6DAFB] text-[#090214] border border-white/60 shadow-[0_12px_32px_rgba(4,1,10,0.45)] hover:shadow-[0_0_36px_rgba(202,122,255,0.4)]"
          : card.variant === "violet"
          ? "bg-gradient-to-br from-[#8B3DFF] via-[#A855F7] to-[#DB84F9] text-[#FFFCFF] border border-[#FFE3FF]/45 shadow-[0_14px_38px_rgba(168,85,247,0.42)] hover:shadow-[0_0_48px_rgba(202,122,255,0.65)]"
          : card.variant === "dark"
          ? "bg-gradient-to-b from-[#1A0B33] to-[#0D041C] text-[#FFFCFF] border border-[#CA7AFF]/28 shadow-[0_14px_34px_rgba(4,1,10,0.65)] hover:border-[#DB84F9]/70"
          : "bg-[#0D041C] text-[#FFFCFF] border border-[#CA7AFF]/30 shadow-[0_14px_34px_rgba(4,1,10,0.65)] hover:border-[#DB84F9]/70"
      }`}
    >
      {/* Photo background for photo cards */}
      {card.variant === "photo" && card.image && (
        <>
          <img
            src={card.image}
            alt={card.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-108 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04010A]/90 via-[#170034]/25 to-transparent" />
        </>
      )}

      {/* Subtle violet gloss sheen on non-photo cards */}
      {card.variant !== "photo" && (
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
            card.variant === "pearl" ? "via-white" : "via-[#FFE3FF]/55"
          } to-transparent`}
        />
      )}

      {/* Card Inner Layout: Top-Left Tag + Bottom-Left Bold Title */}
      <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase ${
              card.variant === "pearl"
                ? "text-[#4C1D95]/75 font-semibold"
                : card.variant === "violet"
                ? "text-[#FFE3FF]/90"
                : "text-[#CA7AFF]"
            }`}
          >
            {card.tag}
          </span>
          <ArrowUpRight
            size={15}
            className={`opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ${
              card.variant === "pearl" ? "text-[#4C1D95]" : "text-[#FFE3FF]"
            }`}
          />
        </div>

        <div>
          <p
            className={`font-mono text-[11px] tracking-wide mb-1.5 ${
              card.variant === "pearl"
                ? "text-[#4C1D95]/70"
                : card.variant === "violet"
                ? "text-white/85"
                : "text-white/60"
            }`}
          >
            {card.metric}
          </p>
          <h3
            className={`font-display font-bold uppercase tracking-[-0.02em] leading-[1.02] text-lg sm:text-xl ${
              card.variant === "pearl" ? "text-[#0B021A]" : "text-[#FFFCFF]"
            }`}
          >
            {card.title}
          </h3>
        </div>
      </div>
    </div>
  );

  const caseStudyUrl = getCaseStudyUrlByPortfolioSlug(card.slug);

  if (onClick) {
    return (
      <button
        type="button"
        onClick={() => onClick(card.slug)}
        className="w-full text-left cursor-pointer block"
      >
        {content}
      </button>
    );
  }

  if (caseStudyUrl) {
    return (
      <Link href={caseStudyUrl} className="w-full block">
        {content}
      </Link>
    );
  }

  return (
    <Link href="/portfolio" className="w-full block">
      {content}
    </Link>
  );
}
