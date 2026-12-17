"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import TurnstileWidget from "@/components/site/turnstile-widget";

const steps = [
  {
    no: "01",
    title: "Introduce a Business",
    desc: "Know someone who needs a website, SEO, Meta Ads, or Google Ads? Connect them with us.",
  },
  {
    no: "02",
    title: "We Close & Deliver",
    desc: "Our senior team handles the consultation, strategy, and complete execution.",
  },
  {
    no: "03",
    title: "You Earn Profit Share",
    desc: "Get paid directly via bKash, Nagad, or Bank Transfer — with higher % on every new referral.",
  },
];

const tiers = [
  {
    badge: "Level 01 · Starter",
    referrals: "1st – 2nd Referral",
    rate: "20%",
    unit: "Project Profit Share",
    note: "Start earning right from your very first closed project.",
    featured: false,
  },
  {
    badge: "Level 02 · Growing",
    referrals: "3rd – 5th Referral",
    rate: "25%",
    unit: "Project Profit Share",
    note: "Your commission jumps automatically as you keep referring.",
    featured: true,
  },
  {
    badge: "Level 03 · Elite Partner",
    referrals: "6+ Referrals",
    rate: "30%",
    unit: "Project Profit Share",
    note: "Maximum profit share, recurring bonuses & priority payouts.",
    featured: false,
  },
];

export default function ReferAndEarnPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    referralNote: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [mathQ, setMathQ] = useState({ a: 2, b: 3, answer: "" });
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);

  useEffect(() => {
    const a = Math.floor(Math.random() * 8) + 2;
    const b = Math.floor(Math.random() * 8) + 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMathQ({ a, b, answer: "" });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setErrorMsg("Please enter your name, phone number, and email address.");
      return;
    }

    if (parseInt(mathQ.answer, 10) !== mathQ.a + mathQ.b) {
      setErrorMsg("Please solve the quick verification math correctly.");
      return;
    }

    if (!turnstileToken) {
      setErrorMsg("Please complete the Cloudflare security check.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/referral", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          referralNote: form.referralNote.trim(),
          mathAnswer: mathQ.answer,
          mathExpected: mathQ.a + mathQ.b,
          turnstileToken,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setTurnstileToken(null);
      setTurnstileReset((n) => n + 1);
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again or reach us on WhatsApp.");
    }
  };

  return (
    <PageShell>
      {/* ============ COMPACT HERO ============ */}
      <section className="relative overflow-hidden bg-[#04010A] text-white pt-28 md:pt-36 pb-14 md:pb-18">
        <div className="absolute inset-0 bg-gradient-to-br from-[#04010A] via-[#170034]/90 to-[#7D53C3]/35" />
        <div
          className="pointer-events-none absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full opacity-45 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 45%, transparent 72%)",
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-[460px] h-[460px] rounded-full opacity-35 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #DB84F9 0%, #572F88 45%, transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6 md:px-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm tracking-[0.24em] uppercase px-4 py-1.5 rounded-full bg-[#CA7AFF]/15 border border-[#CA7AFF]/35 text-[#FFE3FF]"
          >
            <Sparkles size={13} className="text-[#CA7AFF]" />
            Cynlex Refer &amp; Earn
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-6 font-display font-bold tracking-[-0.035em] leading-[0.95] text-4xl sm:text-6xl lg:text-[4.6rem] text-[#FFFCFF]"
          >
            Refer a client.{" "}
            <span className="violet-text-gradient">
              Earn growing profit share.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-5 text-base sm:text-lg md:text-xl text-white/75 leading-relaxed max-w-2xl mx-auto"
          >
            Introduce businesses looking for Web Development, SEO, Meta Ads, or Google Ads. Earn a
            direct project profit share — and watch your commission rate climb with every referral.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-8 flex items-center justify-center"
          >
            <a
              href="#referral-cta"
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary"
            >
              <span className="text-sm font-semibold tracking-wider uppercase">
                Join &amp; Refer Now
              </span>
              <span className="h-9 w-9 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors">
                <ArrowDown size={16} />
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ============ COMPACT HOW IT WORKS + GROWING COMMISSION TIERS ============ */}
      <section className="relative violet-section-dark py-14 md:py-20 border-t border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6 md:px-10 space-y-14">
          {/* 3-Step Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map((s, i) => (
              <motion.div
                key={s.no}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 rounded-2xl violet-glass-card"
              >
                <span className="font-mono text-xs tracking-[0.22em] text-[#CA7AFF]">
                  {s.no}
                </span>
                <h2 className="mt-2.5 font-display font-bold text-xl text-[#FFFCFF]">
                  {s.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-white/70 leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Growing Commission Ladder */}
          <div>
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.22em] uppercase text-[#CA7AFF]">
                <TrendingUp size={14} />
                Escalating Commission Ladder
              </span>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-4xl text-[#FFFCFF] tracking-tight">
                More referrals,{" "}
                <span className="violet-text-gradient">higher percentage.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {tiers.map((t, i) => (
                <motion.div
                  key={t.badge}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`relative p-6 sm:p-7 rounded-3xl flex flex-col justify-between ${
                    t.featured
                      ? "bg-gradient-to-b from-[#2A0E57]/90 via-[#15052E]/95 to-[#0A0218] border border-[#CA7AFF]/65 shadow-[0_0_45px_rgba(168,85,247,0.28)]"
                      : "violet-glass-card"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#CA7AFF]">
                        {t.badge}
                      </span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/8 border border-white/15 text-white/80">
                        {t.referrals}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-2.5">
                      <span className="font-display font-bold text-5xl sm:text-6xl tracking-tight violet-text-gradient">
                        {t.rate}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-[0.14em] text-white/60">
                        {t.unit}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                      {t.note}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ DEDICATED REFERRAL PARTNER CTA FORM ============ */}
      <section
        id="referral-cta"
        className="relative violet-section-deep py-16 md:py-24 border-t border-[#CA7AFF]/20 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] opacity-28 blur-[130px]"
          style={{ background: "radial-gradient(ellipse, #CA7AFF 0%, transparent 70%)" }}
        />

        <div className="relative z-10 mx-auto max-w-[820px] px-5 sm:px-6 md:px-10">
          <div className="relative rounded-3xl overflow-hidden violet-glass-card p-6 sm:p-9 md:p-11">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/70 to-transparent" />

            <div className="mb-8 text-center">
              <span className="font-mono text-xs tracking-[0.24em] uppercase text-[#CA7AFF]">
                Partner Registration &amp; Quick Referral
              </span>
              <h2 className="mt-2.5 font-display font-bold text-3xl sm:text-4xl text-[#FFFCFF] tracking-tight">
                Start earning with{" "}
                <span className="violet-text-gradient">Cynlex Digital</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/70 max-w-xl mx-auto">
                Leave your phone number and email below. We&apos;ll register you as an official
                referral partner and coordinate payouts directly with you.
              </p>
            </div>

            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-7 rounded-2xl bg-[#0D031E]/90 border border-emerald-400/40 text-center space-y-4"
              >
                <div className="mx-auto h-14 w-14 rounded-full bg-emerald-400/15 border border-emerald-400/45 flex items-center justify-center text-emerald-300">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#FFFCFF]">
                  You&apos;re Registered!
                </h3>
                <p className="text-sm sm:text-base text-white/75 max-w-md mx-auto leading-relaxed">
                  We&apos;ve received your referral partner details under{" "}
                  <strong className="text-[#FFE3FF]">{form.phone}</strong> and{" "}
                  <strong className="text-[#FFE3FF]">{form.email}</strong>. Our team will reach out
                  within 24 hours to get you started. A confirmation email has been sent to you.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/8801792112950?text=${encodeURIComponent(
                      `Hi Cynlex Digital, I just joined the Refer & Earn program. Name: ${form.name}, Phone: ${form.phone}, Email: ${form.email}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-emerald-400/45 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25 transition-all"
                  >
                    <MessageCircle size={15} />
                    Connect on WhatsApp
                    <ArrowUpRight size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ name: "", phone: "", email: "", referralNote: "" });
                      setMathQ((prev) => ({ ...prev, answer: "" }));
                      setStatus("idle");
                    }}
                    className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-white/15 bg-white/5 text-white/80 hover:text-white transition-colors cursor-pointer"
                  >
                    Submit Another
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="ref-name"
                    className="block font-mono text-xs tracking-[0.16em] uppercase text-[#CA7AFF] mb-2"
                  >
                    Your Full Name *
                  </label>
                  <input
                    id="ref-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Tanvir Ahmed"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#060110]/90 border border-[#CA7AFF]/28 text-white placeholder:text-white/35 focus:outline-none focus:border-[#CA7AFF] focus:ring-1 focus:ring-[#CA7AFF]/50 transition-all text-base"
                  />
                </div>

                {/* Phone Number + Email Address (BOTH Required) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ref-phone"
                      className="block font-mono text-xs tracking-[0.16em] uppercase text-[#CA7AFF] mb-2"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="ref-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#060110]/90 border border-[#CA7AFF]/28 text-white placeholder:text-white/35 focus:outline-none focus:border-[#CA7AFF] focus:ring-1 focus:ring-[#CA7AFF]/50 transition-all text-base"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="ref-email"
                      className="block font-mono text-xs tracking-[0.16em] uppercase text-[#CA7AFF] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="ref-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#060110]/90 border border-[#CA7AFF]/28 text-white placeholder:text-white/35 focus:outline-none focus:border-[#CA7AFF] focus:ring-1 focus:ring-[#CA7AFF]/50 transition-all text-base"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ref-note"
                    className="block font-mono text-xs tracking-[0.16em] uppercase text-white/60 mb-2"
                  >
                    Have a Client to Refer Already? (Optional)
                  </label>
                  <textarea
                    id="ref-note"
                    rows={3}
                    value={form.referralNote}
                    onChange={(e) => setForm({ ...form, referralNote: e.target.value })}
                    placeholder="Share the business name, what service they need, or leave blank just to join the program..."
                    className="w-full px-4 py-3 rounded-xl bg-[#060110]/90 border border-[#CA7AFF]/25 text-white placeholder:text-white/35 focus:outline-none focus:border-[#CA7AFF] focus:ring-1 focus:ring-[#CA7AFF]/50 transition-all text-base resize-none"
                  />
                </div>

                {/* Quick Math Verification */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#080214]/80 border border-[#CA7AFF]/20">
                  <div className="flex items-center gap-2.5 text-sm text-white/80">
                    <ShieldCheck size={17} className="text-[#CA7AFF] shrink-0" />
                    <span>
                      Quick check: What is{" "}
                      <strong className="text-[#FFE3FF]">
                        {mathQ.a} + {mathQ.b}
                      </strong>
                      ?
                    </span>
                  </div>
                  <input
                    type="number"
                    required
                    value={mathQ.answer}
                    onChange={(e) => setMathQ({ ...mathQ, answer: e.target.value })}
                    placeholder="Answer"
                    className="w-full sm:w-28 px-3.5 py-2 rounded-lg bg-[#04010A] border border-[#CA7AFF]/35 text-white text-center font-mono focus:outline-none focus:border-[#CA7AFF]"
                  />
                </div>

                {/* Cloudflare Turnstile */}
                <div>
                  <TurnstileWidget onVerify={setTurnstileToken} resetSignal={turnstileReset} />
                </div>

                {errorMsg && (
                  <p className="text-sm text-rose-300 bg-rose-500/10 border border-rose-400/30 px-4 py-3 rounded-xl">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full text-sm sm:text-base font-semibold tracking-wider uppercase violet-btn-primary cursor-pointer disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Join Refer &amp; Earn Program</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
