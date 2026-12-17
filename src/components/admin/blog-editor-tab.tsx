"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Edit3,
  ExternalLink,
  FileText,
  Loader2,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import type { BlogSection } from "@/data/blog";
import type { DynamicBlogPost } from "@/lib/blog";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function sectionsToMarkdown(sections: BlogSection[]): string {
  return sections
    .map((sec) => {
      const lines: string[] = [`## ${sec.heading}`];
      for (const p of sec.paragraphs) {
        lines.push("", p);
      }
      if (sec.bullets && sec.bullets.length > 0) {
        lines.push("");
        for (const b of sec.bullets) {
          lines.push(`- ${b}`);
        }
      }
      if (sec.callout) {
        lines.push("", `> ${sec.callout.label}: ${sec.callout.text}`);
      }
      return lines.join("\n");
    })
    .join("\n\n");
}

function markdownToSections(md: string): BlogSection[] {
  const lines = md.split(/\r?\n/);
  const sections: BlogSection[] = [];
  let current: BlogSection | null = null;

  const ensureSection = () => {
    if (!current) {
      current = {
        id: `section-${sections.length + 1}`,
        heading: "Overview",
        paragraphs: [],
      };
    }
    return current;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    if (line.startsWith("## ")) {
      if (current) sections.push(current);
      const heading = line.slice(3).trim() || "Section";
      current = {
        id: slugify(heading) || `section-${sections.length + 1}`,
        heading,
        paragraphs: [],
      };
      continue;
    }

    const sec = ensureSection();
    if (line.startsWith("- ") || line.startsWith("* ")) {
      if (!sec.bullets) sec.bullets = [];
      sec.bullets.push(line.slice(2).trim());
    } else if (line.startsWith("> ")) {
      const body = line.slice(2).trim();
      const colonIdx = body.indexOf(":");
      if (colonIdx > 0 && colonIdx < 35) {
        sec.callout = {
          label: body.slice(0, colonIdx).trim(),
          text: body.slice(colonIdx + 1).trim(),
        };
      } else {
        sec.callout = { label: "Key Note", text: body };
      }
    } else {
      sec.paragraphs.push(line);
    }
  }

  if (current) sections.push(current);
  return sections;
}

const EMPTY_FORM = {
  title: "",
  slug: "",
  category: "Web Development",
  readTime: "5 min read",
  coverImage: "/images/service-web-dev.jpg",
  excerpt: "",
  tagsText: "Next.js, SEO, Bangladesh",
  takeawaysText: "",
  bodyMarkdown:
    "## Introduction\n\nWrite your opening paragraph here.\n\n## Key Strategy\n\n- First actionable point\n- Second actionable point\n\n> Pro Tip: Share a quick takeaway for business owners.",
  quoteText: "",
  quoteAttribution: "Cynlex Digital",
  published: true,
};

export default function BlogEditorTab() {
  const [posts, setPosts] = useState<DynamicBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/blog", { cache: "no-store" });
      const data = await res.json();
      if (Array.isArray(data.posts)) {
        setPosts(data.posts);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const startNew = () => {
    setEditingSlug(null);
    setSlugTouched(false);
    setForm(EMPTY_FORM);
    setMessage(null);
  };

  const startEdit = (post: DynamicBlogPost) => {
    setEditingSlug(post.slug);
    setSlugTouched(true);
    setForm({
      title: post.title,
      slug: post.slug,
      category: post.category,
      readTime: post.readTime,
      coverImage: post.coverImage,
      excerpt: post.excerpt,
      tagsText: post.tags.join(", "),
      takeawaysText: post.keyTakeaways.join("\n"),
      bodyMarkdown: sectionsToMarkdown(post.sections),
      quoteText: post.quote?.text || "",
      quoteAttribution: post.quote?.attribution || "Cynlex Digital",
      published: post.published !== false,
    });
    setMessage(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          slug: form.slug,
          category: form.category,
          readTime: form.readTime,
          coverImage: form.coverImage,
          excerpt: form.excerpt,
          tags: form.tagsText
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
          keyTakeaways: form.takeawaysText
            .split(/\r?\n/)
            .map((t) => t.trim())
            .filter(Boolean),
          sections: markdownToSections(form.bodyMarkdown),
          quoteText: form.quoteText,
          quoteAttribution: form.quoteAttribution,
          published: form.published,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setMessage({
          type: "ok",
          text: `Saved "${data.post.title}" — live at /blog/${data.post.slug}`,
        });
        setEditingSlug(data.post.slug);
        setSlugTouched(true);
        await loadPosts();
      } else {
        setMessage({ type: "err", text: data.error || "Failed to save blog post." });
      }
    } catch {
      setMessage({ type: "err", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    const res = await fetch(`/api/admin/blog?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (data.success) {
      if (editingSlug === slug) startNew();
      await loadPosts();
    }
  };

  const inputClass =
    "w-full bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-white/30 focus:border-[#DB84F9] focus:outline-none";
  const labelClass =
    "text-[10px] font-mono tracking-[0.14em] uppercase text-[#CA7AFF]/85 mb-1.5 block";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Existing Posts List */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-xl text-white">
            Blog Posts ({posts.length})
          </h2>
          <button
            type="button"
            onClick={startNew}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider violet-btn-primary cursor-pointer"
          >
            <Plus size={14} />
            New Post
          </button>
        </div>

        {loading ? (
          <div className="rounded-2xl p-8 violet-glass-card text-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#CA7AFF] mx-auto" />
          </div>
        ) : (
          posts.map((post) => (
            <div
              key={post.slug}
              className={`rounded-2xl p-4 border transition-all ${
                editingSlug === post.slug
                  ? "bg-[#170034]/90 border-[#CA7AFF]"
                  : "bg-[#0D031E]/75 border-[#CA7AFF]/18 hover:border-[#CA7AFF]/45"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#CA7AFF]/15 text-[#CA7AFF] border border-[#CA7AFF]/30">
                  {post.category}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${
                    post.published !== false
                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/35"
                      : "bg-amber-500/15 text-amber-200 border-amber-400/35"
                  }`}
                >
                  {post.published !== false ? "Published" : "Draft"}
                </span>
                {post.isDynamic && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-sky-500/15 text-sky-300 border border-sky-400/35">
                    Dynamic
                  </span>
                )}
              </div>

              <h3 className="font-display font-semibold text-base text-white line-clamp-2">
                {post.title}
              </h3>
              <p className="text-xs text-white/45 font-mono mt-1">/blog/{post.slug}</p>

              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(post)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border border-[#CA7AFF]/30 text-white/80 hover:text-white cursor-pointer"
                >
                  <Edit3 size={12} />
                  Edit
                </button>
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border border-white/15 text-white/70 hover:text-[#CA7AFF]"
                >
                  View
                  <ExternalLink size={11} />
                </Link>
                {post.isDynamic && (
                  <button
                    type="button"
                    onClick={() => handleDelete(post.slug)}
                    className="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border border-rose-500/30 text-rose-300 hover:bg-rose-500/15 cursor-pointer"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Right: Blog Post Editor Form */}
      <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 violet-glass-card">
        <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-white/10">
          <FileText size={18} className="text-[#CA7AFF]" />
          <h2 className="font-display font-bold text-xl text-white">
            {editingSlug ? "Edit Blog Post" : "Write New Blog Post"}
          </h2>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className={labelClass}>Post Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => {
                const title = e.target.value;
                setForm((prev) => ({
                  ...prev,
                  title,
                  slug: slugTouched ? prev.slug : slugify(title),
                }));
              }}
              placeholder="e.g. How to Scale Meta Ads in Bangladesh in 2026"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>URL Slug *</label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setForm({ ...form, slug: e.target.value });
                }}
                placeholder="how-to-scale-meta-ads-bd"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={inputClass}
              >
                <option value="Web Development" className="bg-[#0D031E]">
                  Web Development
                </option>
                <option value="SEO & Organic" className="bg-[#0D031E]">
                  SEO &amp; Organic
                </option>
                <option value="Meta Ads" className="bg-[#0D031E]">
                  Meta Ads
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Read Time</label>
              <input
                type="text"
                value={form.readTime}
                onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                placeholder="5 min read"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Cover Image URL</label>
              <input
                type="text"
                value={form.coverImage}
                onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                placeholder="/images/service-web-dev.jpg"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Short Excerpt *</label>
            <textarea
              required
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              placeholder="2-line summary shown on the /blog archive card and meta description..."
              className={inputClass + " resize-none"}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Tags (comma separated)</label>
              <input
                type="text"
                value={form.tagsText}
                onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                placeholder="Next.js, SEO, Bangladesh"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Key Takeaways (one per line)</label>
              <textarea
                rows={2}
                value={form.takeawaysText}
                onChange={(e) => setForm({ ...form, takeawaysText: e.target.value })}
                placeholder="Fast mobile pages double ad ROI"
                className={inputClass + " resize-none"}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>
              Article Content (use ## Heading, - bullet, &gt; Label: callout)
            </label>
            <textarea
              required
              rows={10}
              value={form.bodyMarkdown}
              onChange={(e) => setForm({ ...form, bodyMarkdown: e.target.value })}
              className={inputClass + " font-mono text-xs leading-relaxed"}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Pull Quote (optional)</label>
              <input
                type="text"
                value={form.quoteText}
                onChange={(e) => setForm({ ...form, quoteText: e.target.value })}
                placeholder="Traffic is rented; conversion architecture is owned."
                className={inputClass}
              />
            </div>
            <div className="flex items-end pb-1">
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  className="h-4 w-4 accent-[#CA7AFF]"
                />
                <span className="text-sm text-white/85">Publish immediately on /blog</span>
              </label>
            </div>
          </div>

          {message && (
            <div
              className={`rounded-xl px-4 py-3 text-sm flex items-center gap-2 ${
                message.type === "ok"
                  ? "bg-emerald-500/15 border border-emerald-400/35 text-emerald-200"
                  : "bg-rose-500/15 border border-rose-400/35 text-rose-200"
              }`}
            >
              {message.type === "ok" && <CheckCircle2 size={16} />}
              <span>{message.text}</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm tracking-wider uppercase violet-btn-primary cursor-pointer"
            >
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              {saving ? "Saving..." : editingSlug ? "Update Post" : "Publish Blog Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
