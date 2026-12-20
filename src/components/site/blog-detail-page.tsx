"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Link2,
  Quote,
  Sparkles,
} from "lucide-react";
import { blogPosts, type BlogPost } from "@/data/blog";

interface Props {
  post: BlogPost;
  allPosts?: BlogPost[];
}

function renderInlineLinks(text: string) {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2].trim();
    const isInternal = href.startsWith("/");
    if (isInternal) {
      parts.push(
        <Link
          key={`${match.index}-${href}`}
          href={href}
          className="text-[#DB84F9] underline decoration-[#CA7AFF]/50 underline-offset-4 hover:text-[#FFE3FF] transition-colors"
        >
          {label}
        </Link>
      );
    } else {
      parts.push(
        <a
          key={`${match.index}-${href}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#DB84F9] underline decoration-[#CA7AFF]/50 underline-offset-4 hover:text-[#FFE3FF] transition-colors"
        >
          {label}
        </a>
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts.length > 0 ? parts : text;
}

export default function BlogDetailPage({ post, allPosts }: Props) {
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const pool = allPosts && allPosts.length > 0 ? allPosts : blogPosts;
  const currentIndex = Math.max(0, pool.findIndex((p) => p.slug === post.slug));
  const prevPost = pool[(currentIndex - 1 + pool.length) % pool.length];
  const nextPost = pool[(currentIndex + 1) % pool.length];
  const relatedPosts = pool.filter((p) => p.slug !== post.slug);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored silently
    }
  };

  return (
    <div className="relative">
      {/* Top reading progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#8B3DFF] via-[#CA7AFF] to-[#FFE3FF] origin-left z-[60] shadow-[0_0_12px_rgba(202,122,255,0.85)]"
      />

      {/* ============ EDITORIAL ARTICLE HERO ============ */}
      <section className="relative overflow-hidden bg-[#04010A] text-white pt-28 md:pt-36 pb-12 md:pb-16 border-b border-[#CA7AFF]/20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#04010A] via-[#170034]/85 to-[#7D53C3]/30" />
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full opacity-40 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #CA7CF4 0%, #7D53C3 45%, transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6 md:px-10">
          {/* Top Breadcrumb + Meta */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-white/65 hover:text-[#DB84F9] transition-colors"
            >
              <ArrowLeft size={14} />
              Back to Blog
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono tracking-[0.14em] uppercase text-white/65">
              <span className="px-3 py-1 rounded-full bg-[#CA7AFF]/18 border border-[#CA7AFF]/35 text-[#FFE3FF]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={12} className="text-[#CA7AFF]" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={12} className="text-[#CA7AFF]" />
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display font-bold tracking-[-0.03em] leading-[1.04] text-3xl sm:text-5xl lg:text-[3.6rem] text-[#FFFCFF]"
          >
            {post.title}
          </motion.h1>

          <p className="mt-5 text-base sm:text-lg md:text-xl text-white/75 leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          {/* Author & Share Strip */}
          <div className="mt-8 pt-6 border-t border-[#CA7AFF]/18 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/favicon.png?v=2"
                alt="Cynlex Digital"
                className="h-9 w-9 rounded-xl object-contain bg-[#120426] p-1.5 border border-[#CA7AFF]/35"
              />
              <p className="font-display font-bold text-base text-[#FFFCFF]">
                {post.author.name}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono tracking-[0.16em] uppercase bg-[#120426]/90 border border-[#CA7AFF]/30 text-[#FFE3FF] hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-400" />
                  Link Copied
                </>
              ) : (
                <>
                  <Link2 size={14} className="text-[#CA7AFF]" />
                  Share Article
                </>
              )}
            </button>
          </div>

          {/* Single Editorial Cover Image */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="mt-9 relative aspect-[16/9] max-h-[520px] w-full rounded-3xl overflow-hidden violet-glass-card"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/65 to-transparent z-20" />
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04010A]/55 via-transparent to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* ============ 2-COLUMN ARTICLE READER ============ */}
      <section className="relative violet-section-dark py-14 md:py-22">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* LEFT STICKY TABLE OF CONTENTS + TAGS + CTA */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-6">
              <div className="p-6 rounded-2xl violet-glass-card">
                <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#CA7AFF] mb-4">
                  In This Article
                </p>
                <nav className="space-y-2.5">
                  <a
                    href="#key-takeaways"
                    className="group flex items-center gap-3 py-1 text-sm text-white/70 hover:text-[#FFE3FF] transition-colors"
                  >
                    <span className="font-mono text-xs text-[#CA7AFF]/75 group-hover:text-[#DB84F9]">
                      00
                    </span>
                    <span className="font-medium">Key Takeaways</span>
                  </a>
                  {post.sections.map((sec, idx) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="group flex items-start gap-3 py-1 text-sm text-white/70 hover:text-[#FFE3FF] transition-colors"
                    >
                      <span className="font-mono text-xs text-[#CA7AFF]/75 group-hover:text-[#DB84F9] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="font-medium leading-snug">{sec.heading}</span>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Tags */}
              <div className="p-6 rounded-2xl violet-glass-card">
                <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#CA7AFF] mb-3.5">
                  Topics
                </p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#170034]/80 border border-[#CA7AFF]/25 text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Compact Consultation Box */}
              <div className="p-6 rounded-2xl violet-luminous-tile">
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#FFE3FF]/85">
                  Need Hands-On Help?
                </p>
                <p className="mt-2 font-display font-bold text-lg text-[#FFFCFF] leading-snug">
                  Get a free 30-min audit for your brand.
                </p>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#04010A]/85 hover:bg-[#FFFCFF] text-[#FFFCFF] hover:text-[#04010A] border border-[#FFE3FF]/50 transition-all cursor-pointer"
                >
                  Book Free Call
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </aside>

            {/* RIGHT EDITORIAL ARTICLE BODY */}
            <article className="lg:col-span-9 max-w-[820px] space-y-12 md:space-y-14">
              {/* Key Takeaways Box */}
              <div
                id="key-takeaways"
                className="scroll-mt-28 p-6 sm:p-8 rounded-3xl violet-glass-card"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] uppercase text-[#CA7AFF]">
                  <Sparkles size={13} />
                  Key Takeaways
                </span>
                <ul className="mt-4 space-y-3.5">
                  {post.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-base sm:text-[17px] text-white/85 leading-relaxed"
                    >
                      <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Structured Article Sections */}
              {post.sections.map((sec, idx) => (
                <div key={sec.id} id={sec.id} className="scroll-mt-28 space-y-5">
                  <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#CA7AFF]">
                    0{idx + 1} — Section
                  </span>
                  <h2 className="font-display font-bold tracking-[-0.025em] leading-[1.12] text-2xl sm:text-3xl md:text-4xl text-[#FFFCFF]">
                    {sec.heading}
                  </h2>

                  <div className="space-y-5">
                    {sec.paragraphs.map((para, pIdx) =>
                      para.startsWith("### ") ? (
                        <h3
                          key={pIdx}
                          className="font-display font-bold text-xl sm:text-2xl text-[#FFE3FF] pt-2"
                        >
                          {renderInlineLinks(para.slice(4))}
                        </h3>
                      ) : (
                        <p
                          key={pIdx}
                          className="text-base sm:text-[18px] text-white/80 leading-[1.82]"
                        >
                          {renderInlineLinks(para)}
                        </p>
                      )
                    )}
                  </div>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-4 space-y-3.5 p-6 rounded-2xl bg-[#0D031E]/80 border border-[#CA7AFF]/20">
                      {sec.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3.5 text-base sm:text-[17px] text-white/85 leading-relaxed"
                        >
                          <span className="mt-2 h-2 w-2 rounded-full bg-[#CA7AFF] shadow-[0_0_8px_#CA7AFF] shrink-0" />
                          <span>{renderInlineLinks(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="p-6 rounded-2xl bg-gradient-to-r from-[#220947]/80 to-[#110424]/85 border-l-4 border-[#CA7AFF] border-y border-r border-y-[#CA7AFF]/20 border-r-[#CA7AFF]/20">
                      <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#DB84F9]">
                        {sec.callout.label}
                      </span>
                      <p className="mt-2 text-base sm:text-[17px] text-[#FFFCFF]/90 leading-relaxed">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              {/* Editorial Pull Quote */}
              {post.quote && (
                <div className="p-7 sm:p-9 rounded-3xl violet-glass-card">
                  <Quote size={30} className="text-[#CA7AFF]/50 mb-4" />
                  <blockquote className="font-display text-xl sm:text-2xl text-[#FFFCFF] leading-relaxed">
                    &ldquo;{post.quote.text}&rdquo;
                  </blockquote>
                  <p className="mt-4 pt-4 border-t border-[#CA7AFF]/20 font-mono text-xs tracking-[0.16em] uppercase text-[#CA7AFF]">
                    — {post.quote.attribution}
                  </p>
                </div>
              )}

              {/* Bottom Article CTA */}
              <div className="p-7 sm:p-9 rounded-3xl violet-luminous-tile flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#FFE3FF]/85">
                    Ready To Apply This?
                  </span>
                  <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#FFFCFF]">
                    Let&apos;s build your growth engine.
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
                  className="inline-flex items-center gap-2.5 bg-[#04010A]/85 hover:bg-[#FFFCFF] text-[#FFFCFF] hover:text-[#04010A] border border-[#FFE3FF]/50 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all cursor-pointer shrink-0"
                >
                  Book Strategy Call
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============ PREV / NEXT + MORE ARTICLES ============ */}
      <section className="relative violet-section-deep py-16 md:py-24 border-t border-[#CA7AFF]/20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
            <Link
              href={`/blog/${prevPost.slug}`}
              className="group p-6 rounded-2xl violet-glass-card flex items-center gap-4"
            >
              <span className="h-11 w-11 rounded-full border border-[#CA7AFF]/40 flex items-center justify-center text-[#FFE3FF] group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors shrink-0">
                <ArrowLeft size={16} />
              </span>
              <div className="min-w-0">
                <span className="font-mono text-xs tracking-[0.18em] uppercase text-white/45 block">
                  Previous Article
                </span>
                <p className="font-display font-bold text-base sm:text-lg text-white group-hover:text-[#DB84F9] truncate transition-colors">
                  {prevPost.title}
                </p>
              </div>
            </Link>

            <Link
              href={`/blog/${nextPost.slug}`}
              className="group p-6 rounded-2xl violet-glass-card flex items-center justify-between gap-4 text-right"
            >
              <div className="min-w-0 flex-1">
                <span className="font-mono text-xs tracking-[0.18em] uppercase text-white/45 block">
                  Next Article
                </span>
                <p className="font-display font-bold text-base sm:text-lg text-white group-hover:text-[#DB84F9] truncate transition-colors">
                  {nextPost.title}
                </p>
              </div>
              <span className="h-11 w-11 rounded-full border border-[#CA7AFF]/40 flex items-center justify-center text-[#FFE3FF] group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors shrink-0">
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>

          <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#CA7AFF] mb-6">
            More From Cynlex Journal
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group p-6 rounded-2xl violet-glass-card flex flex-col sm:flex-row gap-5 items-center"
              >
                <div className="w-full sm:w-44 aspect-[16/10] rounded-xl overflow-hidden border border-[#CA7AFF]/25 shrink-0 bg-[#060110]">
                  <img
                    src={rel.coverImage}
                    alt={rel.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#CA7AFF]">
                    {rel.category} · {rel.readTime}
                  </span>
                  <h4 className="mt-1.5 font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#DB84F9] transition-colors line-clamp-2">
                    {rel.title}
                  </h4>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono tracking-[0.16em] uppercase text-[#CA7AFF]">
                    Read Article <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
