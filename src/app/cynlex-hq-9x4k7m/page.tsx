"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  Menu,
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

export default function SecretAdminDashboardPage() {
  const [authState, setAuthState] = useState<"checking" | "unauthenticated" | "authenticated">(
    "checking"
  );
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [activeTab, setActiveTab] = useState<"leads" | "blog">("leads");
  const [leadsOpen, setLeadsOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [typeFilter, setTypeFilter] = useState<"all" | SubmissionType>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | SubmissionStatus>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<SubmissionRecord | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [cvPreviewItem, setCvPreviewItem] = useState<SubmissionRecord | null>(null);
  const [testingEmail, setTestingEmail] = useState(false);
  const [emailTestInfo, setEmailTestInfo] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [dbHealth, setDbHealth] = useState<{
    ok: boolean;
    count?: number;
    error?: string;
  } | null>(null);

  const handleTestEmail = async () => {
    setTestingEmail(true);
    setEmailTestInfo(null);
    try {
      const res = await fetch("/api/admin/test-email", { method: "POST" });
      const data = await res.json();
      if (data.dbHealth) setDbHealth(data.dbHealth);
      const teamStatus = data.result?.sent ? "OK" : `ERR(${data.result?.reason || "fail"})`;
      const clientStatus = data.clientResult?.sent ? "OK" : `ERR(${data.clientResult?.reason || "fail"})`;
      const dbStatus = data.dbHealth?.ok
        ? `OK(${data.dbHealth.count} rows)`
        : `ERR(${data.dbHealth?.error || "fail"})`;
      setEmailTestInfo({
        ok: Boolean(data.success),
        message: `Team: ${teamStatus} | Client: ${clientStatus} | MySQL: ${dbStatus} (Sender: ${data.config?.senderEmail || "none"})`,
      });
    } catch {
      setEmailTestInfo({ ok: false, message: "Network error testing email." });
    } finally {
      setTestingEmail(false);
    }
  };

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
      if (data.dbHealth) {
        setDbHealth(data.dbHealth);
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
    setCvPreviewItem(null);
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
        setSubmissions((prev) =>
          prev.map((s) => (s.id === id ? { ...s, status: data.submission.status } : s))
        );
        if (selected?.id === id) {
          setSelected((prev) => (prev ? { ...prev, status: data.submission.status } : null));
        }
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

  const selectLeadsRoute = (filter: "all" | SubmissionType) => {
    setActiveTab("leads");
    setTypeFilter(filter);
    setSelected(null);
    setMobileMenuOpen(false);
  };

  if (authState === "checking") {
    return (
      <div className="min-h-screen bg-[#04010A] text-white font-sans flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#CA7AFF]" />
      </div>
    );
  }

  if (authState === "unauthenticated") {
    return (
      <div className="min-h-screen bg-[#04010A] text-white font-sans flex items-center justify-center px-5 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[320px] rounded-full opacity-25 blur-[120px]"
          style={{ background: "radial-gradient(circle, #CA7AFF 0%, transparent 70%)" }}
        />
        <div className="relative w-full max-w-md rounded-3xl p-8 violet-glass-card overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/50 to-transparent" />
          <div className="flex items-center justify-between mb-7">
            <img
              src="/cynlex-logo.png"
              alt="Cynlex Digital"
              className="h-9 w-auto object-contain"
            />
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono tracking-[0.18em] uppercase bg-[#CA7AFF]/15 text-[#CA7AFF] border border-[#CA7AFF]/30">
              Admin Portal
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl text-white">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-white/60">
            Sign in to manage leads, career CVs, referrals, and Cynlex blog posts.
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
                placeholder="Enter admin password"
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

  const leadsSubRoutes: Array<{
    id: "all" | SubmissionType;
    label: string;
    count: number;
    icon: typeof Inbox;
  }> = [
    { id: "all", label: "All Leads", count: counts.total, icon: Inbox },
    { id: "contact", label: "Contact", count: counts.contact, icon: MessageSquare },
    { id: "packages", label: "Packages", count: counts.packages, icon: Package },
    { id: "careers", label: "Careers & CVs", count: counts.careers, icon: Briefcase },
    { id: "referral", label: "Refer & Earn", count: counts.referral, icon: Users },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Brand Logo */}
      <div className="px-5 py-5 border-b border-[#CA7AFF]/18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/cynlex-logo.png"
            alt="Cynlex Digital"
            className="h-8 w-auto object-contain"
          />
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden text-white/60 hover:text-white"
        >
          <X size={18} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3.5 py-5 space-y-2 overflow-y-auto">
        {/* Leads Group with Sub-menu */}
        <div>
          <button
            type="button"
            onClick={() => setLeadsOpen((v) => !v)}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "leads"
                ? "bg-[#CA7AFF]/15 text-white border border-[#CA7AFF]/35"
                : "text-white/75 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Inbox size={16} className="text-[#CA7AFF]" />
              <span>Leads</span>
            </span>
            <ChevronDown
              size={15}
              className={`text-white/50 transition-transform ${leadsOpen ? "rotate-180" : ""}`}
            />
          </button>

          {leadsOpen && (
            <div className="mt-1.5 ml-3 pl-3 border-l border-[#CA7AFF]/20 space-y-1">
              {leadsSubRoutes.map((sub) => {
                const active = activeTab === "leads" && typeFilter === sub.id;
                const Icon = sub.icon;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => selectLeadsRoute(sub.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                      active
                        ? "bg-[#CA7AFF] text-[#04010A] font-semibold"
                        : "text-white/65 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon size={13} />
                      <span>{sub.label}</span>
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                        active ? "bg-[#04010A]/20 text-[#04010A]" : "bg-white/10 text-white/70"
                      }`}
                    >
                      {sub.count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Blog Hub */}
        <button
          type="button"
          onClick={() => {
            setActiveTab("blog");
            setMobileMenuOpen(false);
          }}
          className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "blog"
              ? "bg-[#CA7AFF] text-[#04010A]"
              : "text-white/75 hover:bg-white/5 hover:text-white"
          }`}
        >
          <FileText size={16} className={activeTab === "blog" ? "text-[#04010A]" : "text-[#CA7AFF]"} />
          <span>Blog Hub</span>
        </button>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-[#CA7AFF]/18 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border border-white/15 text-white/70 hover:text-[#CA7AFF] hover:border-[#CA7AFF]/40 transition-colors"
        >
          <ExternalLink size={13} />
          View Live Site
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border border-rose-500/25 text-rose-300/85 hover:bg-rose-500/15 transition-colors cursor-pointer"
        >
          <LogOut size={13} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#04010A] text-white font-sans flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#CA7AFF]/20 bg-[#080214] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-[#080214] border-r border-[#CA7AFF]/25 h-full z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 border-b border-[#CA7AFF]/20 bg-[#04010A]/90 md:backdrop-blur-xl px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#CA7AFF]/25 text-white/80"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <img
              src="/cynlex-logo.png"
              alt="Cynlex Digital"
              className="h-7 w-auto object-contain lg:hidden"
            />
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#CA7AFF]">
              {activeTab === "blog"
                ? "Blog Hub"
                : leadsSubRoutes.find((r) => r.id === typeFilter)?.label || "Leads"}
            </span>
          </div>

          {activeTab === "leads" && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTestEmail}
                disabled={testingEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono uppercase tracking-wider border border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/15 transition-colors cursor-pointer disabled:opacity-60"
              >
                {testingEmail ? <Loader2 size={13} className="animate-spin" /> : <Mail size={13} />}
                Test Email
              </button>
              <button
                type="button"
                onClick={fetchSubmissions}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono uppercase tracking-wider border border-[#CA7AFF]/30 text-white/80 hover:text-white hover:border-[#CA7AFF] transition-colors cursor-pointer"
              >
                <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
                Refresh
              </button>
            </div>
          )}
        </header>

        <main className="flex-1 p-5 sm:p-8 space-y-6">
          {dbHealth && !dbHealth.ok && (
            <div className="rounded-2xl px-4 py-3 text-xs font-mono bg-rose-500/15 border border-rose-400/45 text-rose-200 break-all">
              MySQL Connection Error: {dbHealth.error || "Unable to connect to DATABASE_URL"}
            </div>
          )}
          {emailTestInfo && (
            <div
              className={`rounded-2xl px-4 py-3 text-xs font-mono flex items-center justify-between gap-3 border ${
                emailTestInfo.ok
                  ? "bg-emerald-500/12 border-emerald-400/40 text-emerald-200"
                  : "bg-rose-500/12 border-rose-400/40 text-rose-200"
              }`}
            >
              <span className="break-all">{emailTestInfo.message}</span>
              <button
                type="button"
                onClick={() => setEmailTestInfo(null)}
                className="text-white/60 hover:text-white shrink-0 cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
          )}
          {activeTab === "blog" ? (
            <BlogEditorTab />
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Total Leads", value: counts.total, icon: Inbox, accent: "text-[#CA7AFF]" },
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
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
                    className="w-full sm:w-72 bg-[#0D031E] border border-[#CA7AFF]/25 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#CA7AFF]"
                  />
                </div>
              </div>

              {/* Submissions List */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-12 space-y-3">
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
                        New inquiries from this category will appear here.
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
                                {item.meta?.hasCv === "true" && (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">
                                    <FileText size={11} />
                                    CV Attached
                                  </span>
                                )}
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

                          <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                            <span className="text-[11px] font-mono text-white/45">
                              Source: {item.source}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelected(item);
                              }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider bg-[#CA7AFF]/15 text-[#FFE3FF] border border-[#CA7AFF]/35 hover:bg-[#CA7AFF]/30 cursor-pointer"
                            >
                              <Eye size={12} />
                              View Full Info
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {selected && (
                  <div
                    onClick={() => setSelected(null)}
                    className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 flex items-center justify-center"
                  >
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-7 violet-glass-card bg-[#080214] border border-[#CA7AFF]/35 shadow-2xl"
                    >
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
                      {Object.entries(selected.meta || {})
                        .filter(([k]) => !["hasCv", "cvData", "cvMimeType", "cvFileName"].includes(k))
                        .map(([k, v]) => (
                          <div key={k} className="flex items-center gap-2.5 text-white/75">
                            <ExternalLink size={14} className="text-[#CA7AFF]" />
                            <span className="font-mono text-xs uppercase text-white/45">{k}:</span>
                            <span className="truncate">{v}</span>
                          </div>
                        ))}
                    </div>

                    {/* Uploaded CV Preview & Download Card */}
                    {selected.meta?.hasCv === "true" && (
                      <div className="py-4 border-b border-white/10">
                        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#CA7AFF] mb-2">
                          Uploaded CV / Resume
                        </p>
                        <div className="rounded-xl bg-[#06010F]/80 border border-emerald-400/30 p-3.5 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <FileText size={16} className="text-emerald-300 shrink-0" />
                            <span className="text-sm text-white truncate">
                              {selected.meta.cvFileName || "resume.pdf"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setCvPreviewItem(selected)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider bg-[#CA7AFF]/20 text-[#FFE3FF] border border-[#CA7AFF]/45 hover:bg-[#CA7AFF]/35 cursor-pointer"
                            >
                              <Eye size={12} />
                              Preview
                            </button>
                            <a
                              href={`/api/admin/cv?id=${encodeURIComponent(selected.id)}&download=1`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border border-white/20 text-white/80 hover:text-white"
                            >
                              <Download size={12} />
                              Save
                            </a>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="py-4 border-b border-white/10">
                      <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#CA7AFF] mb-2">
                        Submission Details
                      </p>
                      <div className="rounded-xl bg-[#06010F]/80 border border-[#CA7AFF]/20 p-4 text-sm text-white/85 whitespace-pre-wrap leading-relaxed break-words">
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
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>

      {/* CV Preview Modal */}
      {cvPreviewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setCvPreviewItem(null)}
        >
          <div
            className="w-full max-w-4xl h-[85vh] rounded-3xl bg-[#080214] border border-[#CA7AFF]/35 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#CA7AFF]">
                  CV Preview — {cvPreviewItem.name}
                </p>
                <p className="text-sm text-white truncate">
                  {cvPreviewItem.meta.cvFileName || "resume.pdf"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`/api/admin/cv?id=${encodeURIComponent(cvPreviewItem.id)}&download=1`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider violet-btn-primary"
                >
                  <Download size={13} />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setCvPreviewItem(null)}
                  className="h-9 w-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/75 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-[#04010A]">
              {cvPreviewItem.meta.cvMimeType?.includes("pdf") ||
              cvPreviewItem.meta.cvFileName?.toLowerCase().endsWith(".pdf") ? (
                <iframe
                  src={`/api/admin/cv?id=${encodeURIComponent(cvPreviewItem.id)}`}
                  title="CV Preview"
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                  <FileText size={42} className="text-[#CA7AFF] mb-4" />
                  <p className="font-display font-semibold text-xl text-white">
                    {cvPreviewItem.meta.cvFileName}
                  </p>
                  <p className="mt-2 text-sm text-white/60 max-w-md">
                    Inline browser preview is available for PDF files. Click Download above to open
                    this Word document.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
