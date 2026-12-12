"use client";

import { motion } from "framer-motion";
import { Play, Star } from "lucide-react";

const testimonials = [
  {
    name: "BD71 Pet Shop",
    role: "E-commerce / Pet Food",
    quote:
      "We redesigned their entire website from scratch — and the results spoke for themselves. BD71 Pet Shop saw a 40%+ increase in sales within months of launching.",
    author: "Cynlex Team",
    rating: 5,
    videoUrl: "",
  },
  {
    name: "BD71Shop",
    role: "E-commerce / Digital Products",
    quote:
      "In just 16 months, we brought them over 32,000 organic customers — turning search traffic into consistent revenue. SEO is now their primary acquisition channel.",
    author: "Cynlex Team",
    rating: 5,
    videoUrl: "",
  },
  {
    name: "Zyro Fashion",
    role: "Fashion / E-commerce",
    quote:
      "We took over their Facebook Ads with detailed audience targeting and scroll-stopping creatives. Ongoing monthly orders driven by profitable ad spend.",
    author: "Cynlex Team",
    rating: 5,
    videoUrl: "",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative violet-section-dark py-16 md:py-24 border-t border-[#CA7AFF]/20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10">
        {/* Header */}
        <div className="mb-8 sm:mb-10 md:mb-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <span className="font-mono text-[10px] sm:text-[11px] md:text-xs tracking-[0.25em] uppercase text-[#CA7AFF]/80">
              ( 06 ) — Client Reviews
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] md:text-xs tracking-[0.25em] uppercase text-white/45 hidden sm:block">
              Real video reviews from our clients
            </span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[11vw] sm:text-[9vw] lg:text-[4.5vw] break-words"
          >
            What our clients
            <br />
            <span className="font-light italic violet-text-gradient">say about us</span>
          </motion.h2>
        </div>

        {/* Testimonial cards with luminous frosted glass tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl violet-glass-card"
            >
              {/* Top-edge specular rim */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/60 to-transparent z-20" />

              {/* Video review showcase area */}
              <div className="relative h-1/2 overflow-hidden bg-gradient-to-br from-[#170034] via-[#2B0C59]/80 to-[#090216] flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-60 blur-2xl pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at center, #CA7AFF 0%, #572F88 45%, transparent 72%)",
                  }}
                />
                {t.videoUrl ? (
                  <video src={t.videoUrl} controls className="relative w-full h-full object-cover" />
                ) : (
                  <div className="relative flex flex-col items-center gap-3 text-center p-6">
                    {/* Luminous frosted violet glass tile inspired by brand identity */}
                    <div className="h-16 w-16 rounded-2xl violet-luminous-tile flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Play size={22} className="text-[#FFFCFF] ml-0.5 drop-shadow-[0_0_12px_rgba(255,252,255,0.7)]" fill="currentColor" />
                    </div>
                    <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#FFE3FF]/65">
                      Video review coming soon
                    </p>
                  </div>
                )}
                {/* Rating badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-[#0A0216]/75 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#CA7AFF]/30">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} size={10} className="text-[#DB84F9]" fill="currentColor" />
                  ))}
                </div>
              </div>

              {/* Quote section */}
              <div className="relative h-1/2 p-5 sm:p-6 md:p-7 flex flex-col justify-between">
                <div>
                  <span className="absolute top-3 left-5 font-display font-bold text-5xl leading-none text-[#CA7AFF]/45 select-none">
                    &ldquo;
                  </span>
                  <p className="mt-4 text-sm md:text-base text-white/75 leading-relaxed italic pl-6">
                    {t.quote}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#CA7AFF]/20">
                  <p className="font-display font-bold text-base text-[#FFFCFF]">{t.name}</p>
                  <p className="mt-0.5 text-[10px] font-mono tracking-[0.2em] uppercase text-[#CA7AFF]">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 text-xs font-mono tracking-[0.2em] uppercase text-white/40 text-center"
        >
          Real video reviews will be added soon — placeholder shown above
        </motion.p>
      </div>
    </section>
  );
}
