"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import PageShell from "@/components/site/page-shell";

const values = [
  { title: "Results-first approach", desc: "We measure success by outcomes delivered — leads, sales, growth — not vanity metrics." },
  { title: "Radical transparency", desc: "Real-time dashboards, weekly strategy calls, monthly deep-dives. You always know what's happening." },
  { title: "Long-term partnership", desc: "We turn down clients outside our niche. We work with businesses we can grow with for years." },
  { title: "Specialization in local business", desc: "We exclusively serve Bangladeshi businesses. It's all we do, and we do it better than anyone." },
  { title: "Senior-only teams", desc: "No junior account managers. You work directly with specialists who have 3+ years of hands-on experience." },
  { title: "Revenue-tied goals", desc: "Booked jobs, qualified leads, revenue growth — not impressions, clicks, or follower counts." },
];

const teamMembers = [
  {
    name: "Fazle Rabby",
    role: "Founder & CMO",
    bio: "Digital marketing strategist with over 5 years of experience in SEO, Facebook Ads, web development, and AI automation. Started freelancing in 2021 on Fiverr and Upwork, has helped dozens of Bangladeshi businesses turn their online presence into revenue engines.",
  },
  {
    name: "Najmul Hossain",
    role: "Co-Founder & CEO",
    bio: "Leads operations and web development. Built 50+ Bangladeshi business websites with WordPress, Next.js, and custom solutions. Oversees every project to ensure quality and on-time delivery.",
  },
  {
    name: "MD. PARVEZ MOSHAROF",
    role: "Assistant General Manager (AGM)",
    bio: "Manages client relationships and project delivery. Ensures every project ships on time and on scope. The bridge between clients and the technical team.",
  },
];

const stats = [
  { value: "2023", label: "Founded" },
  { value: "3+", label: "Years of Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "98%", label: "Client Retention" },
];

export default function AboutPage() {
  return (
    <PageShell>
      <section className="relative min-h-[60vh] flex items-end overflow-hidden bg-[#0A1424] text-white pt-24 md:pt-28">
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
            About Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[10vw] md:text-[7vw] lg:text-[5.5vw] break-words max-w-4xl"
          >
            Results first, <span className="text-[#2EC4B6] italic font-light">always.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 md:mt-8 text-base md:text-lg lg:text-xl text-white/70 leading-relaxed max-w-2xl font-light"
          >
            Bangladesh&apos;s premier digital marketing agency. We help local businesses grow online
            with smart strategy, creative design, and data-driven marketing.
          </motion.p>
        </div>
      </section>

      <section className="bg-[#152238] py-20 md:py-32 border-b border-[rgba(46, 196, 182, 0.15)]">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#2EC4B6] flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-[#2EC4B6]" />
            Our Story
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl mb-12 max-w-3xl"
          >
            From freelance to <span className="text-[#2EC4B6] italic font-light">Bangladesh&apos;s premier agency</span>
          </motion.h2>
          <div className="space-y-6 text-base md:text-lg text-white/70 leading-relaxed">
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              Cynlex was founded in 2023 by Fazle Rabby, evolving from freelance work that began in
              2021 on platforms like Fiverr and Upwork. In 2022, the founder built deep expertise in
              the local business niche.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
              By 2023, Cynlex was launched with a clear mission: results first, always. In 2024, the
              company is expanding its team, building proprietary client software, and serving
              businesses nationwide from their Mirpur-1, Dhaka 1216 headquarters.
            </motion.p>
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border-l-2 border-[#2EC4B6] pl-6 py-4 italic text-white/80 font-display text-xl md:text-2xl"
            >
              &ldquo;I started Cynlex with one mission — to help Bangladeshi businesses grow online with
              real, measurable results. No fluff, no false promises — just honest work that drives revenue.&rdquo;
              <footer className="mt-3 text-sm font-mono tracking-[0.2em] uppercase text-[#2EC4B6] not-italic">
                — Fazle Rabby, Founder & CMO
              </footer>
            </motion.blockquote>
          </div>
        </div>
      </section>

      <section className="bg-[#0A1424] py-16 md:py-24 border-b border-[rgba(46, 196, 182, 0.15)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center md:text-left"
              >
                <div className="font-display font-bold text-4xl md:text-6xl lg:text-7xl tracking-tight text-[#2EC4B6] leading-none">
                  {s.value}
                </div>
                <div className="mt-2 text-xs md:text-sm font-mono tracking-[0.2em] uppercase text-white/50">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#152238] py-20 md:py-32 border-b border-[rgba(46, 196, 182, 0.15)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#2EC4B6] flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-[#2EC4B6]" />
                Mission
              </span>
              <h3 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl tracking-tight mb-6">
                Help Bangladeshi businesses grow online
              </h3>
              <p className="text-base md:text-lg text-white/65 leading-relaxed">
                We help Bangladeshi businesses grow through smart strategy, creative execution, and
                uncompromising attention to detail. No fluff, no false promises — just honest work
                that drives revenue.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
              <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#2EC4B6] flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-[#2EC4B6]" />
                Vision
              </span>
              <h3 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl tracking-tight mb-6">
                Bridge the gap to world-class marketing
              </h3>
              <p className="text-base md:text-lg text-white/65 leading-relaxed">
                Bangladesh has incredible business potential that remains untapped because most local
                businesses lack access to world-class marketing. We bridge this gap by combining
                global best practices with deep understanding of the local market.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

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
            Our Values
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl mb-16"
          >
            What we <span className="text-[#2EC4B6] italic font-light">believe</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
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
                  {v.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-white/60 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#152238] py-20 md:py-32 border-b border-[rgba(46, 196, 182, 0.15)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#2EC4B6] flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-[#2EC4B6]" />
            Meet the Team
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl mb-6 max-w-3xl"
          >
            The People Behind <span className="text-[#2EC4B6] italic font-light">Cynlex</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-base md:text-lg text-white/60 max-w-2xl mb-16"
          >
            We&apos;re a dedicated team of marketing experts who live and breathe digital growth. No
            account managers passing messages — you work directly with the specialists doing the work.
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {teamMembers.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group p-6 md:p-8 border border-[rgba(46, 196, 182, 0.15)] hover:border-[#2EC4B6] hover:bg-[#2EC4B6]/5 transition-all duration-500 rounded-lg text-center"
              >
                <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-[#2EC4B6]/30 to-[#1F3047] flex items-center justify-center mb-5 border border-[#2EC4B6]/30">
                  <span className="font-display font-bold text-2xl text-[#2EC4B6]">
                    {m.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight text-white">
                  {m.name}
                </h3>
                <p className="mt-1 text-xs font-mono tracking-[0.2em] uppercase text-[#2EC4B6]">
                  {m.role}
                </p>
                <p className="mt-4 text-sm text-white/60 leading-relaxed text-left">{m.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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
            Ready to grow your <span className="text-[#2EC4B6] italic font-light">business?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 text-base md:text-lg text-white/60"
          >
            Book a free 30-minute strategy call. No strings attached.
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
