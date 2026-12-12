"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Target,
  Eye,
  Sparkles,
  Quote,
  Award,
  MapPin,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";

const values = [
  {
    title: "Results-first approach",
    desc: "We measure success by outcomes delivered — leads, sales, growth — not vanity metrics.",
  },
  {
    title: "Radical transparency",
    desc: "Real-time dashboards, weekly strategy calls, monthly deep-dives. You always know what's happening.",
  },
  {
    title: "Long-term partnership",
    desc: "We turn down clients outside our niche. We work with businesses we can grow with for years.",
  },
  {
    title: "Specialization in local business",
    desc: "We exclusively serve Bangladeshi businesses. It's all we do, and we do it better than anyone.",
  },
  {
    title: "Senior-only teams",
    desc: "No junior account managers. You work directly with specialists who have 3+ years of hands-on experience.",
  },
  {
    title: "Revenue-tied goals",
    desc: "Booked jobs, qualified leads, revenue growth — not impressions, clicks, or follower counts.",
  },
];

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  specialties: string[];
}

const teamMembers: TeamMember[] = [
  {
    id: "fazle",
    name: "Fazle Rabby",
    role: "Founder & CMO",
    photo: "/images/team-fazle.jpg",
    specialties: ["SEO Strategy", "Meta & Google Ads", "AI Automation"],
    bio: "Digital marketing strategist with over 5 years of experience in SEO, Facebook Ads, web development, and AI automation. Started freelancing in 2021 on Fiverr and Upwork, and has helped dozens of Bangladeshi businesses turn their online presence into revenue engines.",
  },
  {
    id: "najmul",
    name: "Najmul Hossain",
    role: "Co-Founder & CEO",
    photo: "/images/team-najmul.jpg",
    specialties: ["Next.js & React", "WordPress", "Operations"],
    bio: "Leads operations and web development. Built 50+ Bangladeshi business websites with WordPress, Next.js, and custom solutions. Oversees every project to ensure quality, speed, and on-time delivery.",
  },
  {
    id: "parvez",
    name: "MD. Parvez Mosharof",
    role: "Assistant General Manager (AGM)",
    photo: "/images/team-parvez.jpg",
    specialties: ["Client Success", "Project Delivery", "Account Strategy"],
    bio: "Manages client relationships and project delivery. Ensures every project ships on time and on scope — serving as the dedicated bridge between clients and our technical & marketing teams.",
  },
];

const milestones = [
  { year: "2021", title: "Freelance Origins", desc: "Started delivering SEO, ads & web builds on Fiverr and Upwork for global clients." },
  { year: "2022", title: "Local BD Deep-Dive", desc: "Mastered Bangladeshi consumer psychology, mobile-first conversion, and bKash/Nagad e-commerce." },
  { year: "2023", title: "Cynlex Digital Founded", desc: "Launched with one uncompromising rule: results first, zero fluff, revenue-tied marketing." },
  { year: "2024–26", title: "Full-Service Growth Partner", desc: "Expanded our Mirpur-1, Dhaka studio — scaling 50+ projects with web, SEO, Meta & Google Ads." },
];

const stats = [
  { value: "2023", label: "Founded" },
  { value: "3+", label: "Years of Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "98%", label: "Client Retention" },
];

function TeamPortraitCard({ member, index }: { member: TeamMember; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = member.name
    .replace("MD. ", "")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col rounded-3xl overflow-hidden violet-glass-card"
    >
      {/* Specular top rim */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/65 to-transparent z-20" />

      {/* Editorial Portrait Frame (4:5) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-[#1B0738] via-[#110324] to-[#04010A]">
        {/* Ambient radial violet aura behind portrait */}
        <div
          className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full blur-[70px] opacity-50 group-hover:opacity-80 transition-opacity duration-500"
          style={{
            background: "radial-gradient(circle, #CA7AFF 0%, #572F88 55%, transparent 75%)",
          }}
        />

        {!imgFailed ? (
          <img
            src={member.photo}
            alt={`${member.name} — ${member.role}`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="relative z-10 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="relative z-10 h-full w-full flex flex-col items-center justify-center p-8 text-center">
            <div className="h-28 w-28 rounded-3xl violet-luminous-tile flex items-center justify-center mb-4">
              <span className="font-display font-bold text-4xl tracking-tight text-[#FFFCFF]">
                {initials}
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#CA7AFF]/70">
              Leadership Portrait
            </span>
          </div>
        )}

        {/* Bottom cinematic gradient */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#080214] via-[#080214]/55 to-transparent z-10" />

        {/* Index & Role badge */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
          <span className="font-mono text-[10px] tracking-[0.2em] px-2.5 py-1 rounded-full bg-[#04010A]/75 backdrop-blur-md border border-[#CA7AFF]/35 text-[#FFE3FF]">
            0{index + 1}
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase px-3 py-1 rounded-full bg-[#170034]/80 backdrop-blur-md border border-[#CA7AFF]/30 text-[#CA7AFF]">
            Leadership
          </span>
        </div>

        {/* Name overlay at bottom of portrait */}
        <div className="absolute bottom-4 left-5 right-5 z-20">
          <h3 className="font-display font-bold text-2xl sm:text-[26px] tracking-tight text-[#FFFCFF] leading-tight group-hover:text-[#DB84F9] transition-colors">
            {member.name}
          </h3>
          <p className="mt-1 text-[11px] font-mono tracking-[0.18em] uppercase text-[#CA7AFF]">
            {member.role}
          </p>
        </div>
      </div>

      {/* Details & Specialty Pills */}
      <div className="p-6 flex flex-col flex-1 justify-between bg-[#080214]/80">
        <p className="text-sm text-white/70 leading-relaxed">{member.bio}</p>

        <div className="mt-5 pt-4 border-t border-[#CA7AFF]/18 flex flex-wrap gap-1.5">
          {member.specialties.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#170034]/80 border border-[#CA7AFF]/25 text-[#FFE3FF]/85"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <PageShell>
      {/* ============ HERO ============ */}
      <section className="relative min-h-[58vh] flex items-end overflow-hidden bg-[#04010A] text-white pt-28 md:pt-32 pb-14 md:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#04010A] via-[#170034]/90 to-[#7D53C3]/35" />
        <div
          className="pointer-events-none absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full opacity-45 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 45%, transparent 72%)",
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-[520px] h-[520px] rounded-full opacity-35 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #DB84F9 0%, #572F88 45%, transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] w-full px-5 sm:px-6 md:px-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-[#CA7AFF] mb-5 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#CA7AFF]" />
            About Cynlex Digital
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.035em] leading-[0.93] text-[10vw] sm:text-[7.5vw] lg:text-[5.2rem] break-words max-w-4xl"
          >
            Results first,{" "}
            <span className="italic font-light violet-text-gradient">always.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg lg:text-xl text-white/70 leading-relaxed max-w-2xl"
          >
            Bangladesh&apos;s premier digital marketing agency. We help local businesses grow online
            with smart strategy, luminous brand design, and revenue-focused marketing.
          </motion.p>

          {/* Compact Location + Stats Bar */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                className="p-5 sm:p-6 rounded-2xl violet-glass-card"
              >
                <div className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight violet-text-gradient leading-none">
                  {s.value}
                </div>
                <div className="mt-2 text-[11px] font-mono tracking-[0.18em] uppercase text-white/55">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MEET THE TEAM — EDITORIAL PORTRAIT SHOWCASE ============ */}
      <section className="relative violet-section-deep py-20 md:py-28 border-y border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#CA7AFF] flex items-center gap-3 mb-4"
              >
                <span className="h-px w-8 bg-[#CA7AFF]" />
                Meet the Leadership
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-display font-bold tracking-[-0.03em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl"
              >
                The People Behind{" "}
                <span className="italic font-light violet-text-gradient">Cynlex</span>
              </motion.h2>
            </div>
            <p className="text-sm sm:text-base text-white/65 max-w-md leading-relaxed">
              No account-manager telephone game — you work directly with the founders and senior
              specialists building your growth engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8">
            {teamMembers.map((m, i) => (
              <TeamPortraitCard key={m.id} member={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ OUR STORY + STUDIO TIMELINE ============ */}
      <section className="relative violet-section-dark py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left narrative */}
            <div className="lg:col-span-7">
              <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#CA7AFF] flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-[#CA7AFF]" />
                Our Story
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] leading-[0.96] text-3xl sm:text-5xl md:text-6xl mb-8">
                From freelance to{" "}
                <span className="italic font-light violet-text-gradient">
                  Bangladesh&apos;s premier agency
                </span>
              </h2>
              <div className="space-y-5 text-base md:text-lg text-white/72 leading-relaxed">
                <p>
                  Cynlex was founded in 2023 by Fazle Rabby, evolving from freelance work that began
                  in 2021 on platforms like Fiverr and Upwork. In 2022, the founder built deep
                  expertise in the local Bangladeshi business niche.
                </p>
                <p>
                  By 2023, Cynlex launched with a clear mission: results first, always. Today we are
                  expanding our specialist team, building proprietary client systems, and serving
                  ambitious businesses nationwide from our Mirpur-1, Dhaka 1216 headquarters.
                </p>
              </div>

              {/* Founder Quote Glass Card */}
              <div className="mt-9 p-7 sm:p-8 rounded-3xl violet-glass-card relative">
                <Quote size={28} className="text-[#CA7AFF]/50 mb-3" />
                <blockquote className="italic text-[#FFFCFF] font-display text-xl sm:text-2xl leading-relaxed">
                  &ldquo;I started Cynlex with one mission — to help Bangladeshi businesses grow
                  online with real, measurable results. No fluff, no false promises — just honest
                  work that drives revenue.&rdquo;
                </blockquote>
                <div className="mt-5 pt-4 border-t border-[#CA7AFF]/20 flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-mono tracking-[0.2em] uppercase text-[#CA7AFF]">
                    — Fazle Rabby, Founder &amp; CMO
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-white/45">
                    <MapPin size={12} className="text-[#CA7AFF]" />
                    Mirpur-1, Dhaka
                  </span>
                </div>
              </div>
            </div>

            {/* Right Journey Timeline */}
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#CA7AFF] mb-4 flex items-center gap-2">
                <Award size={13} />
                Our Journey
              </p>
              {milestones.map((item, idx) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="p-5 sm:p-6 rounded-2xl violet-glass-card flex items-start gap-4"
                >
                  <span className="font-mono text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#CA7AFF]/18 border border-[#CA7AFF]/35 text-[#FFE3FF] shrink-0">
                    {item.year}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#FFFCFF]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/65 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ MISSION & VISION GLASS CARDS ============ */}
      <section className="relative violet-section-deep py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 sm:p-10 rounded-3xl violet-glass-card"
            >
              <div className="h-12 w-12 rounded-2xl violet-luminous-tile flex items-center justify-center mb-6">
                <Target size={22} className="text-[#FFFCFF]" />
              </div>
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#CA7AFF]">
                Our Mission
              </span>
              <h3 className="mt-3 font-display font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#FFFCFF] leading-tight">
                Help Bangladeshi businesses grow online
              </h3>
              <p className="mt-4 text-base text-white/68 leading-relaxed">
                We help Bangladeshi businesses grow through smart strategy, creative execution, and
                uncompromising attention to detail. No fluff, no false promises — just honest work
                that drives revenue.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-8 sm:p-10 rounded-3xl violet-glass-card"
            >
              <div className="h-12 w-12 rounded-2xl violet-luminous-tile flex items-center justify-center mb-6">
                <Eye size={22} className="text-[#FFFCFF]" />
              </div>
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#CA7AFF]">
                Our Vision
              </span>
              <h3 className="mt-3 font-display font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#FFFCFF] leading-tight">
                Bridge the gap to world-class marketing
              </h3>
              <p className="mt-4 text-base text-white/68 leading-relaxed">
                Bangladesh has incredible business potential that remains untapped because most
                local businesses lack access to world-class marketing. We bridge this gap by
                combining global best practices with deep local insight.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ OUR VALUES ============ */}
      <section className="relative violet-section-dark py-20 md:py-28 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#CA7AFF] flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#CA7AFF]" />
            Our Values
          </span>
          <h2 className="font-display font-bold tracking-[-0.03em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl mb-14">
            What we <span className="italic font-light violet-text-gradient">believe</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group p-6 sm:p-7 rounded-2xl violet-glass-card"
              >
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#CA7AFF]/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display font-bold text-xl sm:text-2xl tracking-tight text-white group-hover:text-[#DB84F9] transition-colors">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="relative violet-section-deep py-20 md:py-28 overflow-hidden">
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[380px] opacity-30 blur-[130px]"
          style={{ background: "radial-gradient(ellipse, #CA7AFF 0%, transparent 70%)" }}
        />
        <div className="relative z-10 mx-auto max-w-[820px] px-5 sm:px-6 md:px-10 text-center">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.25em] uppercase text-[#CA7AFF]">
            <Sparkles size={13} />
            Let&apos;s Build Together
          </span>
          <h2 className="mt-4 font-display font-bold tracking-[-0.03em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl">
            Ready to grow your{" "}
            <span className="italic font-light violet-text-gradient">business?</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-white/65">
            Book a free 30-minute strategy call with our team. No strings attached.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer"
            >
              <span className="text-sm font-semibold tracking-wider uppercase">
                Free Consultation
              </span>
              <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors">
                <ArrowUpRight size={16} />
              </span>
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase border border-[#CA7AFF]/40 bg-[#170034]/60 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all"
            >
              Visit Contact Studio
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
