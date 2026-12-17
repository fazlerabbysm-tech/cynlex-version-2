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
  Sparkles,
  Video,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import TurnstileWidget from "@/components/site/turnstile-widget";

const serviceOptions = [
  "Launch Starter (৳25K)",
  "Organic Growth (৳45K/mo)",
  "Full-Scale Dominance (৳85K/mo)",
  "Website Development",
  "Meta Ads",
  "Google Ads",
  "SEO",
  "Free Growth Audit",
];

const budgetOptions = [
  "Under ৳30,000",
  "৳30,000 – ৳60,000",
  "৳60,000 – ৳1,00,000",
  "৳1,00,000+",
  "Flexible / Need Advice",
];

const contactChannels = [
  { id: "WhatsApp", label: "WhatsApp", icon: MessageCircle },
  { id: "Phone Call", label: "Phone Call", icon: Phone },
  { id: "Google Meet", label: "Google Meet", icon: Video },
  { id: "Email", label: "Email", icon: Mail },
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
  const [selectedServices, setSelectedServices] = useState<string[]>(["Free Growth Audit"]);
  const [selectedBudget, setSelectedBudget] = useState<string>("৳30,000 – ৳60,000");
  const [preferredChannel, setPreferredChannel] = useState<string>("WhatsApp");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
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

  const toggleService = (svc: string) => {
    setSelectedServices((prev) =>
      prev.includes(svc)
        ? prev.length > 1
          ? prev.filter((s) => s !== svc)
          : prev
        : [...prev, svc]
    );
  };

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

  // Interactive progress score
  const completionPct = useMemo(() => {
    let score = 20; // services + budget + channel defaults
    if (form.name.trim()) score += 20;
    if (form.phone.trim()) score += 20;
    if (form.email.trim()) score += 15;
    if (form.details.trim()) score += 15;
    if (mathVerified) score += 10;
    return score;
  }, [form, mathVerified]);

  const canSubmit =
    form.name.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    selectedServices.length > 0 &&
    form.details.trim() &&
    mathVerified &&
    Boolean(turnstileToken);

  // Dynamic WhatsApp link prefilled with visitor's interactive selections
  const whatsappUrl = useMemo(() => {
    const text = [
      `Assalamu Alaikum Cynlex Digital!`,
      form.name.trim() ? `Name: ${form.name.trim()}` : null,
      `Interested in: ${selectedServices.join(", ")}`,
      `Budget Range: ${selectedBudget}`,
      form.website.trim() ? `Website/Page: ${form.website.trim()}` : null,
      form.details.trim() ? `Details: ${form.details.trim()}` : "I'd love to discuss a growth strategy for my business.",
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/8801792112950?text=${encodeURIComponent(text)}`;
  }, [form, selectedServices, selectedBudget]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setStatus("submitting");
    setErrorMsg("");

    const compiledDetails = [
      `Services Selected: ${selectedServices.join(", ")}`,
      `Estimated Budget: ${selectedBudget}`,
      `Preferred Contact Channel: ${preferredChannel}`,
      form.website.trim() ? `Website / Page: ${form.website.trim()}` : "Website: Not provided",
      "",
      "Project Details:",
      form.details.trim(),
    ].join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: selectedServices.join(" + "),
          details: compiledDetails,
          mathAnswer: mathQ.answer,
          mathExpected: mathQ.a + mathQ.b,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", website: "", details: "" });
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

              {/* Header + Live Progress Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] uppercase text-[#CA7AFF]">
                    <Sparkles size={12} />
                    Interactive Project Brief
                  </span>
                  <h2 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                    Build your custom inquiry
                  </h2>
                </div>
                <div className="text-right">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/50 block">
                    Brief Readiness
                  </span>
                  <span className="font-display font-bold text-lg violet-text-gradient">
                    {completionPct}%
                  </span>
                </div>
              </div>

              {/* Readiness progress track */}
              <div className="h-1.5 w-full rounded-full bg-[#170034] overflow-hidden mb-8">
                <motion.div
                  animate={{ width: `${completionPct}%` }}
                  transition={{ duration: 0.35 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#8B3DFF] via-[#CA7AFF] to-[#FFE3FF] shadow-[0_0_12px_rgba(202,122,255,0.8)]"
                />
              </div>

              {status === "success" ? (
                <div className="py-14 text-center">
                  <div className="h-16 w-16 mx-auto rounded-2xl violet-luminous-tile flex items-center justify-center mb-5">
                    <ShieldCheck size={32} className="text-[#FFFCFF]" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                    Brief Sent Successfully!
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-white/70 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. Our senior team will connect with you via{" "}
                    <span className="text-[#DB84F9] font-semibold">{preferredChannel}</span> within
                    hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase violet-btn-primary cursor-pointer"
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7">
                  {/* 1. Multi-select Service Chips */}
                  <div>
                    <label className={labelClass}>
                      01 · What can we help you with? (Select one or more) *
                    </label>
                    <div className="flex flex-wrap gap-2.5 mt-2">
                      {serviceOptions.map((svc) => {
                        const active = selectedServices.includes(svc);
                        return (
                          <button
                            key={svc}
                            type="button"
                            onClick={() => toggleService(svc)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-250 cursor-pointer ${
                              active
                                ? "bg-gradient-to-r from-[#8B3DFF] to-[#CA7AFF] text-[#FFFCFF] border border-[#FFE3FF]/50 shadow-[0_0_20px_rgba(168,85,247,0.45)]"
                                : "bg-[#06010F]/70 text-white/70 border border-[#CA7AFF]/25 hover:border-[#CA7AFF]/60 hover:text-white"
                            }`}
                          >
                            {active && <Check size={12} strokeWidth={2.8} />}
                            {svc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Budget Range Selector */}
                  <div>
                    <label className={labelClass}>02 · Estimated Monthly / Project Budget</label>
                    <div className="flex flex-wrap gap-2.5 mt-2">
                      {budgetOptions.map((b) => {
                        const active = selectedBudget === b;
                        return (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setSelectedBudget(b)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all duration-250 cursor-pointer ${
                              active
                                ? "bg-[#CA7AFF]/25 text-[#FFE3FF] border border-[#DB84F9] shadow-[0_0_18px_rgba(202,122,255,0.28)]"
                                : "bg-[#06010F]/70 text-white/60 border border-[#CA7AFF]/20 hover:border-[#CA7AFF]/50 hover:text-white"
                            }`}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Preferred Channel Toggle */}
                  <div>
                    <label className={labelClass}>03 · How should we contact you?</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-2">
                      {contactChannels.map((ch) => {
                        const Icon = ch.icon;
                        const active = preferredChannel === ch.id;
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => setPreferredChannel(ch.id)}
                            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                              active
                                ? "bg-[#CA7AFF]/25 text-[#FFFCFF] border border-[#DB84F9]"
                                : "bg-[#06010F]/70 text-white/65 border border-[#CA7AFF]/20 hover:border-[#CA7AFF]/50"
                            }`}
                          >
                            <Icon size={14} className={active ? "text-[#FFE3FF]" : "text-[#CA7AFF]"} />
                            {ch.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Personal Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Email Address *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClass}
                        placeholder="you@company.com"
                      />
                    </div>
                    <div>
                      <label className={labelClass}>
                        Website / Facebook Page{" "}
                        <span className="text-white/30 normal-case">(optional)</span>
                      </label>
                      <input
                        type="text"
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                        className={inputClass}
                        placeholder="https://yourbusiness.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Tell us about your business &amp; goals *</label>
                    <textarea
                      required
                      rows={4}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      className={inputClass + " resize-none"}
                      placeholder="What are your main targets for the next 3–6 months? (more sales, new website, fixing low traffic, etc.)"
                    />
                  </div>

                  {/* Cloudflare Turnstile */}
                  <div>
                    <TurnstileWidget onVerify={setTurnstileToken} resetSignal={turnstileReset} />
                  </div>

                  {/* Math verification + Submit */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-2.5">
                        <span className="text-white text-xs font-mono">
                          {mathQ.a} + {mathQ.b} =
                        </span>
                        <input
                          type="number"
                          value={mathQ.answer}
                          onChange={(e) => checkMath(e.target.value)}
                          className="w-14 bg-transparent border-b border-[#CA7AFF]/35 text-white text-xs text-center focus:border-[#DB84F9] focus:outline-none"
                          placeholder="?"
                        />
                        {mathVerified && <ShieldCheck size={15} className="text-[#CA7AFF]" />}
                      </div>
                      <span className="text-[11px] font-mono tracking-[0.12em] uppercase text-white/40">
                        Verify human
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={!canSubmit || status === "submitting"}
                      className={`inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 ${
                        canSubmit && status !== "submitting"
                          ? "violet-btn-primary cursor-pointer"
                          : "bg-[#CA7AFF]/15 text-white/30 border border-[#CA7AFF]/15 cursor-not-allowed"
                      }`}
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" /> Sending...
                        </>
                      ) : (
                        <>
                          Send Project Brief <Send size={14} />
                        </>
                      )}
                    </button>
                  </div>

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
                  Send this brief directly on WhatsApp
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#FFE3FF]/80 leading-relaxed">
                  We automatically attach your selected services ({selectedServices.length}) and
                  budget ({selectedBudget}) so you don&apos;t have to type twice.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[#04010A]/85 hover:bg-[#FFFCFF] text-[#FFFCFF] hover:text-[#04010A] border border-[#FFE3FF]/45 py-3 px-5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all"
                >
                  <MessageCircle size={15} />
                  Open Pre-filled WhatsApp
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
        </div>
      </section>
    </PageShell>
  );
}
