"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Package,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import BlogEditorTab from "@/components/admin/blog-editor-tab";
import type {
  SubmissionRecord,
  SubmissionStatus,
  SubmissionType,
} from "@/lib/submissions";

const TYPE_META: Record<
  SubmissionType,
  { label: string; color: string; bg: string; icon: typeof Inbox }
> = {
  contact: {
    label: "Contact",
    color: "text-[#CA7AFF]",
    bg: "bg-[#CA7AFF]/15 border-[#CA7AFF]/35",
    icon: MessageSquare,
  },
  packages: {
    label: "Packages",
    color: "text-emerald-300",
    bg: "bg-emerald-500/15 border-emerald-400/35",
    icon: Package,
  },
  careers: {
    label: "Careers",
    color: "text-sky-300",
    bg: "bg-sky-500/15 border-sky-400/35",
    icon: Briefcase,
  },
  referral: {
    label: "Refer & Earn",
    color: "text-amber-300",
    bg: "bg-amber-500/15 border-amber-400/35",
    icon: Users,
  },
};

const STATUS_STYLE: Record<SubmissionStatus, string> = {
  new: "bg-[#CA7AFF]/20 text-[#FFE3FF] border-[#CA7AFF]/45",
  contacted: "bg-amber-500/20 text-amber-200 border-amber-400/40",
  closed: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
};

export default function AdminDashboardPage() {
  const [authState, setAuthState] = useState<"checking" | "unauthenticated" | "authenticated">(
    "checking"
  );
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [activeTab, setActiveTab] = useState<"leads" | "blog">("leads");
  const [loading, setLoading] = useState(false);
  const [typeFilter, setTypeFilter] = useState<"all" | SubmissionType>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | SubmissionStatus>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<SubmissionRecord | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/submissions", { cache: "no-store" });
      if (res.status === 401) {
        setAuthState("unauthenticated");
        return;
      }
      const data = await res.json();
      if (Array.isArray(data.submissions)) {
        setSubmissions(data.submissions);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = await res.json();
        if (data.authenticated) {
          setAuthState("authenticated");
          fetchSubmissions();
        } else {
          setAuthState("unauthenticated");
        }
      } catch {
        setAuthState("unauthenticated");
      }
    })();
  }, [fetchSubmissions]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.success) {
        setPassword("");
        setAuthState("authenticated");
        fetchSubmissions();
      } else {
        setLoginError(data.error || "Invalid password");
      }
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthState("unauthenticated");
    setSubmissions([]);
    setSelected(null);
  };

  const handleStatusChange = async (id: string, status: SubmissionStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/submissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (data.success && data.submission) {
        setSubmissions((prev) => prev.map((s) => (s.id === id ? data.submission : s)));
        if (selected?.id === id) setSelected(data.submission);
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/submissions?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setSubmissions((prev) => prev.filter((s) => s.id !== id));
        if (selected?.id === id) setSelected(null);
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const counts = useMemo(() => {
    const base = {
      total: submissions.length,
      new: 0,
      contacted: 0,
      closed: 0,
      contact: 0,
      packages: 0,
      careers: 0,
      referral: 0,
    };
    for (const s of submissions) {
      if (s.status in base) base[s.status]++;
      if (s.type in base) base[s.type]++;
    }
    return base;
  }, [submissions]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return submissions.filter((s) => {
      if (typeFilter !== "all" && s.type !== typeFilter) return false;
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.phone.toLowerCase().includes(q) ||
        s.subject.toLowerCase().includes(q) ||
        s.details.toLowerCase().includes(q)
      );
    });
  }, [submissions, typeFilter, statusFilter, search]);

  if (authState === "checking") {
    return (
      <div className="min-h-screen bg-[#04010A] text-white flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#CA7AFF]" />
      </div>
    );
  }

  if (authState === "unauthenticated") {
    return (
      <div className="min-h-screen bg-[#04010A] text-white flex items-center justify-center px-5">
        <div className="w-full max-w-md rounded-3xl p-8 violet-glass-card relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/50 to-transparent" />
          <div className="h-12 w-12 rounded-2xl violet-luminous-tile flex items-center justify-center mb-6">
            <Lock size={22} className="text-[#FFFCFF]" />
          </div>
          <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#CA7AFF]">
            Cynlex Digital
          </p>
          <h1 className="mt-1 font-display font-bold text-3xl text-white">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-sm text-white/60">
            Enter your admin password to view contact, package, career, and referral submissions.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-[10px] font-mono tracking-[0.14em] uppercase text-[#CA7AFF]/85 mb-1.5 block">
                Admin Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-[#06010F]/80 border border-[#CA7AFF]/25 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/30 focus:border-[#DB84F9] focus:outline-none"
              />
            </div>

            {loginError && <p className="text-sm text-rose-400">{loginError}</p>}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3.5 rounded-full font-semibold text-sm tracking-wider uppercase violet-btn-primary cursor-pointer flex items-center justify-center gap-2"
            >
              {loggingIn ? <Loader2 size={16} className="animate-spin" /> : null}
              {loggingIn ? "Signing In..." : "Sign In to Dashboard"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <Link
              href="/"
              className="text-xs font-mono tracking-[0.15em] uppercase text-white/50 hover:text-[#CA7AFF] transition-colors"
            >
              &larr; Back to Cynlex Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#04010A] text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#CA7AFF]/20 bg-[#04010A]/90 md:backdrop-blur-xl">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-display font-bold text-lg tracking-tight text-white">
              Cynlex<span className="text-[#CA7AFF]">.</span>
            </Link>
            <span className="text-white/25">/</span>
            <div className="flex items-center gap-1 bg-[#0D031E] border border-[#CA7AFF]/20 rounded-full p-1">
              <button
                type="button"
                onClick={() => setActiveTab("leads")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "leads"
                    ? "bg-[#CA7AFF] text-[#04010A] font-semibold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <Inbox size={12} />
                Leads
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("blog")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "blog"
                    ? "bg-[#CA7AFF] text-[#04010A] font-semibold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <FileText size={12} />
                Blog Editor
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {activeTab === "leads" && (
              <button
                type="button"
                onClick={fetchSubmissions}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono uppercase tracking-wider border border-[#CA7AFF]/30 text-white/80 hover:text-white hover:border-[#CA7AFF] transition-colors cursor-pointer"
              >
                <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
                Refresh
              </button>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono uppercase tracking-wider border border-white/15 text-white/70 hover:text-rose-300 hover:border-rose-400/40 transition-colors cursor-pointer"
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1360px] px-5 sm:px-8 py-8 space-y-6">
        {activeTab === "blog" ? (
          <BlogEditorTab />
        ) : (
          <>
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Submissions", value: counts.total, icon: Inbox, accent: "text-[#CA7AFF]" },
            { label: "New / Unread", value: counts.new, icon: Clock, accent: "text-[#FFE3FF]" },
            { label: "Contacted", value: counts.contacted, icon: MessageSquare, accent: "text-amber-300" },
            { label: "Closed / Won", value: counts.closed, icon: CheckCircle2, accent: "text-emerald-300" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl p-5 violet-glass-card">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/55">
                  {stat.label}
                </span>
                <stat.icon size={16} className={stat.accent} />
              </div>
              <p className="mt-2 font-display font-bold text-3xl text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: `All (${counts.total})` },
                { id: "contact", label: `Contact (${counts.contact})` },
                { id: "packages", label: `Packages (${counts.packages})` },
                { id: "careers", label: `Careers (${counts.careers})` },
                { id: "referral", label: `Refer & Earn (${counts.referral})` },
              ] as const
            ).map((tab) => {
              const active = typeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTypeFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                    active
                      ? "bg-[#CA7AFF] text-[#04010A] font-semibold"
                      : "bg-[#0D031E] text-white/70 border border-[#CA7AFF]/20 hover:border-[#CA7AFF]/50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "all" | SubmissionStatus)}
              className="bg-[#0D031E] border border-[#CA7AFF]/25 rounded-xl px-3.5 py-2.5 text-xs font-mono uppercase tracking-wider text-white focus:outline-none focus:border-[#CA7AFF]"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="closed">Closed</option>
            </select>

            <div className="relative">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, phone..."
                className="w-full sm:w-64 bg-[#0D031E] border border-[#CA7AFF]/25 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#CA7AFF]"
              />
            </div>
          </div>
        </div>

        {/* Submissions List + Detail Drawer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className={selected ? "lg:col-span-7 space-y-3" : "lg:col-span-12 space-y-3"}>
            {loading && submissions.length === 0 ? (
              <div className="rounded-2xl p-12 violet-glass-card text-center">
                <Loader2 className="h-7 w-7 animate-spin text-[#CA7AFF] mx-auto" />
                <p className="mt-3 text-sm text-white/60">Loading submissions...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl p-12 violet-glass-card text-center">
                <Inbox className="h-8 w-8 text-[#CA7AFF]/60 mx-auto" />
                <p className="mt-3 font-display font-semibold text-lg text-white">
                  No submissions found
                </p>
                <p className="mt-1 text-sm text-white/55">
                  New inquiries from Contact, Packages, Careers, and Refer &amp; Earn will appear here.
                </p>
              </div>
            ) : (
              filtered.map((item) => {
                const meta = TYPE_META[item.type] || TYPE_META.contact;
                const Icon = meta.icon;
                const isSelected = selected?.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelected(item)}
                    className={`rounded-2xl p-5 border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#170034]/90 border-[#CA7AFF] shadow-[0_0_24px_rgba(202,122,255,0.2)]"
                        : "bg-[#0D031E]/75 border-[#CA7AFF]/18 hover:border-[#CA7AFF]/45"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider border ${meta.bg} ${meta.color}`}
                          >
                            <Icon size={11} />
                            {meta.label}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider border ${
                              STATUS_STYLE[item.status]
                            }`}
                          >
                            {item.status}
                          </span>
                          <span className="text-[11px] font-mono text-white/40">
                            {new Date(item.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-lg text-white truncate">
                          {item.name}
                        </h3>
                        <p className="text-sm text-[#CA7AFF] truncate">{item.subject}</p>
                      </div>

                      <div className="text-right text-xs text-white/60 space-y-0.5">
                        <p>{item.email}</p>
                        {item.phone && <p>{item.phone}</p>}
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-white/65 line-clamp-2 whitespace-pre-wrap">
                      {item.details}
                    </p>
                  </div>
                );
              })
            )}
          </div>

          {selected && (
            <div className="lg:col-span-5 rounded-3xl p-6 violet-glass-card sticky top-24">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#CA7AFF]">
                    {selected.source}
                  </span>
                  <h2 className="mt-1 font-display font-bold text-2xl text-white">
                    {selected.name}
                  </h2>
                  <p className="text-sm text-[#CA7AFF] mt-0.5">{selected.subject}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="h-8 w-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="py-4 space-y-3 text-sm border-b border-white/10">
                <div className="flex items-center gap-2.5 text-white/80">
                  <Mail size={15} className="text-[#CA7AFF]" />
                  <a href={`mailto:${selected.email}`} className="hover:underline">
                    {selected.email}
                  </a>
                </div>
                {selected.phone && (
                  <div className="flex items-center gap-2.5 text-white/80">
                    <Phone size={15} className="text-[#CA7AFF]" />
                    <a href={`tel:${selected.phone}`} className="hover:underline">
                      {selected.phone}
                    </a>
                  </div>
                )}
                {Object.entries(selected.meta || {}).map(([k, v]) => (
                  <div key={k} className="flex items-center gap-2.5 text-white/75">
                    <ExternalLink size={14} className="text-[#CA7AFF]" />
                    <span className="font-mono text-xs uppercase text-white/45">{k}:</span>
                    <span className="truncate">{v}</span>
                  </div>
                ))}
              </div>

              <div className="py-4 border-b border-white/10">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#CA7AFF] mb-2">
                  Submission Details
                </p>
                <div className="rounded-xl bg-[#06010F]/80 border border-[#CA7AFF]/20 p-4 text-sm text-white/85 whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto">
                  {selected.details}
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {(["new", "contacted", "closed"] as SubmissionStatus[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      disabled={updatingId === selected.id}
                      onClick={() => handleStatusChange(selected.id, st)}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                        selected.status === st
                          ? STATUS_STYLE[st]
                          : "border-white/15 text-white/55 hover:text-white"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={updatingId === selected.id}
                  onClick={() => handleDelete(selected.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border border-rose-500/35 text-rose-300 hover:bg-rose-500/15 transition-colors cursor-pointer"
                >
                  <Trash2 size={13} />
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
          </>
        )}
      </main>
    </div>
  );
}
