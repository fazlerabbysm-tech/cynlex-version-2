"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, ShieldCheck, Loader2 } from "lucide-react";
import PageShell from "@/components/site/page-shell";

const services = [
  "Website Development",
  "Meta Ads",
  "Google Ads",
  "Search Engine Optimization",
  "Free Business Growth Consultation",
  "Other / Not sure",
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", details: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [mathQ, setMathQ] = useState({ a: 0, b: 0, answer: "" });
  const [mathVerified, setMathVerified] = useState(false);

  useEffect(() => {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    setMathQ({ a, b, answer: "" });
    setMathVerified(false);
  }, []);

  const checkMath = (val: string) => {
    const num = parseInt(val, 10);
    setMathQ((prev) => ({ ...prev, answer: val }));
    setMathVerified(num === mathQ.a + mathQ.b);
  };

  const canSubmit =
    form.name.trim() &&
    form.email.trim() &&
    form.service &&
    form.details.trim() &&
    mathVerified;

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
          phone: form.phone || "Not provided",
          mathAnswer: mathQ.answer,
          mathExpected: mathQ.a + mathQ.b,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setTimeout(() => {
          setForm({ name: "", email: "", phone: "", service: "", details: "" });
          setStatus("idle");
        }, 2500);
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  const inputClass = "w-full bg-[#0A1424]/60 border border-[rgba(46, 196, 182, 0.15)] rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/25 focus:border-[#2EC4B6] focus:outline-none transition-colors";
  const labelClass = "text-[10px] font-mono tracking-[0.12em] uppercase text-white/40 mb-1.5 block";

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
            Contact Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[10vw] md:text-[7vw] lg:text-[5.5vw] break-words max-w-4xl"
          >
            Let&apos;s talk about <span className="text-[#2EC4B6] italic font-light">your growth</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-white/70 leading-relaxed max-w-2xl"
          >
            Book a free 30-minute strategy call. We&apos;ll audit your current marketing, identify quick
            wins, and show you exactly how we&apos;d help you grow — no strings attached.
          </motion.p>
        </div>
      </section>

      {/* CONTACT INFO + FORM */}
      <section className="bg-[#152238] py-20 md:py-32 border-b border-[rgba(46, 196, 182, 0.15)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Left: Contact info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#2EC4B6] flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-[#2EC4B6]" />
                Get in touch
              </span>
              <h2 className="font-display font-bold text-3xl md:text-5xl lg:text-6xl tracking-tight mb-8">
                Reach us directly
              </h2>

              <div className="space-y-6">
                <a
                  href="mailto:info@cynlex.com"
                  className="group flex items-start gap-4 p-5 border border-[rgba(46, 196, 182, 0.15)] hover:border-[#2EC4B6] hover:bg-[#2EC4B6]/5 transition-all duration-300 rounded-lg"
                >
                  <span className="h-10 w-10 rounded-full bg-[#2EC4B6]/20 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-[#2EC4B6]" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#2EC4B6] mb-1">Email</p>
                    <p className="text-base md:text-lg text-white group-hover:text-[#2EC4B6] transition-colors">
                      info@cynlex.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+8801792112950"
                  className="group flex items-start gap-4 p-5 border border-[rgba(46, 196, 182, 0.15)] hover:border-[#2EC4B6] hover:bg-[#2EC4B6]/5 transition-all duration-300 rounded-lg"
                >
                  <span className="h-10 w-10 rounded-full bg-[#2EC4B6]/20 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-[#2EC4B6]" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#2EC4B6] mb-1">Phone</p>
                    <p className="text-base md:text-lg text-white group-hover:text-[#2EC4B6] transition-colors">
                      +880 1792112950
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-5 border border-[rgba(46, 196, 182, 0.15)] rounded-lg">
                  <span className="h-10 w-10 rounded-full bg-[#2EC4B6]/20 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-[#2EC4B6]" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#2EC4B6] mb-1">Office</p>
                    <p className="text-base md:text-lg text-white">
                      House 3, Road No. 5, F-Block,<br />Mirpur-1, Dhaka 1216, Bangladesh
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 p-6 border border-[#2EC4B6]/30 rounded-lg bg-[#2EC4B6]/5">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#2EC4B6] mb-2">
                  Free Consultation
                </p>
                <p className="text-sm md:text-base text-white/70">
                  Book a free 30-minute strategy call. No commitment, no pressure — just expert advice
                  on how to grow your business online.
                </p>
              </div>
            </motion.div>

            {/* Right: Contact form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-6 md:p-8 border border-[rgba(46, 196, 182, 0.15)] rounded-2xl bg-[#0A1424]/60 backdrop-blur-sm"
            >
              {status === "success" ? (
                <div className="py-16 text-center">
                  <div className="h-16 w-16 mx-auto rounded-full bg-[#2EC4B6]/20 flex items-center justify-center mb-4">
                    <ShieldCheck size={32} className="text-[#2EC4B6]" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-2">Message sent!</h3>
                  <p className="text-white/60 text-sm">
                    We&apos;ve received your message. We&apos;ll be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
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
                    <label className={labelClass}>
                      Phone Number <span className="text-white/25 normal-case">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputClass}
                      placeholder="+880 1XXX XXXXXX"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Service *</label>
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={inputClass + " appearance-none cursor-pointer"}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23C71F42' stroke-width='1.5'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 14px center",
                      }}
                    >
                      <option value="" className="bg-[#152238]">Select a service...</option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-[#152238]">{s}</option>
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

                  {/* Math captcha */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex items-center gap-2 bg-[#0A1424]/60 border border-[rgba(46, 196, 182, 0.15)] rounded-lg px-3 py-2.5">
                      <span className="text-white text-xs font-mono">{mathQ.a} + {mathQ.b} =</span>
                      <input
                        type="number"
                        value={mathQ.answer}
                        onChange={(e) => checkMath(e.target.value)}
                        className="w-12 bg-transparent border-b border-[rgba(46, 196, 182, 0.15)] text-white text-xs text-center focus:border-[#2EC4B6] focus:outline-none"
                        placeholder="?"
                      />
                      {mathVerified && <ShieldCheck size={14} className="text-[#2EC4B6]" />}
                    </div>
                    <span className="text-xs font-mono tracking-[0.15em] uppercase text-white/40">
                      Solve to verify
                    </span>
                  </div>

                  {status === "error" && (
                    <p className="text-xs text-red-400">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={!canSubmit || status === "submitting"}
                    className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-lg font-medium text-sm tracking-wide uppercase transition-all duration-300 ${
                      canSubmit && status !== "submitting"
                        ? "bg-[#2EC4B6] text-white hover:bg-[#1A8C81]"
                        : "bg-[rgba(46, 196, 182, 0.15)] text-white/25 cursor-not-allowed"
                    }`}
                  >
                    {status === "submitting" ? (
                      <><Loader2 size={16} className="animate-spin" /> Sending...</>
                    ) : (
                      <>Send <Send size={14} /></>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
