"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function FinalCTA() {
  const openContact = () =>
    window.dispatchEvent(new CustomEvent("open-contact-modal"));

  return (
    <section
      id="contact"
      className="relative violet-section-deep text-white py-20 sm:py-32 md:py-48 overflow-hidden border-t border-[#CA7AFF]/20"
    >
      {/* Radiant cosmic violet spotlight — matching reference center glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(202, 122, 255, 0.28) 0%, rgba(125, 83, 195, 0.16) 34%, transparent 66%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-6 md:px-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[10px] sm:text-[11px] md:text-xs tracking-[0.3em] uppercase text-[#CA7AFF] mb-8 sm:mb-10 md:mb-14"
        >
          ✦ Ready when you are
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold tracking-[-0.03em] leading-[0.95] text-[10vw] sm:text-[8vw] lg:text-[7vw] max-w-[14ch] mx-auto text-balance break-words text-[#FFFCFF]"
        >
          Let&apos;s launch campaigns that{" "}
          <span className="violet-text-gradient">drive real growth.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-14 md:mt-20 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
        >
          <button
            type="button"
            onClick={openContact}
            className="group inline-flex items-center gap-3 pl-5 sm:pl-7 pr-1.5 sm:pr-2 py-1.5 sm:py-2 rounded-full cursor-pointer violet-btn-primary"
          >
            <span className="text-xs sm:text-sm md:text-base font-semibold tracking-wider uppercase">
              Start a project
            </span>
            <span className="h-9 w-9 sm:h-10 sm:w-10 md:h-11 md:w-11 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors duration-300">
              <ArrowUpRight size={16} strokeWidth={2.2} className="sm:hidden" />
              <ArrowUpRight size={20} strokeWidth={2.2} className="hidden sm:block" />
            </span>
          </button>

          <a
            href="mailto:info@cynlex.com"
            className="font-mono text-xs sm:text-sm tracking-wide text-white/65 hover:text-[#DB84F9] transition-colors underline underline-offset-4 decoration-[#CA7AFF]/40"
          >
            info@cynlex.com
          </a>
        </motion.div>
      </div>
    </section>
  );
}
