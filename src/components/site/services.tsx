"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    no: "01",
    slug: "web-development",
    title: "Website Development",
    desc: "Fast, mobile-first websites engineered for conversion. Built with Next.js, optimized for Bangladesh's mobile-first audience. bKash/Nagad integration available.",
    image: "/images/svc-ecommerce.jpg",
  },
  {
    no: "02",
    slug: "meta-ads",
    title: "Meta Ads",
    desc: "Facebook & Instagram ad campaigns with detailed audience targeting, scroll-stopping creatives, and continuous optimization. Turn ad spend into revenue.",
    image: "/images/svc-color.jpg",
  },
  {
    no: "03",
    slug: "google-ads",
    title: "Google Ads",
    desc: "Search, Display, YouTube, and Performance Max campaigns optimized strictly for revenue. Capture Bangladeshi buyers at the moment of intent.",
    image: "/images/svc-cgi.jpg",
  },
  {
    no: "04",
    slug: "seo",
    title: "Search Engine Optimization",
    desc: "Technical SEO, content optimization, and local SEO that put your business where Bangladeshi customers are searching. 53% of traffic comes from organic search.",
    image: "/images/svc-whitelabel.jpg",
  },
];

interface Props {
  onServiceClick?: (slug: string) => void;
}

export default function Services({ onServiceClick }: Props) {
  const loop = [...services, ...services];

  return (
    <section
      id="services"
      className="relative violet-section-dark text-white py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden border-t border-[#CA7AFF]/20"
    >
      {/* Header */}
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 mb-8 sm:mb-10 md:mb-12">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <span className="font-mono text-[10px] sm:text-[11px] md:text-xs tracking-[0.25em] uppercase text-[#CA7AFF]/80">
            ( 04 ) — Capabilities
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] md:text-xs tracking-[0.25em] uppercase text-white/45 hidden sm:block">
            Click a service to explore · Auto-rotating
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[11vw] sm:text-[9vw] lg:text-[4.5vw] break-words"
        >
          What can we
          <br />
          <span className="font-light italic violet-text-gradient">help you with?</span>
        </motion.h2>
      </div>

      {/* Auto-rotating service cards marquee */}
      <div className="marquee-pause relative">
        <div className="flex w-max marquee-track-left-slow">
          {loop.map((s, i) => (
            <ServiceCard
              key={i}
              service={s}
              total={services.length}
              onClick={onServiceClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  total,
  onClick,
}: {
  service: (typeof services)[number];
  total: number;
  onClick?: (slug: string) => void;
}) {
  const padTotal = String(total).padStart(2, "0");

  if (!onClick) {
    return (
      <Link
        href={`/services/${service.slug}`}
        className="group relative shrink-0 w-[78vw] sm:w-[360px] md:w-[400px] mx-2 sm:mx-3 md:mx-4 cursor-pointer block"
      >
        <ServiceCardContent service={service} padTotal={padTotal} />
      </Link>
    );
  }

  return (
    <article
      className="group relative shrink-0 w-[78vw] sm:w-[360px] md:w-[400px] mx-2 sm:mx-3 md:mx-4 cursor-pointer"
      onClick={() => onClick?.(service.slug)}
    >
      <ServiceCardContent service={service} padTotal={padTotal} />
    </article>
  );
}

function ServiceCardContent({
  service,
  padTotal,
}: {
  service: (typeof services)[number];
  padTotal: string;
}) {
  return (
    <div className="relative aspect-[5/6] overflow-hidden bg-[#0A0216] rounded-2xl border border-[#CA7AFF]/25 backdrop-blur-md transition-all duration-500 group-hover:border-[#DB84F9]/65 group-hover:shadow-[0_0_50px_rgba(168,85,247,0.32)]">
      {/* Top-edge specular rim highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/60 to-transparent z-20" />

      {/* Image */}
      <img
        src={service.image}
        alt={service.title}
        loading="eager"
        className="h-full w-full object-cover opacity-65 transition-all duration-[1.2s] ease-out group-hover:scale-110 group-hover:opacity-85"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
        }}
      />

      {/* Deep obsidian-violet glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#04010A] via-[#170034]/65 to-[#04010A]/25 backdrop-blur-[1.5px]" />

      {/* Luminous lavender hover bloom */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-[#A855F7]/25 via-[#CA7AFF]/10 to-transparent" />

      {/* Number badge */}
      <div className="absolute top-4 sm:top-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between z-10">
        <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-[#FFE3FF] bg-[#170034]/75 backdrop-blur-md px-3 py-1 rounded-full border border-[#CA7AFF]/35">
          {service.no} / {padTotal}
        </span>
        <span className="h-2 w-2 rounded-full bg-[#DB84F9] group-hover:scale-150 transition-transform duration-300 shadow-[0_0_12px_rgba(219,132,249,0.9)]" />
      </div>

      {/* Title + Explore */}
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-7 text-white z-10">
        <h3 className="font-display font-bold text-xl sm:text-2xl md:text-3xl tracking-tight leading-[1.05] group-hover:text-[#DB84F9] transition-colors duration-300">
          {service.title}
        </h3>
        <div className="mt-3 sm:mt-4 inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase text-white/55 group-hover:text-[#FFE3FF] transition-colors duration-300">
          <span>Explore</span>
          <ArrowRight
            size={12}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </div>
  );
}
