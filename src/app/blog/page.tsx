"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  Sparkles,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import { blogPosts, blogCategories } from "@/data/blog";

const POSTS_PER_PAGE = 10;

export default function BlogArchivePage() {
  const [activeCategory, setActiveCategory] = useState<string>("All Posts");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const archiveListRef = useRef<HTMLElement>(null);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const catMatch = activeCategory === "All Posts" || post.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  // Featured article lives directly inside the Hero section
  const featuredPost = blogPosts[0] ?? null;
  const isDefaultView = activeCategory === "All Posts" && !query.trim();

  // Remaining articles (excluding the Hero featured post in default view)
  const listPool = useMemo(() => {
    if (isDefaultView && featuredPost) {
      return filteredPosts.filter((p) => p.slug !== featuredPost.slug);
    }
    return filteredPosts;
  }, [filteredPosts, isDefaultView, featuredPost]);

  const totalPages = Math.max(1, Math.ceil(listPool.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedPosts = useMemo(() => {
    const start = (safePage - 1) * POSTS_PER_PAGE;
    return listPool.slice(start, start + POSTS_PER_PAGE);
  }, [listPool, safePage]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setQuery(val);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(next);
    archiveListRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <PageShell>
      {/* ============ HERO + FEATURED BLOG SPOTLIGHT ============ */}
      <section className="relative overflow-hidden bg-[#04010A] text-white pt-28 md:pt-36 pb-16 md:pb-22">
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

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-[#CA7AFF] mb-4 flex items-center gap-3"
              >
                <span className="h-px w-8 bg-[#CA7AFF]" />
                Cynlex Journal &amp; Growth Insights
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-4xl sm:text-5xl lg:text-6xl text-[#FFFCFF]"
              >
                Playbooks for{" "}
                <span className="italic font-light violet-text-gradient">
                  measurable growth.
                </span>
              </motion.h1>
            </div>

            {/* Search Input */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="w-full lg:w-[360px]"
            >
              <div className="relative">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#CA7AFF]"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search articles, topics, tags..."
                  aria-label="Search blog articles"
                  className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#0D031E]/90 border border-[#CA7AFF]/30 text-white placeholder:text-white/40 focus:outline-none focus:border-[#CA7AFF] focus:ring-1 focus:ring-[#CA7AFF]/50 transition-all text-sm sm:text-base"
                />
              </div>
            </motion.div>
          </div>

          {/* FEATURED ARTICLE DIRECTLY IN THE HERO */}
          {featuredPost && (
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18 }}
            >
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group relative grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden violet-glass-card"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/75 to-transparent z-20" />

                {/* Left Cover Visual */}
                <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#060110]">
                  <img
                    src={featuredPost.coverImage}
                    alt={featuredPost.title}
                    className="h-full w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060110]/85 via-transparent to-transparent" />
                  <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2 z-10">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.16em] uppercase px-3 py-1.5 rounded-full violet-luminous-tile text-[#FFFCFF]">
                      <Sparkles size={12} />
                      Featured Blog
                    </span>
                    <span className="font-mono text-xs tracking-[0.16em] uppercase px-3 py-1.5 rounded-full bg-[#04010A]/80 backdrop-blur-md border border-[#CA7AFF]/35 text-[#FFE3FF]">
                      {featuredPost.category}
                    </span>
                  </div>
                </div>

                {/* Right Editorial Content */}
                <div className="lg:col-span-6 p-7 sm:p-9 md:p-11 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono tracking-[0.14em] uppercase text-white/60">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={12} className="text-[#CA7AFF]" />
                        {featuredPost.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={12} className="text-[#CA7AFF]" />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors leading-[1.12]">
                      {featuredPost.title}
                    </h2>

                    <p className="mt-4 text-base sm:text-[17px] text-white/75 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {featuredPost.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-[#170034]/80 border border-[#CA7AFF]/25 text-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#CA7AFF]/20 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full violet-luminous-tile flex items-center justify-center font-display font-bold text-xs text-[#FFFCFF]">
                        {featuredPost.author.initials}
                      </div>
                      <div>
                        <p className="font-display font-semibold text-sm text-[#FFFCFF]">
                          {featuredPost.author.name}
                        </p>
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#CA7AFF]/85">
                          {featuredPost.author.role}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono tracking-[0.16em] uppercase text-[#FFE3FF] group-hover:text-[#DB84F9] transition-colors">
                      Read Article
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          )}
        </div>
      </section>

      {/* ============ ARTICLES 2-UP GRID + PAGINATION (MAX 10 / PAGE) ============ */}
      <section
        ref={archiveListRef}
        className="relative violet-section-dark py-16 md:py-24 border-t border-[#CA7AFF]/20 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
          {/* Section Header + Category Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <span className="font-mono text-xs tracking-[0.24em] uppercase text-[#CA7AFF]">
                Latest Articles
              </span>
              <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-[#FFFCFF] tracking-tight">
                More from{" "}
                <span className="italic font-light violet-text-gradient">our journal</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {blogCategories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-mono tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer ${
                      active
                        ? "violet-btn-primary"
                        : "bg-[#0D031E]/80 border border-[#CA7AFF]/25 text-white/70 hover:border-[#CA7AFF] hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Side-by-Side Blog Grid */}
          {paginatedPosts.length > 0 ? (
            <>
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
              >
                <AnimatePresence mode="popLayout">
                  {paginatedPosts.map((post, i) => (
                    <motion.article
                      key={post.slug}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.45, delay: i * 0.05 }}
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group relative flex flex-col h-full rounded-3xl overflow-hidden violet-glass-card"
                      >
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/60 to-transparent z-20" />

                        {/* Cover Image */}
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060110]">
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            loading="lazy"
                            className="h-full w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#060110]/85 via-transparent to-transparent" />
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] tracking-[0.16em] uppercase px-3 py-1 rounded-full bg-[#120426]/85 backdrop-blur-md border border-[#CA7AFF]/40 text-[#FFE3FF]">
                              {post.category}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase px-3 py-1 rounded-full bg-[#04010A]/80 backdrop-blur-md border border-white/15 text-white/80">
                              <Clock size={11} className="text-[#CA7AFF]" />
                              {post.readTime}
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between gap-5">
                          <div>
                            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.14em] uppercase text-white/50">
                              <Calendar size={12} className="text-[#CA7AFF]" />
                              {post.publishedAt}
                            </div>

                            <h3 className="mt-3 font-display font-bold text-2xl sm:text-[26px] tracking-tight text-[#FFFCFF] group-hover:text-[#DB84F9] transition-colors leading-[1.18]">
                              {post.title}
                            </h3>

                            <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed line-clamp-3">
                              {post.excerpt}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-[#CA7AFF]/18 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="h-8 w-8 rounded-full bg-[#1B0738] border border-[#CA7AFF]/35 flex items-center justify-center font-display font-bold text-[11px] text-[#FFE3FF] shrink-0">
                                {post.author.initials}
                              </div>
                              <span className="text-xs font-mono text-white/75 truncate">
                                {post.author.name}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono tracking-[0.16em] uppercase text-[#CA7AFF] group-hover:text-[#FFE3FF] transition-colors shrink-0">
                              Read Article
                              <ArrowRight
                                size={14}
                                className="transition-transform group-hover:translate-x-1"
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Pagination System — Ready for 10 posts/page; activates automatically when totalPages > 1 */}
              {totalPages > 1 && (
                <nav
                  aria-label="Blog pagination"
                  className="mt-14 pt-8 border-t border-[#CA7AFF]/20 flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                  <p className="font-mono text-xs tracking-[0.16em] uppercase text-white/55">
                    Page {safePage} of {totalPages} · {listPool.length} Articles
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePageChange(safePage - 1)}
                      disabled={safePage === 1}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono tracking-[0.14em] uppercase bg-[#0D031E] border border-[#CA7AFF]/30 text-white/80 hover:border-[#CA7AFF] hover:text-white disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                      <ArrowLeft size={13} />
                      Prev
                    </button>

                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNo) => (
                        <button
                          key={pageNo}
                          type="button"
                          onClick={() => handlePageChange(pageNo)}
                          aria-current={pageNo === safePage ? "page" : undefined}
                          className={`h-9 w-9 rounded-full font-mono text-xs font-semibold transition-all cursor-pointer ${
                            pageNo === safePage
                              ? "violet-btn-primary"
                              : "bg-[#0D031E]/80 border border-[#CA7AFF]/25 text-white/70 hover:border-[#CA7AFF] hover:text-white"
                          }`}
                        >
                          {pageNo}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePageChange(safePage + 1)}
                      disabled={safePage === totalPages}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono tracking-[0.14em] uppercase bg-[#0D031E] border border-[#CA7AFF]/30 text-white/80 hover:border-[#CA7AFF] hover:text-white disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                      Next
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </nav>
              )}
            </>
          ) : (
            <div className="p-12 rounded-3xl violet-glass-card text-center">
              <BookOpen size={32} className="mx-auto text-[#CA7AFF] mb-3" />
              <h3 className="font-display font-bold text-2xl text-white">
                No matching articles found
              </h3>
              <p className="mt-2 text-white/65">
                Try clearing your search or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange("All Posts");
                  handleSearchChange("");
                }}
                className="mt-5 px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-[0.16em] violet-btn-primary cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="relative violet-section-deep py-20 md:py-28 border-t border-[#CA7AFF]/20 overflow-hidden">
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[380px] opacity-30 blur-[130px]"
          style={{ background: "radial-gradient(ellipse, #CA7AFF 0%, transparent 70%)" }}
        />
        <div className="relative z-10 mx-auto max-w-[820px] px-5 sm:px-6 md:px-10 text-center">
          <span className="font-mono text-xs tracking-[0.26em] uppercase text-[#CA7AFF]">
            ✦ Turn Insights Into Revenue
          </span>
          <h2 className="mt-4 font-display font-bold tracking-[-0.03em] leading-[0.98] text-4xl md:text-6xl">
            Want our team to{" "}
            <span className="italic font-light violet-text-gradient">execute this for you?</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-white/70 max-w-xl mx-auto">
            Book a free 30-minute growth audit or explore our transparent packages built for
            Bangladeshi businesses.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-contact-modal"))}
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full violet-btn-primary cursor-pointer"
            >
              <span className="text-sm font-semibold tracking-wider uppercase">
                Free Growth Audit
              </span>
              <span className="h-10 w-10 rounded-full bg-[#FFFCFF] text-[#572F88] flex items-center justify-center group-hover:bg-[#CA7AFF] group-hover:text-[#04010A] transition-colors">
                <ArrowUpRight size={16} />
              </span>
            </button>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase border border-[#CA7AFF]/40 bg-[#170034]/60 text-white hover:border-[#DB84F9] hover:bg-[#A855F7]/20 transition-all"
            >
              View Packages
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
