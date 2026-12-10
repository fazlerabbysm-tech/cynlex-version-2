"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, MapPin, Clock, Briefcase } from "lucide-react";
import PageShell from "@/components/site/page-shell";

const jobs = [
  {
    title: "SEO Specialist",
    department: "Marketing",
    location: "Dhaka / Remote",
    type: "Full-time",
    desc: "Lead SEO programs for Bangladeshi businesses. Build technical strategies, manage content roadmaps, and deliver measurable organic traffic growth.",
  },
  {
    title: "Social Media Manager",
    department: "Marketing",
    location: "Dhaka / Remote",
    type: "Full-time",
    desc: "Manage Facebook, Instagram, and YouTube campaigns for BD clients. Create engaging content, build communities, and drive real business results.",
  },
  {
    title: "Web Developer",
    department: "Engineering",
    location: "Dhaka / Remote",
    type: "Full-time",
    desc: "Build fast, mobile-first websites with Next.js and React. Work on e-commerce stores with bKash/Nagad integration, corporate sites, and custom web apps.",
  },
];

const benefits = [
  { title: "Flexible working", desc: "Office in Dhaka or remote anywhere in Bangladesh. We trust you to do your best work wherever you are." },
  { title: "Learning & growth", desc: "Access to courses, tools, and resources. We invest in your growth — what you learn makes us all better." },
  { title: "Real ownership", desc: "Own projects end-to-end without micromanagement. You ship, you measure, you improve." },
  { title: "Meaningful impact", desc: "Help Bangladeshi businesses grow. Your work directly helps local entrepreneurs succeed." },
];

const culture = [
  "Bangladesh-first team committed to putting Bangladeshi businesses on the global digital map",
  "Results-driven — we measure success by outcomes delivered (leads, sales, growth)",
  "Continuous learning — staying ahead of global trends in digital marketing",
  "Work-life balance with flexible hours and remote-friendly culture",
  "Client obsession — focusing on details that move the needle for businesses",
  "Radical transparency — sharing what works and what doesn't",
];

export default function CareersPage() {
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
            Careers
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[10vw] md:text-[7vw] lg:text-[5.5vw] break-words max-w-4xl"
          >
            Help us put Bangladesh on the <span className="text-[#2EC4B6] italic font-light">digital map</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-white/70 leading-relaxed max-w-2xl"
          >
            We&apos;re always looking for talented people who want to help Bangladeshi businesses grow.
            Even if no specific role matches, we welcome portfolio submissions.
          </motion.p>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section className="bg-[#152238] py-20 md:py-32 border-b border-[rgba(46, 196, 182, 0.15)]">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#2EC4B6] flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-[#2EC4B6]" />
            Open Positions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl mb-16"
          >
            Join the <span className="text-[#2EC4B6] italic font-light">team</span>
          </motion.h2>

          <div className="space-y-6">
            {jobs.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 md:p-8 border border-[rgba(46, 196, 182, 0.15)] hover:border-[#2EC4B6] hover:bg-[#2EC4B6]/5 transition-all duration-500 rounded-lg"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#2EC4B6]/60">
                        {job.department}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white group-hover:text-[#2EC4B6] transition-colors">
                      {job.title}
                    </h3>
                    <p className="mt-3 text-base md:text-lg text-white/65 leading-relaxed max-w-2xl">
                      {job.desc}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-mono tracking-[0.15em] uppercase text-white/50">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} className="text-[#2EC4B6]" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} className="text-[#2EC4B6]" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Briefcase size={12} className="text-[#2EC4B6]" />
                        {job.department}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
                    className="group/btn inline-flex items-center gap-2 text-sm font-medium tracking-wide uppercase text-[#2EC4B6] border-b border-[#2EC4B6]/40 hover:border-[#2EC4B6] pb-1 transition-all shrink-0"
                  >
                    Apply Now
                    <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 text-center text-sm text-white/50"
          >
            Don&apos;t see a role that fits?{" "}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
              className="underline underline-offset-4 hover:text-[#2EC4B6] font-medium transition-colors"
            >
              Send us your portfolio
            </button>
            {" "}— we&apos;re always looking for talented people.
          </motion.p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#0A1424] py-20 md:py-32 border-b border-[rgba(46, 196, 182, 0.15)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#2EC4B6] flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-[#2EC4B6]" />
            Why work with us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl mb-16"
          >
            Benefits &amp; <span className="text-[#2EC4B6] italic font-light">perks</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-6 md:p-8 border border-[rgba(46, 196, 182, 0.15)] hover:border-[#2EC4B6] hover:bg-[#2EC4B6]/5 transition-all duration-500 rounded-lg"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#2EC4B6]/60 group-hover:text-[#2EC4B6] transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display font-bold text-xl md:text-2xl tracking-tight text-white group-hover:text-[#2EC4B6] transition-colors">
                  {b.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-white/60 leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CULTURE */}
      <section className="bg-[#152238] py-20 md:py-32 border-b border-[rgba(46, 196, 182, 0.15)]">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#2EC4B6] flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-[#2EC4B6]" />
            Our Culture
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl mb-12"
          >
            How we <span className="text-[#2EC4B6] italic font-light">work</span>
          </motion.h2>

          <div className="space-y-6">
            {culture.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-start gap-5"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#2EC4B6]" />
                <p className="text-base md:text-lg text-white/70 leading-relaxed">{c}</p>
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
            Ready to <span className="text-[#2EC4B6] italic font-light">apply?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 text-base md:text-lg text-white/60"
          >
            Fill out the form and attach your resume, cover letter, and portfolio. We review
            applications within 48 hours.
          </motion.p>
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
              <span className="text-sm font-medium tracking-wide uppercase">Submit Application</span>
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
