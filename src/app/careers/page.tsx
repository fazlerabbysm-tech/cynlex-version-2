"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Clock,
  Briefcase,
  CheckCircle2,
  FileText,
  Loader2,
  Send,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import TurnstileWidget from "@/components/site/turnstile-widget";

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

const roleOptions = [
  ...jobs.map((j) => j.title),
  "General / Portfolio Submission",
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
  const applyRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({
    role: jobs[0].title,
    name: "",
    email: "",
    phone: "",
    portfolioUrl: "",
    coverLetter: "",
  });
  const [cvFile, setCvFile] = useState<{
    name: string;
    size: number;
    mimeType: string;
    data: string;
  } | null>(null);
  const [cvError, setCvError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [mathQ, setMathQ] = useState({ a: 0, b: 0, answer: "" });
  const [mathVerified, setMathVerified] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);

  useEffect(() => {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMathQ({ a, b, answer: "" });
    setMathVerified(false);
  }, []);

  const scrollToApply = (role: string) => {
    setForm((prev) => ({ ...prev, role }));
    setStatus("idle");
    setErrorMsg("");
    applyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setCvError("");
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setCvError("File size must be under 4 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setCvFile({
        name: file.name,
        size: file.size,
        mimeType: file.type || "application/pdf",
        data: String(reader.result || ""),
      });
    };
    reader.readAsDataURL(file);
  };

  const checkMath = (val: string) => {
    const num = parseInt(val, 10);
    setMathQ((prev) => ({ ...prev, answer: val }));
    setMathVerified(num === mathQ.a + mathQ.b);
  };

  const canSubmit =
    form.role.trim() &&
    form.name.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.coverLetter.trim() &&
    Boolean(cvFile?.data) &&
    mathVerified &&
    Boolean(turnstileToken);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !cvFile) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          cvFileName: cvFile.name,
          cvMimeType: cvFile.mimeType,
          cvData: cvFile.data,
          mathAnswer: mathQ.answer,
          mathExpected: mathQ.a + mathQ.b,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm({
          role: jobs[0].title,
          name: "",
          email: "",
          phone: "",
          portfolioUrl: "",
          coverLetter: "",
        });
        setCvFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
        const a = Math.floor(Math.random() * 9) + 1;
        const b = Math.floor(Math.random() * 9) + 1;
        setMathQ({ a, b, answer: "" });
        setMathVerified(false);
        setTurnstileToken(null);
        setTurnstileReset((n) => n + 1);
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  const inputClass =
    "w-full bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/30 focus:border-[#DB84F9] focus:shadow-[0_0_16px_rgba(202,122,255,0.22)] focus:outline-none transition-all";
  const labelClass =
    "text-[10px] font-mono tracking-[0.14em] uppercase text-[#CA7AFF]/85 mb-1.5 block";

  return (
    <PageShell>
      {/* HERO */}
      <section className="relative min-h-[50vh] flex items-end overflow-hidden bg-[#04010A] text-white pt-24 md:pt-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#04010A] via-[#170034]/90 to-[#7D53C3]/40" />
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #CA7AFF 0%, transparent 70%)" }}
        />
        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-6 md:px-10 py-16 md:py-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-[#CA7AFF] mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#CA7AFF]" />
            Careers
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[10vw] md:text-[7vw] lg:text-[5.5vw] break-words max-w-4xl"
          >
            Help us put Bangladesh on the <span className="text-[#CA7AFF]">digital map</span>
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
      <section className="bg-[#0D031E] py-20 md:py-32 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#CA7AFF] flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-[#CA7AFF]" />
            Open Positions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl mb-16"
          >
            Join the <span className="text-[#CA7AFF]">team</span>
          </motion.h2>

          <div className="space-y-6">
            {jobs.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 md:p-8 violet-glass-card rounded-2xl"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#CA7AFF]/60">
                        {job.department}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white group-hover:text-[#CA7AFF] transition-colors">
                      {job.title}
                    </h3>
                    <p className="mt-3 text-base md:text-lg text-white/65 leading-relaxed max-w-2xl">
                      {job.desc}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-mono tracking-[0.15em] uppercase text-white/50">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} className="text-[#CA7AFF]" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} className="text-[#CA7AFF]" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Briefcase size={12} className="text-[#CA7AFF]" />
                        {job.department}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToApply(job.title)}
                    className="group/btn inline-flex items-center gap-2 text-sm font-medium tracking-wide uppercase text-[#CA7AFF] border-b border-[#CA7AFF]/40 hover:border-[#CA7AFF] pb-1 transition-all shrink-0 cursor-pointer"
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
              onClick={() => scrollToApply("General / Portfolio Submission")}
              className="underline underline-offset-4 hover:text-[#CA7AFF] font-medium transition-colors cursor-pointer"
            >
              Send us your portfolio
            </button>
            {" "}— we&apos;re always looking for talented people.
          </motion.p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#04010A] py-20 md:py-32 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#CA7AFF] flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-[#CA7AFF]" />
            Why work with us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl mb-16"
          >
            Benefits &amp; <span className="text-[#CA7AFF]">perks</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-6 md:p-8 violet-glass-card rounded-2xl"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#CA7AFF]/60 group-hover:text-[#CA7AFF] transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display font-bold text-xl md:text-2xl tracking-tight text-white group-hover:text-[#CA7AFF] transition-colors">
                  {b.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-white/60 leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CULTURE */}
      <section className="bg-[#0D031E] py-20 md:py-32 border-b border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#CA7AFF] flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-[#CA7AFF]" />
            Our Culture
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl lg:text-7xl mb-12"
          >
            How we <span className="text-[#CA7AFF]">work</span>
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
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#CA7AFF]" />
                <p className="text-base md:text-lg text-white/70 leading-relaxed">{c}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION FORM CTA */}
      <section ref={applyRef} id="apply" className="bg-[#04010A] py-20 md:py-32 relative overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 md:blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #CA7AFF 0%, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-[820px] px-6 md:px-10">
          <div className="text-center mb-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#CA7AFF] inline-flex items-center gap-3 mb-4"
            >
              <span className="h-px w-8 bg-[#CA7AFF]" />
              Apply Online
              <span className="h-px w-8 bg-[#CA7AFF]" />
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display font-bold tracking-[-0.02em] leading-[0.95] text-4xl md:text-6xl"
            >
              Ready to <span className="text-[#CA7AFF]">apply?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-4 text-base md:text-lg text-white/60 max-w-xl mx-auto"
            >
              Fill out your application below with your resume &amp; portfolio link. We review
              every submission within 24 hours.
            </motion.p>
          </div>

          <div className="rounded-3xl p-6 sm:p-8 md:p-10 violet-glass-card relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/50 to-transparent" />
            {status === "success" ? (
              <div className="py-12 text-center">
                <div className="h-16 w-16 mx-auto rounded-2xl violet-luminous-tile flex items-center justify-center mb-5">
                  <CheckCircle2 size={30} className="text-[#FFFCFF]" />
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                  Application Received!
                </h3>
                <p className="mt-3 text-base text-white/75 max-w-md mx-auto leading-relaxed">
                  Thank you for applying to Cynlex Digital. Our hiring team will review your profile
                  and get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold tracking-wider uppercase violet-btn-primary cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className={labelClass}>Position Applying For *</label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className={inputClass}
                  >
                    {roleOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0D031E] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputClass}
                      placeholder="+880 17XX-XXXXXX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      Upload CV / Resume * <span className="text-white/35 normal-case">(PDF, DOC, DOCX — Max 4MB)</span>
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleCvChange}
                      className="hidden"
                    />
                    {cvFile ? (
                      <div className="flex items-center justify-between gap-3 bg-[#06010F]/80 border border-emerald-400/45 rounded-xl px-4 py-2.5 text-sm">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText size={16} className="text-emerald-300 shrink-0" />
                          <span className="text-white truncate">{cvFile.name}</span>
                          <span className="text-xs text-white/45 shrink-0">
                            ({Math.round(cvFile.size / 1024)} KB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setCvFile(null);
                            if (fileInputRef.current) fileInputRef.current.value = "";
                          }}
                          className="text-white/50 hover:text-rose-300 cursor-pointer shrink-0"
                          aria-label="Remove CV"
                        >
                          <X size={15} />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full flex items-center justify-center gap-2.5 bg-[#06010F]/80 border border-dashed border-[#CA7AFF]/45 hover:border-[#DB84F9] rounded-xl px-4 py-3 text-sm text-white/75 hover:text-white transition-colors cursor-pointer"
                      >
                        <Upload size={16} className="text-[#CA7AFF]" />
                        <span>Click to Upload CV / Resume</span>
                      </button>
                    )}
                    {cvError && <p className="mt-1 text-xs text-rose-400">{cvError}</p>}
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Portfolio / LinkedIn / GitHub <span className="text-white/35 normal-case">(optional)</span>
                  </label>
                  <input
                    type="url"
                    value={form.portfolioUrl}
                    onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                    className={inputClass}
                    placeholder="https://linkedin.com/in/... or your portfolio site"
                  />
                </div>

                <div>
                  <label className={labelClass}>Cover Letter / Why Cynlex Digital? *</label>
                  <textarea
                    required
                    rows={4}
                    value={form.coverLetter}
                    onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
                    className={inputClass + " resize-none"}
                    placeholder="Tell us about your experience, past results, and why you want to join our team..."
                  />
                </div>

                {/* Cloudflare Turnstile */}
                <div>
                  <TurnstileWidget onVerify={setTurnstileToken} resetSignal={turnstileReset} />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-3">
                      <span className="text-white text-sm font-mono">
                        {mathQ.a} + {mathQ.b} =
                      </span>
                      <input
                        type="number"
                        value={mathQ.answer}
                        onChange={(e) => checkMath(e.target.value)}
                        className="w-14 bg-transparent border-b border-[#CA7AFF]/35 text-white text-sm text-center focus:border-[#DB84F9] focus:outline-none"
                        placeholder="?"
                      />
                      {mathVerified && <ShieldCheck size={16} className="text-emerald-300" />}
                    </div>
                    <span className="text-xs font-mono tracking-[0.12em] uppercase text-white/50">
                      Quick verification
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={!canSubmit || status === "submitting"}
                    className={`inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold text-sm tracking-wider uppercase transition-all duration-300 ${
                      canSubmit && status !== "submitting"
                        ? "violet-btn-primary cursor-pointer"
                        : "bg-[#CA7AFF]/15 text-white/35 border border-[#CA7AFF]/15 cursor-not-allowed"
                    }`}
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Submitting...
                      </>
                    ) : (
                      <>
                        Submit Application <Send size={15} />
                      </>
                    )}
                  </button>
                </div>

                {status === "error" && (
                  <p className="text-sm text-rose-400">{errorMsg}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
