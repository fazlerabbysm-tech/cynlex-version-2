"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ShieldCheck,
  Loader2,
  Copy,
  Check,
  MessageCircle,
  Clock,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import TurnstileWidget from "@/components/site/turnstile-widget";

const services = [
  "Website Development",
  "Meta Ads",
  "Google Ads",
  "SEO",
  "Full Growth Package",
  "Other",
];

const socialProfiles = [
  {
    name: "Facebook",
    handle: "@cynlexdigital",
    href: "https://www.facebook.com/cynlexdigital/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M13.5 21v-7.8h2.6l.4-3h-3v-1.9c0-.9.2-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2H7.6v3h2.6V21h3.3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    handle: "@cynlexdigital",
    href: "https://www.instagram.com/cynlexdigital/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    handle: "/in/cynlexdigital",
    href: "https://www.linkedin.com/in/cynlexdigital/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    handle: "@cynlexdigital",
    href: "https://www.youtube.com/@cynlexdigital",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19C2 8.77 2 12 2 12s0 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    handle: "@cynlexdigital",
    href: "https://x.com/cynlexdigital/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    handle: "+880 1792-112950",
    href: "https://wa.me/8801792112950",
    icon: <MessageCircle size={19} />,
  },
];

const nextSteps = [
  {
    no: "01",
    time: "Within 2–4 Hours",
    title: "Senior Strategist Review",
    desc: "A real founder or senior strategist reads your brief — never an automated bot.",
  },
  {
    no: "02",
    time: "Free 30-Min Call",
    title: "Live Audit & Quick Wins",
    desc: "We audit your website, ads, or SEO live and highlight immediate revenue leaks.",
  },
  {
    no: "03",
    time: "48 Hours",
    title: "Tailored Growth Roadmap",
    desc: "You receive a clear action plan, timeline, and transparent BDT pricing — zero obligation.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    details: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [mathQ, setMathQ] = useState({ a: 0, b: 0, answer: "" });
  const [mathVerified, setMathVerified] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [dhakaTime, setDhakaTime] = useState("");
  const [isOfficeOpen, setIsOfficeOpen] = useState(true);

  useEffect(() => {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMathQ({ a, b, answer: "" });
    setMathVerified(false);

    const updateClock = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Dhaka",
      });
      const hourDhaka = parseInt(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          hour12: false,
          timeZone: "Asia/Dhaka",
        }),
        10
      );
      setDhakaTime(timeStr);
      setIsOfficeOpen(hourDhaka >= 10 && hourDhaka < 22);
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  const checkMath = (val: string) => {
    const num = parseInt(val, 10);
    setMathQ((prev) => ({ ...prev, answer: val }));
    setMathVerified(num === mathQ.a + mathQ.b);
  };

  const canSubmit =
    form.name.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.service.trim() &&
    form.details.trim() &&
    mathVerified &&
    Boolean(turnstileToken);

  const whatsappUrl = useMemo(() => {
    const text = [
      `Assalamu Alaikum Cynlex Digital!`,
      form.name.trim() ? `Name: ${form.name.trim()}` : null,
      form.service.trim() ? `Interested in: ${form.service.trim()}` : null,
      form.details.trim()
        ? `Details: ${form.details.trim()}`
        : "I'd love to discuss a growth strategy for my business.",
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/8801792112950?text=${encodeURIComponent(text)}`;
  }, [form]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          type: "contact",
          source: "contact-page",
          mathAnswer: mathQ.answer,
          mathExpected: mathQ.a + mathQ.b,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", service: "", details: "" });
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
    "w-full bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/30 focus:border-[#DB84F9] focus:shadow-[0_0_18px_rgba(202,122,255,0.22)] focus:outline-none transition-all";
  const labelClass =
    "text-[10px] font-mono tracking-[0.14em] uppercase text-[#CA7AFF]/85 mb-1.5 block";

  return (
    <PageShell>
      {/* ============ INTERACTIVE HERO ============ */}
      <section className="relative min-h-[52vh] flex items-end overflow-hidden bg-[#04010A] text-white pt-28 md:pt-32 pb-14 md:pb-20">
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
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-[#CA7AFF] flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#CA7AFF]" />
              Interactive Contact Studio
            </motion.p>

            {/* Live Dhaka Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#170034]/80 border border-[#CA7AFF]/30 backdrop-blur-md text-xs font-mono">
              <span
                className={`h-2 w-2 rounded-full ${
                  isOfficeOpen
                    ? "bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse"
                    : "bg-[#CA7AFF]"
                }`}
              />
              <span className="text-[#FFE3FF]">
                {isOfficeOpen ? "Team Online" : "Leave a Brief"}
              </span>
              <span className="text-white/40">·</span>
              <span className="text-white/65 flex items-center gap-1">
                <Clock size={12} className="text-[#CA7AFF]" />
                Dhaka {dhakaTime || "—"}
              </span>
            </div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.035em] leading-[0.93] text-[10vw] sm:text-[7.5vw] lg:text-[5.2rem] break-words max-w-4xl"
          >
            Let&apos;s talk about{" "}
            <span className="violet-text-gradient">your growth.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-5 text-base md:text-lg text-white/70 leading-relaxed max-w-2xl"
          >
            Pick your goals below, chat with us instantly on WhatsApp, or send a tailored project
            brief — our senior team responds within hours.
          </motion.p>
        </div>
      </section>

      {/* ============ QUICK-CONNECT INTERACTIVE CHANNELS ============ */}
      <section className="relative violet-section-deep py-10 md:py-14 border-y border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. Instant WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl violet-luminous-tile flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="h-10 w-10 rounded-xl bg-[#04010A]/55 border border-[#FFE3FF]/35 flex items-center justify-center text-[#FFFCFF]">
                  <MessageCircle size={19} />
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-[#FFE3FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </div>
              <div className="mt-5">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#FFE3FF]/80">
                  Fastest Reply
                </p>
                <p className="mt-1 font-display font-bold text-lg text-[#FFFCFF]">
                  WhatsApp Direct Chat
                </p>
                <p className="text-xs text-[#FFE3FF]/75 mt-0.5">+880 1792-112950</p>
              </div>
            </a>

            {/* 2. Phone + Copy */}
            <div className="p-5 rounded-2xl violet-glass-card flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="h-10 w-10 rounded-xl bg-[#CA7AFF]/18 border border-[#CA7AFF]/30 flex items-center justify-center text-[#CA7AFF]">
                  <Phone size={18} />
                </span>
                <button
                  type="button"
                  onClick={() => copyValue("phone", "+8801792112950")}
                  className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#170034]/80 border border-[#CA7AFF]/30 text-[#FFE3FF] hover:border-[#DB84F9] cursor-pointer transition-colors"
                >
                  {copiedKey === "phone" ? (
                    <>
                      <Check size={11} className="text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={11} /> Copy
                    </>
                  )}
                </button>
              </div>
              <a href="tel:+8801792112950" className="mt-5 block group">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/45">
                  Call Directly
                </p>
                <p className="mt-1 font-display font-bold text-lg text-white group-hover:text-[#DB84F9] transition-colors">
                  +880 1792112950
                </p>
                <p className="text-xs text-white/50 mt-0.5">Sat – Thu · 10 AM – 10 PM</p>
              </a>
            </div>

            {/* 3. Email + Copy */}
            <div className="p-5 rounded-2xl violet-glass-card flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="h-10 w-10 rounded-xl bg-[#CA7AFF]/18 border border-[#CA7AFF]/30 flex items-center justify-center text-[#CA7AFF]">
                  <Mail size={18} />
                </span>
                <button
                  type="button"
                  onClick={() => copyValue("email", "info@cynlex.com")}
                  className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#170034]/80 border border-[#CA7AFF]/30 text-[#FFE3FF] hover:border-[#DB84F9] cursor-pointer transition-colors"
                >
                  {copiedKey === "email" ? (
                    <>
                      <Check size={11} className="text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={11} /> Copy
                    </>
                  )}
                </button>
              </div>
              <a href="mailto:info@cynlex.com" className="mt-5 block group">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/45">
                  Official Email
                </p>
                <p className="mt-1 font-display font-bold text-lg text-white group-hover:text-[#DB84F9] transition-colors">
                  info@cynlex.com
                </p>
                <p className="text-xs text-white/50 mt-0.5">Proposals &amp; partnerships</p>
              </a>
            </div>

            {/* 4. Office Location */}
            <a
              href="https://maps.google.com/?q=House+3+Road+5+F-Block+Mirpur-1+Dhaka+1216+Bangladesh"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl violet-glass-card flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="h-10 w-10 rounded-xl bg-[#CA7AFF]/18 border border-[#CA7AFF]/30 flex items-center justify-center text-[#CA7AFF]">
                  <MapPin size={18} />
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-white/45 group-hover:text-[#DB84F9] transition-colors"
                />
              </div>
              <div className="mt-5">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/45">
                  Dhaka Studio
                </p>
                <p className="mt-1 font-display font-bold text-base text-white group-hover:text-[#DB84F9] transition-colors leading-snug">
                  Mirpur-1, Dhaka 1216
                </p>
                <p className="text-xs text-white/50 mt-0.5">
                  House 3, Road 5, F-Block · Open Maps
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ============ INTERACTIVE BRIEF BUILDER + PROCESS SIDEBAR ============ */}
      <section className="relative violet-section-dark py-16 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* LEFT: Interactive Project Brief Studio */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-8 p-6 sm:p-8 md:p-10 rounded-3xl violet-glass-card relative overflow-hidden"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/65 to-transparent" />

              {/* Form Header */}
              <div className="mb-6">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                  Get in touch
                </h2>
                <p className="text-white/55 text-sm mt-1">
                  We&apos;ll respond within 24 hours
                </p>
              </div>

              {status === "success" ? (
                <div className="py-14 text-center">
                  <div className="h-16 w-16 mx-auto rounded-2xl violet-luminous-tile flex items-center justify-center mb-5">
                    <ShieldCheck size={32} className="text-[#FFFCFF]" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                    Message sent!
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-white/70 max-w-md mx-auto leading-relaxed">
                    We&apos;ve sent a confirmation to your email. We&apos;ll be in touch within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase violet-btn-primary cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Email Address *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClass}
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Phone / WhatsApp Number *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={inputClass}
                        placeholder="+880 1700-000000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Service *</label>
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={inputClass + " appearance-none cursor-pointer"}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23CA7AFF' stroke-width='1.5'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 14px center",
                      }}
                    >
                      <option value="" className="bg-[#0D031E]">Select a service...</option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-[#0D031E]">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Project Details *</label>
                    <textarea
                      required
                      rows={4}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      className={inputClass + " resize-none"}
                      placeholder="Tell us about your project, timeline, and goals..."
                    />
                  </div>

                  {/* Quick Verification + Cloudflare Turnstile */}
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-3.5 py-2">
                        <span className="text-white text-xs font-mono">
                          {mathQ.a} + {mathQ.b} =
                        </span>
                        <input
                          type="number"
                          value={mathQ.answer}
                          onChange={(e) => checkMath(e.target.value)}
                          className="w-12 bg-transparent border-b border-[#CA7AFF]/30 text-white text-xs text-center focus:border-[#DB84F9] focus:outline-none"
                          placeholder="?"
                        />
                        {mathVerified && <ShieldCheck size={14} className="text-[#CA7AFF]" />}
                      </div>
                      <span className="text-[11px] font-mono tracking-[0.12em] uppercase text-white/40">
                        Verify human
                      </span>
                    </div>
                    <TurnstileWidget onVerify={setTurnstileToken} resetSignal={turnstileReset} />
                  </div>

                  <button
                    type="submit"
                    disabled={!canSubmit || status === "submitting"}
                    className={`w-full py-3.5 rounded-full font-semibold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
                      canSubmit && status !== "submitting"
                        ? "violet-btn-primary cursor-pointer"
                        : "bg-[#CA7AFF]/15 text-white/30 border border-[#CA7AFF]/15 cursor-not-allowed"
                    }`}
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 size={15} className="animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={14} />
                      </>
                    )}
                  </button>

                  {status === "error" && <p className="text-xs text-rose-400">{errorMsg}</p>}
                </form>
              )}
            </motion.div>

            {/* RIGHT SIDEBAR: Instant WhatsApp Bridge + What Happens Next */}
            <div className="lg:col-span-4 space-y-6">
              {/* Instant WhatsApp Pre-filled Brief Card */}
              <div className="p-6 sm:p-7 rounded-3xl violet-luminous-tile">
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#FFE3FF]/85">
                  Prefer Instant Chat?
                </span>
                <h3 className="mt-2 font-display font-bold text-xl sm:text-2xl text-[#FFFCFF]">
                  Message us directly on WhatsApp
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#FFE3FF]/80 leading-relaxed">
                  Want a quick reply from our team? Start a direct WhatsApp conversation right now.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[#04010A]/85 hover:bg-[#FFFCFF] text-[#FFFCFF] hover:text-[#04010A] border border-[#FFE3FF]/45 py-3 px-5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all"
                >
                  <MessageCircle size={15} />
                  Open WhatsApp Chat
                  <ArrowUpRight size={14} />
                </a>
              </div>

              {/* What Happens Next Timeline */}
              <div className="p-6 sm:p-7 rounded-3xl violet-glass-card">
                <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#CA7AFF] mb-5">
                  What Happens Next
                </p>
                <div className="space-y-5">
                  {nextSteps.map((s) => (
                    <div key={s.no} className="flex items-start gap-3.5">
                      <span className="font-mono text-[11px] font-semibold h-8 w-8 rounded-xl bg-[#CA7AFF]/18 border border-[#CA7AFF]/35 text-[#FFE3FF] flex items-center justify-center shrink-0">
                        {s.no}
                      </span>
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#DB84F9]">
                          {s.time}
                        </span>
                        <h4 className="font-display font-bold text-base text-white mt-0.5">
                          {s.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-white/60 leading-relaxed mt-1">
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Free Audit Promise */}
              <div className="p-6 rounded-2xl bg-[#0D031E]/80 border border-[#CA7AFF]/20 space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-[#FFE3FF]">
                  <CheckCircle2 size={14} className="text-[#CA7AFF] shrink-0" />
                  <span>Free 30-minute business growth audit</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#FFE3FF]">
                  <CheckCircle2 size={14} className="text-[#CA7AFF] shrink-0" />
                  <span>Transparent BDT pricing — no hidden fees</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#FFE3FF]">
                  <CheckCircle2 size={14} className="text-[#CA7AFF] shrink-0" />
                  <span>Direct access to senior founders &amp; specialists</span>
                </div>
              </div>
            </div>
          </div>

          {/* ============ CONNECT WITH US (SOCIAL PROFILES) ============ */}
          <div className="mt-14 sm:mt-16 rounded-3xl p-6 sm:p-8 md:p-10 violet-glass-card">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#CA7AFF]">
                  Social Profiles
                </span>
                <h2 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                  Connect With Us
                </h2>
              </div>
              <p className="text-sm text-white/60 max-w-md">
                Follow Cynlex Digital for growth breakdowns, case studies, and direct updates across our official channels.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {socialProfiles.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#06010F]/80 border border-[#CA7AFF]/20 hover:border-[#CA7AFF]/60 hover:bg-[#170034]/65 transition-all duration-200"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-11 w-11 rounded-full bg-[#CA7AFF]/15 border border-[#CA7AFF]/35 text-[#FFE3FF] group-hover:bg-[#CA7AFF]/25 group-hover:border-[#DB84F9] flex items-center justify-center shrink-0 transition-colors">
                      {social.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-base text-white group-hover:text-[#FFE3FF] truncate">
                        {social.name}
                      </p>
                      <p className="text-xs font-mono text-white/50 truncate">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-white/40 group-hover:text-[#CA7AFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
