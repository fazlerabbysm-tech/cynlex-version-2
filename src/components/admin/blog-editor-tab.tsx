"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  ExternalLink,
  FileText,
  Heading2,
  Heading3,
  ImagePlus,
  Link2,
  List,
  Loader2,
  MessageSquareQuote,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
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

const INTERNAL_ROUTES = [
  { label: "Web Dev", path: "/services/web-development" },
  { label: "Meta Ads", path: "/services/meta-ads" },
  { label: "Google Ads", path: "/services/google-ads" },
  { label: "SEO & GEO", path: "/services/seo" },
  { label: "Packages", path: "/packages" },
  { label: "Case Studies", path: "/case-studies" },
  { label: "Contact", path: "/contact" },
];

const EMPTY_FORM = {
  title: "",
  slug: "",
  category: "Web Development",
  readTime: "5 min read",
  coverImage: "/images/service-web-dev.jpg",
  excerpt: "",
  metaTitle: "",
  metaDescription: "",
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
  const [mode, setMode] = useState<"list" | "editor">("list");
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Editor toolbar + inline link popover state
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [coverError, setCoverError] = useState("");
  const [linkPopoverOpen, setLinkPopoverOpen] = useState(false);
  const [linkSelection, setLinkSelection] = useState({ start: 0, end: 0, text: "" });
  const [linkUrl, setLinkUrl] = useState("");

  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setCoverError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setCoverError("Please select a valid image file (JPG, PNG, WebP).");
      e.target.value = "";
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setCoverError("Image size must be under 3 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, coverImage: String(reader.result || "") }));
    };
    reader.readAsDataURL(file);
  };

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
    setLinkPopoverOpen(false);
    setMode("editor");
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
      metaTitle: post.metaTitle || "",
      metaDescription: post.metaDescription || "",
      tagsText: post.tags.join(", "),
      takeawaysText: post.keyTakeaways.join("\n"),
      bodyMarkdown: sectionsToMarkdown(post.sections),
      quoteText: post.quote?.text || "",
      quoteAttribution: post.quote?.attribution || "Cynlex Digital",
      published: post.published !== false,
    });
    setMessage(null);
    setLinkPopoverOpen(false);
    setMode("editor");
  };

  const insertPrefixAtSelection = (prefix: string, placeholder: string) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const selected = form.bodyMarkdown.slice(start, end).trim() || placeholder;
    const before = form.bodyMarkdown.slice(0, start);
    const after = form.bodyMarkdown.slice(end);
    const needsLeadingNewline = before.length > 0 && !before.endsWith("\n");
    const insertText = `${needsLeadingNewline ? "\n" : ""}${prefix}${selected}`;
    const nextValue = before + insertText + after;
    setForm((prev) => ({ ...prev, bodyMarkdown: nextValue }));

    requestAnimationFrame(() => {
      el.focus();
      const cursor = before.length + insertText.length;
      el.setSelectionRange(cursor, cursor);
    });
  };

  const openLinkTool = () => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? 0;
    const end = el?.selectionEnd ?? 0;
    const selectedText = form.bodyMarkdown.slice(start, end);
    setLinkSelection({ start, end, text: selectedText });
    setLinkUrl("");
    setLinkPopoverOpen(true);
  };

  const applyLink = () => {
    const cleanUrl = linkUrl.trim();
    if (!cleanUrl) return;
    const anchor = linkSelection.text.trim() || "Learn more";
    const markdownLink = `[${anchor}](${cleanUrl})`;
    const before = form.bodyMarkdown.slice(0, linkSelection.start);
    const after = form.bodyMarkdown.slice(linkSelection.end);
    const nextValue = before + markdownLink + after;
    setForm((prev) => ({ ...prev, bodyMarkdown: nextValue }));
    setLinkPopoverOpen(false);
    setLinkUrl("");

    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (el) {
        el.focus();
        const cursor = before.length + markdownLink.length;
        el.setSelectionRange(cursor, cursor);
      }
    });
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
          metaTitle: form.metaTitle,
          metaDescription: form.metaDescription,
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
      if (editingSlug === slug) {
        setEditingSlug(null);
        setMode("list");
      }
      await loadPosts();
    }
  };

  const inputClass =
    "w-full bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-2.5 text-white font-sans text-sm placeholder:text-white/30 focus:border-[#DB84F9] focus:outline-none";
  const labelClass =
    "text-[10px] font-mono tracking-[0.14em] uppercase text-[#CA7AFF]/85 mb-1.5 block";

  if (mode === "list") {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl text-white">
              Blog Hub ({posts.length})
            </h2>
            <p className="text-sm text-white/55 mt-0.5">
              Manage published articles, SEO metadata, and write new blog posts.
            </p>
          </div>
          <button
            type="button"
            onClick={startNew}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-mono uppercase tracking-wider violet-btn-primary cursor-pointer"
          >
            <Plus size={15} />
            Add New Blog
          </button>
        </div>

        {loading ? (
          <div className="rounded-2xl p-12 violet-glass-card text-center">
            <Loader2 className="h-7 w-7 animate-spin text-[#CA7AFF] mx-auto" />
          </div>
        ) : (
          <div className="space-y-2.5">
            {posts.map((post) => (
              <div
                key={post.slug}
                className="rounded-2xl px-5 py-4 bg-[#0D031E]/80 border border-[#CA7AFF]/20 hover:border-[#CA7AFF]/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#CA7AFF]/15 text-[#CA7AFF] border border-[#CA7AFF]/30">
                      {post.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${
                        post.published !== false
                          ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/35"
                          : "bg-amber-500/15 text-amber-200 border-amber-400/35"
                      }`}
                    >
                      {post.published !== false ? "Published" : "Draft"}
                    </span>
                    {post.isDynamic && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-sky-500/15 text-sky-300 border border-sky-400/35">
                        Dynamic
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-white/40">
                      {post.publishedAt} &middot; {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white truncate">
                    {post.title}
                  </h3>
                  <p className="text-xs text-white/45 font-mono mt-0.5 truncate">
                    /blog/{post.slug}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(post)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border border-[#CA7AFF]/35 text-white/85 hover:text-white hover:border-[#CA7AFF] cursor-pointer"
                  >
                    <Edit3 size={12} />
                    Edit
                  </button>
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border border-white/15 text-white/70 hover:text-[#CA7AFF]"
                  >
                    View
                    <ExternalLink size={11} />
                  </Link>
                  {post.isDynamic && (
                    <button
                      type="button"
                      onClick={() => handleDelete(post.slug)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border border-rose-500/30 text-rose-300 hover:bg-rose-500/15 cursor-pointer"
                      aria-label="Delete post"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setMode("list")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border border-[#CA7AFF]/30 text-white/80 hover:text-white hover:border-[#CA7AFF] transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} />
          Back to Blog Hub
        </button>

        {editingSlug && (
          <Link
            href={`/blog/${editingSlug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border border-white/15 text-white/75 hover:text-[#CA7AFF]"
          >
            Preview Live Post
            <ExternalLink size={12} />
          </Link>
        )}
      </div>

      <div className="rounded-3xl p-6 sm:p-8 violet-glass-card">
        <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-white/10">
          <FileText size={18} className="text-[#CA7AFF]" />
          <h2 className="font-display font-bold text-2xl text-white">
            {editingSlug ? "Edit Blog Post" : "Write New Blog Post"}
          </h2>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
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
              <label className={labelClass}>
                Cover Image * <span className="text-white/35 normal-case">(JPG, PNG, WebP — Max 3MB)</span>
              </label>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={handleCoverImageChange}
                className="hidden"
              />
              <div className="flex items-center gap-3 bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl p-2">
                {form.coverImage ? (
                  <img
                    src={form.coverImage}
                    alt="Cover preview"
                    className="h-11 w-16 rounded-lg object-cover border border-[#CA7AFF]/30 shrink-0"
                  />
                ) : (
                  <div className="h-11 w-16 rounded-lg bg-[#120524] border border-dashed border-[#CA7AFF]/35 flex items-center justify-center shrink-0">
                    <ImagePlus size={16} className="text-[#CA7AFF]" />
                  </div>
                )}
                <div className="flex-1 min-w-0 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider bg-[#CA7AFF]/20 text-[#FFE3FF] border border-[#CA7AFF]/40 hover:bg-[#CA7AFF]/35 cursor-pointer"
                  >
                    <Upload size={12} />
                    {form.coverImage ? "Change Image" : "Upload Image"}
                  </button>
                  {form.coverImage !== "/images/service-web-dev.jpg" && (
                    <button
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({
                          ...prev,
                          coverImage: "/images/service-web-dev.jpg",
                        }));
                        if (imageInputRef.current) imageInputRef.current.value = "";
                      }}
                      className="text-xs text-white/50 hover:text-rose-300 cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
              {coverError && <p className="mt-1 text-xs text-rose-400">{coverError}</p>}
            </div>
          </div>

          <div>
            <label className={labelClass}>Short Excerpt *</label>
            <textarea
              required
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              placeholder="2-line summary shown on the /blog archive card..."
              className={inputClass + " resize-none"}
            />
          </div>

          {/* SEO Meta Title & Meta Description */}
          <div className="rounded-2xl p-4 sm:p-5 bg-[#06010F]/70 border border-[#CA7AFF]/20 space-y-4">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#CA7AFF]">
              SEO Meta Settings
            </p>
            <div>
              <div className="flex items-center justify-between">
                <label className={labelClass}>Meta Title</label>
                <span className="text-[10px] font-mono text-white/40">
                  {form.metaTitle.length}/60 chars
                </span>
              </div>
              <input
                type="text"
                value={form.metaTitle}
                onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
                placeholder="Custom Google search title (defaults to Post Title)"
                className={inputClass}
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className={labelClass}>Meta Description</label>
                <span className="text-[10px] font-mono text-white/40">
                  {form.metaDescription.length}/160 chars
                </span>
              </div>
              <textarea
                rows={2}
                value={form.metaDescription}
                onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                placeholder="Custom Google search description (defaults to Short Excerpt)"
                className={inputClass + " resize-none"}
              />
            </div>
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

          {/* Article Content with Heading & Internal Linking Toolbar */}
          <div>
            <label className={labelClass}>Article Content *</label>
            <div className="rounded-2xl border border-[#CA7AFF]/25 bg-[#06010F]/80 overflow-hidden">
              <div className="flex flex-wrap items-center gap-1.5 px-3 py-2 border-b border-[#CA7AFF]/20 bg-[#0D031E]">
                <button
                  type="button"
                  onClick={() => insertPrefixAtSelection("## ", "Section Heading")}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono text-white/80 hover:bg-[#CA7AFF]/20 hover:text-white transition-colors cursor-pointer"
                  title="Insert H2 Section Heading"
                >
                  <Heading2 size={14} className="text-[#CA7AFF]" />
                  H2 Heading
                </button>
                <button
                  type="button"
                  onClick={() => insertPrefixAtSelection("### ", "Subheading")}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono text-white/80 hover:bg-[#CA7AFF]/20 hover:text-white transition-colors cursor-pointer"
                  title="Insert H3 Subheading"
                >
                  <Heading3 size={14} className="text-[#CA7AFF]" />
                  H3 Subheading
                </button>
                <button
                  type="button"
                  onClick={() => insertPrefixAtSelection("- ", "List point")}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono text-white/80 hover:bg-[#CA7AFF]/20 hover:text-white transition-colors cursor-pointer"
                  title="Insert Bullet Point"
                >
                  <List size={14} className="text-[#CA7AFF]" />
                  Bullet
                </button>
                <button
                  type="button"
                  onClick={() => insertPrefixAtSelection("> Pro Tip: ", "Important insight")}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono text-white/80 hover:bg-[#CA7AFF]/20 hover:text-white transition-colors cursor-pointer"
                  title="Insert Callout Box"
                >
                  <MessageSquareQuote size={14} className="text-[#CA7AFF]" />
                  Callout
                </button>
                <button
                  type="button"
                  onClick={openLinkTool}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[#CA7AFF]/15 text-[#FFE3FF] border border-[#CA7AFF]/35 hover:bg-[#CA7AFF]/30 transition-colors cursor-pointer"
                  title="Select text and add an internal or external link"
                >
                  <Link2 size={14} className="text-[#CA7AFF]" />
                  Add Link
                </button>
              </div>

              {linkPopoverOpen && (
                <div className="p-3 bg-[#120526] border-b border-[#CA7AFF]/25 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-[#CA7AFF]">
                      Link for:{" "}
                      <strong className="text-white">
                        &ldquo;{linkSelection.text.trim() || "Learn more"}&rdquo;
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setLinkPopoverOpen(false)}
                      className="text-white/50 hover:text-white cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={linkUrl}
                      onChange={(e) => setLinkUrl(e.target.value)}
                      placeholder="Paste URL (e.g. /services/seo or https://...)"
                      className="flex-1 bg-[#06010F] border border-[#CA7AFF]/35 rounded-lg px-3 py-1.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#DB84F9]"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={applyLink}
                      className="px-4 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider bg-[#CA7AFF] text-[#04010A] font-semibold cursor-pointer"
                    >
                      Apply Link
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-mono uppercase text-white/45 mr-1">
                      Quick Internal:
                    </span>
                    {INTERNAL_ROUTES.map((r) => (
                      <button
                        key={r.path}
                        type="button"
                        onClick={() => setLinkUrl(r.path)}
                        className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-white/5 border border-white/15 text-white/75 hover:border-[#CA7AFF] hover:text-[#CA7AFF] cursor-pointer"
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <textarea
                ref={textareaRef}
                required
                rows={12}
                value={form.bodyMarkdown}
                onChange={(e) => setForm({ ...form, bodyMarkdown: e.target.value })}
                className="w-full bg-transparent px-4 py-3 text-white font-sans text-sm leading-relaxed focus:outline-none"
              />
            </div>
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
