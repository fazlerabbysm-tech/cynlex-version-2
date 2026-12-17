"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getCaseStudyUrlByPortfolioSlug, type LogoPresentation } from "@/data/portfolio";

type CardVariant = "dark" | "violet" | "pearl";

interface ShowcaseCard {
  slug: string;
  tag: string;
  title: string;
  industry: string;
  logo: string;
  logoStyle: LogoPresentation;
  variant: CardVariant;
  tall?: boolean;
}

const col1: ShowcaseCard[] = [
  {
    slug: "bd71-pet-shop",
    tag: "WEB + SEO",
    title: "BD71 PET SHOP",
    industry: "E-commerce · Pet Food",
    logo: "/images/clients/bd71-pet.png",
    logoStyle: "light-plaque",
    variant: "pearl",
    tall: false,
  },
  {
    slug: "zyro-fashion",
    tag: "META ADS",
    title: "ZYRO FASHION",
    industry: "Fashion · E-commerce",
    logo: "/images/clients/zyro-fashion.webp",
    logoStyle: "dark-frame",
    variant: "dark",
    tall: true,
  },
  {
    slug: "zaara-beauty-lounge",
    tag: "WEB + SEO",
    title: "ZAARA'S BEAUTY",
    industry: "Beauty & Fitness",
    logo: "/images/clients/zaara-beauty.jpg",
    logoStyle: "dark-frame",
    variant: "violet",
    tall: true,
  },
  {
    slug: "dailyneed",
    tag: "WEB + MARKETING",
    title: "DAILY NEED",
    industry: "Daily Essentials",
    logo: "/images/clients/dailyneed.png",
    logoStyle: "light-plaque",
    variant: "dark",
    tall: false,
  },
];

const col2: ShowcaseCard[] = [
  {
    slug: "bd71shop",
    tag: "WEB + SEO",
    title: "BD71SHOP",
    industry: "Digital Products",
    logo: "/images/clients/bd71shop.png",
    logoStyle: "dark-frame",
    variant: "violet",
    tall: false,
  },
  {
    slug: "t-haven-bd",
    tag: "META ADS",
    title: "T-HAVEN BD",
    industry: "Kitchen & Lifestyle",
    logo: "/images/clients/t-haven-bd.jpg",
    logoStyle: "light-circle",
    variant: "pearl",
    tall: true,
  },
  {
    slug: "kiddo-need",
    tag: "DESIGN + VIDEO",
    title: "KIDDO NEED",
    industry: "Baby Products",
    logo: "/images/clients/kiddo-need.png",
    logoStyle: "light-plaque",
    variant: "dark",
    tall: true,
  },
  {
    slug: "slimzenbd",
    tag: "META ADS",
    title: "SLIMZEN",
    industry: "Health & Wellness",
    logo: "/images/clients/slimzen.jpg",
    logoStyle: "light-circle",
    variant: "pearl",
    tall: false,
  },
  {
    slug: "cyos",
    tag: "WEB DESIGN + META ADS",
    title: "CYOS",
    industry: "Lifestyle Platform",
    logo: "/images/clients/cyos.png",
    logoStyle: "full-bleed",
    variant: "violet",
    tall: true,
  },
];

const col3: ShowcaseCard[] = [
  {
    slug: "alrakib",
    tag: "WEB + META ADS",
    title: "ALRAKIB.COM",
    industry: "E-commerce · Retail",
    logo: "/images/clients/alrakib.png",
    logoStyle: "dark-frame",
    variant: "dark",
    tall: true,
  },
  {
    slug: "rimelle-footwear",
    tag: "META ADS",
    title: "RIMELLE FOOTWEAR",
    industry: "Footwear & Fashion",
    logo: "/images/clients/rimelle-footwear.jpg",
    logoStyle: "dark-circle",
    variant: "violet",
    tall: true,
  },
  {
    slug: "bdtreat",
    tag: "WEB DEVELOPMENT",
    title: "BDTREAT",
    industry: "Gifting & Treats",
    logo: "/images/clients/bdtreat.jpg",
    logoStyle: "light-circle",
    variant: "pearl",
    tall: false,
  },
  {
    slug: "bdgiftora",
    tag: "WEB DEVELOPMENT",
    title: "BDGIFTORA",
    industry: "Online Gifting",
    logo: "/images/clients/bdgiftora.jpg",
    logoStyle: "light-circle",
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
      className="relative violet-section-dark text-white pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-10 md:pb-12 overflow-hidden border-t border-[#CA7AFF]/20"
    >
      {/* Ambient right-side violet glow */}
      <div
        className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 h-[540px] w-[540px] rounded-full blur-[150px] opacity-30"
        style={{
          background: "radial-gradient(circle, #A855F7 0%, #572F88 48%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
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

            {/* Dual Pill Action Row */}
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

          {/* RIGHT COLUMN: 3-Column Vertical Staggered Auto-Scrolling Client Logo Wall */}
          <div className="lg:col-span-7">
            <div className="relative h-[560px] sm:h-[640px] md:h-[700px] overflow-hidden">
              {/* Balanced Top & Bottom Edge Fade Masks */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#04010A] via-[#04010A]/55 to-transparent z-20" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#04010A] via-[#04010A]/55 to-transparent z-20" />

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 h-full">
                {/* Column 1 (Left) — scrolls UP seamlessly */}
                <div className="overflow-hidden">
                  <div className="flex flex-col marquee-track-up hover:[animation-play-state:paused]">
                    <div className="flex flex-col gap-4 pb-4">
                      {col1.map((card, i) => (
                        <BentoWorkCard key={`c1-a-${i}`} card={card} onClick={onWorkClick} />
                      ))}
                    </div>
                    <div className="flex flex-col gap-4 pb-4" aria-hidden="true" inert>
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
                    <div className="flex flex-col gap-4 pb-4" aria-hidden="true" inert>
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
                    style={{ animationDuration: "42s" }}
                  >
                    <div className="flex flex-col gap-4 pb-4">
                      {col3.map((card, i) => (
                        <BentoWorkCard key={`c3-a-${i}`} card={card} onClick={onWorkClick} />
                      ))}
                    </div>
                    <div className="flex flex-col gap-4 pb-4" aria-hidden="true" inert>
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

function BrandLogoMedallion({ card }: { card: ShowcaseCard }) {
  const isTall = Boolean(card.tall);

  if (card.logoStyle === "light-circle") {
    return (
      <div
        className={`${
          isTall ? "h-26 w-26 sm:h-28 sm:w-28" : "h-22 w-22 sm:h-24 sm:w-24"
        } rounded-full bg-[#FFFCFF] p-1.5 flex items-center justify-center overflow-hidden border border-[#FFE3FF]/90 shadow-[0_12px_28px_rgba(4,1,10,0.45),0_0_24px_rgba(202,122,255,0.3)] transition-transform duration-500 group-hover:scale-108`}
      >
        <img
          src={card.logo}
          alt={`${card.title} logo`}
          loading="lazy"
          className="h-full w-full object-contain rounded-full"
        />
      </div>
    );
  }

  if (card.logoStyle === "dark-circle") {
    return (
      <div
        className={`${
          isTall ? "h-26 w-26 sm:h-28 sm:w-28" : "h-22 w-22 sm:h-24 sm:w-24"
        } rounded-full bg-[#09070C] p-1 flex items-center justify-center overflow-hidden border border-[#FFE3FF]/45 shadow-[0_14px_32px_rgba(4,1,10,0.65),0_0_24px_rgba(168,85,247,0.35)] transition-transform duration-500 group-hover:scale-108`}
      >
        <img
          src={card.logo}
          alt={`${card.title} logo`}
          loading="lazy"
          className="h-full w-full object-cover rounded-full"
        />
      </div>
    );
  }

  if (card.logoStyle === "light-plaque") {
    return (
      <div
        className={`${
          isTall ? "h-20 px-4 py-2.5 max-w-[84%]" : "h-18 px-3.5 py-2 max-w-[86%]"
        } rounded-2xl bg-[#FFFCFF] flex items-center justify-center overflow-hidden border border-[#FFE3FF]/90 shadow-[0_12px_28px_rgba(4,1,10,0.4),0_0_22px_rgba(202,122,255,0.28)] transition-transform duration-500 group-hover:scale-106`}
      >
        <img
          src={card.logo}
          alt={`${card.title} logo`}
          loading="lazy"
          className="max-h-full max-w-full object-contain"
        />
      </div>
    );
  }

  if (card.logoStyle === "full-bleed") {
    return (
      <div
        className={`${
          isTall ? "h-24 w-36 max-w-[88%]" : "h-20 w-32 max-w-[88%]"
        } rounded-2xl overflow-hidden border border-[#CA7AFF]/45 shadow-[0_14px_34px_rgba(4,1,10,0.72),0_0_24px_rgba(168,85,247,0.32)] transition-transform duration-500 group-hover:scale-106`}
      >
        <img
          src={card.logo}
          alt={`${card.title} logo`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${
        isTall ? "h-22 px-4 py-3 max-w-[84%]" : "h-20 px-3.5 py-2.5 max-w-[86%]"
      } rounded-2xl bg-[#05010B]/92 flex items-center justify-center overflow-hidden border border-[#CA7AFF]/40 shadow-[0_14px_34px_rgba(4,1,10,0.72),0_0_24px_rgba(168,85,247,0.32)] transition-transform duration-500 group-hover:scale-106`}
    >
      <img
        src={card.logo}
        alt={`${card.title} logo`}
        loading="lazy"
        className="max-h-full max-w-full object-contain"
      />
    </div>
  );
}

function BentoWorkCard({
  card,
  onClick,
}: {
  card: ShowcaseCard;
  onClick?: (slug: string) => void;
}) {
  const heightClass = card.tall ? "h-[285px] sm:h-[315px]" : "h-[235px] sm:h-[255px]";

  const content = (
    <div
      className={`group relative w-full ${heightClass} rounded-[24px] overflow-hidden transition-all duration-400 hover:-translate-y-1 ${
        card.variant === "pearl"
          ? "bg-gradient-to-b from-[#F7F1FF] via-[#ECE0FD] to-[#DEC9FB] text-[#090214] border border-white/75 shadow-[0_12px_32px_rgba(4,1,10,0.45)] hover:shadow-[0_0_36px_rgba(202,122,255,0.45)]"
          : card.variant === "violet"
          ? "bg-gradient-to-br from-[#6D28D9] via-[#9333EA] to-[#CA7AFF] text-[#FFFCFF] border border-[#FFE3FF]/45 shadow-[0_14px_38px_rgba(168,85,247,0.42)] hover:shadow-[0_0_48px_rgba(202,122,255,0.65)]"
          : "bg-gradient-to-br from-[#1C093A] via-[#100424] to-[#070112] text-[#FFFCFF] border border-[#CA7AFF]/30 shadow-[0_14px_34px_rgba(4,1,10,0.65)] hover:border-[#DB84F9]/70"
      }`}
    >
      {/* Brand-color ambient radial glow + subtle geometric halo behind logo */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-44 w-44 rounded-full blur-[50px] opacity-55 transition-opacity duration-500 group-hover:opacity-85"
        style={{
          background:
            card.variant === "pearl"
              ? "radial-gradient(circle, rgba(168, 85, 247, 0.35) 0%, transparent 72%)"
              : card.variant === "violet"
              ? "radial-gradient(circle, rgba(255, 227, 255, 0.42) 0%, transparent 72%)"
              : "radial-gradient(circle, rgba(202, 122, 255, 0.42) 0%, rgba(87, 47, 136, 0.25) 55%, transparent 75%)",
        }}
      />
      <div
        className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-40 w-40 rounded-full border border-dashed ${
          card.variant === "pearl"
            ? "border-[#7C3AED]/20"
            : card.variant === "violet"
            ? "border-white/25"
            : "border-[#CA7AFF]/18"
        }`}
      />

      {/* Specular top rim */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
          card.variant === "pearl" ? "via-white" : "via-[#FFE3FF]/60"
        } to-transparent`}
      />

      {/* Card Inner Layout: Top Tag · Centered Brand Logo · Bottom Industry + Brand Name */}
      <div className="relative z-10 h-full p-4 sm:p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase ${
              card.variant === "pearl"
                ? "text-[#4C1D95]/80 font-semibold"
                : card.variant === "violet"
                ? "text-[#FFE3FF]/95"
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

        {/* Centered Client Logo inside Brand-Harmonized Medallion */}
        <div className="flex-1 flex items-center justify-center py-2">
          <BrandLogoMedallion card={card} />
        </div>

        <div>
          <p
            className={`font-mono text-[10px] sm:text-[11px] tracking-wide mb-1 truncate ${
              card.variant === "pearl"
                ? "text-[#4C1D95]/75"
                : card.variant === "violet"
                ? "text-white/85"
                : "text-white/60"
            }`}
          >
            {card.industry}
          </p>
          <h3
            className={`font-display font-bold uppercase tracking-[-0.02em] leading-[1.04] text-base sm:text-lg truncate ${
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
