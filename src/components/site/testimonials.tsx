"use client";

import { motion } from "framer-motion";
import { Play, Star, ArrowRight } from "lucide-react";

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
    <section id="testimonials" className="bg-[#152238] py-16 md:py-24 border-t border-[rgba(46, 196, 182, 0.15)]">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10">
        {/* Header */}
        <div className="mb-8 sm:mb-10 md:mb-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <span className="font-mono text-[10px] sm:text-[11px] md:text-xs tracking-[0.25em] uppercase text-white/50">
              ( 06 ) — Client Reviews
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] md:text-xs tracking-[0.25em] uppercase text-white/50 hidden sm:block">
              Real video reviews from our clients
            </span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.92] text-[11vw] sm:text-[9vw] lg:text-[4.5vw] break-words"
          >
            What our clients
            <br />
            <span className="font-light italic">say about us</span>
          </motion.h2>
        </div>

        {/* Testimonial cards with video review placeholders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-[4/5] overflow-hidden bg-[#0A1424] rounded-2xl border border-[rgba(46, 196, 182, 0.15)] backdrop-blur-sm transition-all duration-500 hover:border-[#2EC4B6]/50 hover:shadow-[0_0_40px_rgba(199,31,66,0.15)]"
            >
              {/* Top-edge glass highlight */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2EC4B6]/30 to-transparent z-20" />

              {/* Video review placeholder — replace with real video later */}
              <div className="relative h-1/2 overflow-hidden bg-gradient-to-br from-[#152238] to-[#1F3047] flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-30 blur-2xl pointer-events-none"
                  style={{ background: "radial-gradient(circle at center, #2EC4B6 0%, transparent 70%)" }}
                />
                {t.videoUrl ? (
                  <video src={t.videoUrl} controls className="relative w-full h-full object-cover" />
                ) : (
                  <div className="relative flex flex-col items-center gap-3 text-center p-6">
                    <div className="h-16 w-16 rounded-full bg-[#2EC4B6] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Play size={24} className="text-black ml-1" fill="currentColor" />
                    </div>
                    <p className="text-xs font-mono tracking-[0.2em] uppercase text-white/40">
                      Video review coming soon
                    </p>
                  </div>
                )}
                {/* Rating badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-[#0A1424]/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-[rgba(46, 196, 182, 0.15)]">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} size={10} className="text-[#2EC4B6]" fill="currentColor" />
                  ))}
                </div>
              </div>

              {/* Quote section */}
              <div className="relative h-1/2 p-5 sm:p-6 md:p-7 flex flex-col justify-between">
                <div>
                  <span className="absolute top-3 left-5 font-display font-bold text-5xl leading-none text-[#2EC4B6]/40 select-none">
                    &ldquo;
                  </span>
                  <p className="mt-4 text-sm md:text-base text-white/75 leading-relaxed italic pl-6">
                    {t.quote}
                  </p>
                </div>
                <div className="pt-4 border-t border-[rgba(46, 196, 182, 0.15)]">
                  <p className="font-display font-bold text-base text-white">{t.name}</p>
                  <p className="mt-0.5 text-[10px] font-mono tracking-[0.2em] uppercase text-[#2EC4B6]">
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
