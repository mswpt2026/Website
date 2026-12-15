"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Dumbbell,
  Sparkles,
  MessageSquareQuote,
  Instagram,
  Inbox,
  Settings,
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Sun,
  Moon,
  Check,
  Search,
  Menu,
  X,
  Upload,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import type {
  CMSData,
  CMSProgramItem,
  CMSTransformationCase,
  CMSTestimonialItem,
  CMSInstagramPost,
  SiteSettings,
} from "@/app/api/cms/route";

type TabType =
  | "dashboard"
  | "programs"
  | "transformations"
  | "testimonials"
  | "instagram"
  | "inquiries"
  | "settings";

interface ConsultationRecord {
  id: string;
  submittedAt: string;
  name: string;
  email: string;
  phone: string;
  fitnessGoals: string;
  coachingType: string;
  message: string;
  status?: "New" | "Contacted" | "Enrolled";
}

export default function AdminCMSPage() {
  // Default to LIGHT MODE as requested by the user
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeTab, setActiveTab] = useState<TabType>("programs");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [cmsData, setCmsData] = useState<CMSData | null>(null);
  const [consultations, setConsultations] = useState<ConsultationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal states
  const [editingProgram, setEditingProgram] = useState<CMSProgramItem | null>(
    null
  );
  const [isNewProgram, setIsNewProgram] = useState(false);

  const [editingTransformation, setEditingTransformation] =
    useState<CMSTransformationCase | null>(null);
  const [isNewTransformation, setIsNewTransformation] = useState(false);

  const [editingTestimonial, setEditingTestimonial] =
    useState<CMSTestimonialItem | null>(null);
  const [isNewTestimonial, setIsNewTestimonial] = useState(false);

  const [editingIgPost, setEditingIgPost] = useState<CMSInstagramPost | null>(
    null
  );
  const [isNewIgPost, setIsNewIgPost] = useState(false);

  const [settingsDraft, setSettingsDraft] = useState<SiteSettings | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const fetchCMS = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/cms", { cache: "no-store" });
      const data = await res.json();
      if (data.ok && data.cms) {
        setCmsData(data.cms);
        setSettingsDraft(data.cms.settings);
        setConsultations(data.consultations || []);
      }
    } catch (err) {
      console.error("Failed to fetch CMS:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCMS();
  }, []);

  const persistCMS = async (
    nextCms: CMSData,
    nextConsultations?: ConsultationRecord[],
    successMsg = "Changes saved to live website"
  ) => {
    setSaving(true);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cms: nextCms,
          ...(nextConsultations ? { consultations: nextConsultations } : {}),
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setCmsData(data.cms);
        setSettingsDraft(data.cms.settings);
        if (data.consultations) setConsultations(data.consultations);
        showToast(successMsg);
      }
    } catch (err) {
      console.error("Save error:", err);
      showToast("Error saving changes");
    } finally {
      setSaving(false);
    }
  };

  // Image File to DataURL helper for instant local uploads inside modals
  const handleImageFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onResult(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const isLight = theme === "light";

  // Theme classes modeled directly on the user's screenshot in Light Mode (and Dark Mode toggle)
  const bgApp = isLight ? "bg-[#F8FAFC] text-[#0F172A]" : "bg-[#0B0D11] text-white";
  const bgSidebar = isLight
    ? "bg-white border-r border-[#E2E8F0]"
    : "bg-[#111318] border-r border-[#1F242D]";
  const bgTopbar = isLight
    ? "bg-white/95 border-b border-[#E2E8F0]"
    : "bg-[#0B0D11]/95 border-b border-[#1F242D]";
  const bgTableWrap = isLight
    ? "bg-white border border-[#E2E8F0] shadow-sm"
    : "bg-[#13161C] border border-[#222630]";
  const bgTableHeader = isLight
    ? "bg-[#F1F5F9] text-[#64748B] border-b border-[#E2E8F0]"
    : "bg-[#171B22] text-[#8A94A6] border-b border-[#222630]";
  const rowBorder = isLight
    ? "border-b border-[#E2E8F0] hover:bg-[#F8FAFC]"
    : "border-b border-[#1E222B] hover:bg-[#181C24]";
  const textSubtle = isLight ? "text-[#64748B]" : "text-[#8A94A6]";
  const badgePill = isLight
    ? "bg-[#F1F5F9] text-[#334155] border border-[#CBD5E1]"
    : "bg-[#1D222B] text-[#CBD5E1] border border-[#2C3340]";
  const actionBtn = isLight
    ? "w-8 h-8 rounded-md border border-[#E2E8F0] bg-white text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] flex items-center justify-center transition-colors"
    : "w-8 h-8 rounded-md border border-[#282E3A] bg-[#181C24] text-[#94A3B8] hover:text-white hover:border-[#3B4454] flex items-center justify-center transition-colors";
  const inputClass = isLight
    ? "w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-base sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#C99A3B] focus:ring-1 focus:ring-[#C99A3B]"
    : "w-full px-3.5 py-2.5 rounded-lg bg-[#0F1217] border border-[#2A303C] text-base sm:text-sm text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#C99A3B]";

  const sidebarItems: {
    id: TabType;
    label: string;
    count?: number;
    icon: React.ReactNode;
  }[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: "programs",
      label: "Programs",
      count: cmsData?.programs.length || 0,
      icon: <Dumbbell className="w-4 h-4" />,
    },
    {
      id: "transformations",
      label: "Transformations",
      count: cmsData?.transformations.length || 0,
      icon: <Sparkles className="w-4 h-4" />,
    },
    {
      id: "testimonials",
      label: "Testimonials",
      count: cmsData?.testimonials.length || 0,
      icon: <MessageSquareQuote className="w-4 h-4" />,
    },
    {
      id: "instagram",
      label: "Instagram Feed",
      count: cmsData?.instagramPosts.length || 0,
      icon: <Instagram className="w-4 h-4" />,
    },
    {
      id: "inquiries",
      label: "Consultations",
      count: consultations.length,
      icon: <Inbox className="w-4 h-4" />,
    },
    {
      id: "settings",
      label: "Site Content",
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  const todayFormatted = () =>
    new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  // CRUD Handlers for Programs
  const openAddProgram = () => {
    const nextNum = String((cmsData?.programs.length || 0) + 1).padStart(
      2,
      "0"
    );
    setIsNewProgram(true);
    setEditingProgram({
      id: `program-${Date.now()}`,
      number: nextNum,
      title: "",
      shortDescription: "",
      image: "/images/program-personal.jpg",
      tag: "PRIVATE COACHING",
      duration: "12-Week Structured Cycle",
      environment: "In-Person or Hybrid",
      idealFor: "",
      pillars: [
        "Custom training architecture",
        "Technique & intensity progression",
      ],
      deliverables: [
        "1-on-1 coaching support",
        "Weekly performance check-ins",
      ],
      status: "Active",
      featured: true,
      updatedAt: todayFormatted(),
    });
  };

  const handleSaveProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmsData || !editingProgram) return;
    const updatedItem: CMSProgramItem = {
      ...editingProgram,
      updatedAt: todayFormatted(),
    };
    const nextPrograms = isNewProgram
      ? [...cmsData.programs, updatedItem]
      : cmsData.programs.map((p) =>
          p.id === updatedItem.id ? updatedItem : p
        );
    setEditingProgram(null);
    await persistCMS(
      { ...cmsData, programs: nextPrograms },
      undefined,
      isNewProgram ? "Program added to catalog" : "Program updated"
    );
  };

  const handleDeleteProgram = async (id: string) => {
    if (!cmsData) return;
    const nextPrograms = cmsData.programs.filter((p) => p.id !== id);
    await persistCMS(
      { ...cmsData, programs: nextPrograms },
      undefined,
      "Program removed"
    );
  };

  // CRUD Handlers for Transformations
  const openAddTransformation = () => {
    const nextIdx = String((cmsData?.transformations.length || 0) + 1).padStart(
      2,
      "0"
    );
    setIsNewTransformation(true);
    setEditingTransformation({
      id: `case-${Date.now()}`,
      code: `CLIENT RESULT ${nextIdx}`,
      category: "BODY RECOMPOSITION & STRENGTH",
      timeframe: "Structured Coaching Protocol",
      focus: "Lean Muscle & Conditioning",
      stage1Image: "/images/client-1-before.jpg",
      stage2Image: "/images/client-1-after.jpg",
      stage1Label: "BEFORE — BASELINE",
      stage2Label: "AFTER — PROGRESSION",
      summary:
        "Disciplined progressive overload paired with tailored nutritional adherence.",
      protocolHighlights: [
        "Structured Strength & Hypertrophy Split",
        "Weekly Check-Ins & Load Progression",
      ],
      statusNote:
        "Verified Train With Walid Client Result — Authentic Before & After Progress.",
      status: "Published",
      featured: true,
      updatedAt: todayFormatted(),
    });
  };

  const handleSaveTransformation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmsData || !editingTransformation) return;
    const updatedItem: CMSTransformationCase = {
      ...editingTransformation,
      updatedAt: todayFormatted(),
    };
    const nextList = isNewTransformation
      ? [...cmsData.transformations, updatedItem]
      : cmsData.transformations.map((t) =>
          t.id === updatedItem.id ? updatedItem : t
        );
    setEditingTransformation(null);
    await persistCMS(
      { ...cmsData, transformations: nextList },
      undefined,
      isNewTransformation
        ? "Transformation case added"
        : "Transformation case updated"
    );
  };

  const handleDeleteTransformation = async (id: string) => {
    if (!cmsData) return;
    const nextList = cmsData.transformations.filter((t) => t.id !== id);
    await persistCMS(
      { ...cmsData, transformations: nextList },
      undefined,
      "Transformation case deleted"
    );
  };

  // CRUD Handlers for Testimonials
  const openAddTestimonial = () => {
    setIsNewTestimonial(true);
    setEditingTestimonial({
      id: `testimonial-${Date.now()}`,
      quote: "",
      clientName: "",
      programTrack: "Personal Training",
      image: "/images/program-personal.jpg",
      rating: 5,
      verificationBadge: "Verified Coaching Client",
      status: "Published",
      featured: true,
      updatedAt: todayFormatted(),
    });
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmsData || !editingTestimonial) return;
    const updatedItem: CMSTestimonialItem = {
      ...editingTestimonial,
      updatedAt: todayFormatted(),
    };
    const nextList = isNewTestimonial
      ? [...cmsData.testimonials, updatedItem]
      : cmsData.testimonials.map((t) =>
          t.id === updatedItem.id ? updatedItem : t
        );
    setEditingTestimonial(null);
    await persistCMS(
      { ...cmsData, testimonials: nextList },
      undefined,
      isNewTestimonial ? "Testimonial added" : "Testimonial updated"
    );
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!cmsData) return;
    const nextList = cmsData.testimonials.filter((t) => t.id !== id);
    await persistCMS(
      { ...cmsData, testimonials: nextList },
      undefined,
      "Testimonial deleted"
    );
  };

  // CRUD Handlers for Instagram Feed
  const openAddIgPost = () => {
    setIsNewIgPost(true);
    setEditingIgPost({
      id: `ig-${Date.now()}`,
      image: "/images/ig-1.jpg",
      category: "STRENGTH TRAINING",
      caption: "",
      aspect: "square",
      status: "Published",
      featured: true,
      updatedAt: todayFormatted(),
    });
  };

  const handleSaveIgPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmsData || !editingIgPost) return;
    const updatedItem: CMSInstagramPost = {
      ...editingIgPost,
      updatedAt: todayFormatted(),
    };
    const nextList = isNewIgPost
      ? [...cmsData.instagramPosts, updatedItem]
      : cmsData.instagramPosts.map((p) =>
          p.id === updatedItem.id ? updatedItem : p
        );
    setEditingIgPost(null);
    await persistCMS(
      { ...cmsData, instagramPosts: nextList },
      undefined,
      isNewIgPost ? "Instagram post added" : "Instagram post updated"
    );
  };

  const handleDeleteIgPost = async (id: string) => {
    if (!cmsData) return;
    const nextList = cmsData.instagramPosts.filter((p) => p.id !== id);
    await persistCMS(
      { ...cmsData, instagramPosts: nextList },
      undefined,
      "Instagram post removed"
    );
  };

  // Consultation Status & Delete
  const handleToggleConsultationStatus = async (id: string) => {
    if (!cmsData) return;
    const order: Array<"New" | "Contacted" | "Enrolled"> = [
      "New",
      "Contacted",
      "Enrolled",
    ];
    const nextConsultations = consultations.map((c) => {
      if (c.id !== id) return c;
      const cur = c.status || "New";
      const nextStatus = order[(order.indexOf(cur) + 1) % order.length];
      return { ...c, status: nextStatus };
    });
    setConsultations(nextConsultations);
    await persistCMS(
      cmsData,
      nextConsultations,
      "Consultation status updated"
    );
  };

  const handleDeleteConsultation = async (id: string) => {
    if (!cmsData) return;
    const nextConsultations = consultations.filter((c) => c.id !== id);
    setConsultations(nextConsultations);
    await persistCMS(cmsData, nextConsultations, "Consultation entry removed");
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmsData || !settingsDraft) return;
    await persistCMS(
      { ...cmsData, settings: settingsDraft },
      undefined,
      "Site content & hero settings updated"
    );
  };

  const q = searchQuery.toLowerCase().trim();

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row ${bgApp} font-sans transition-colors duration-200`}>
      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[#0F172A] text-white text-xs font-medium shadow-xl border border-[#C99A3B]/50">
          <CheckCircle2 className="w-4 h-4 text-[#E5C16D]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MOBILE SIDEBAR BACKDROP */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR — Modeled after the uploaded screenshot */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 shrink-0 flex flex-col justify-between transition-transform duration-300 ${bgSidebar} ${
          mobileSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Top Brand Identity Header */}
          <div
            className={`h-16 px-5 flex items-center justify-between border-b ${
              isLight ? "border-[#E2E8F0]" : "border-[#1F242D]"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#0A0A0A] border border-[#C99A3B]/50 flex items-center justify-center p-1 shrink-0">
                <img
                  src="/images/logo-gold.png"
                  alt="TWW Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-bold tracking-tight leading-none">
                  TWW Admin
                </p>
                <p className={`text-[11px] ${textSubtle} mt-0.5`}>Dashboard</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-md text-[#64748B] hover:text-[#0F172A]"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sidebar Navigation Pills */}
          <nav className="p-3.5 space-y-1.5" aria-label="CMS Sidebar">
            {sidebarItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? isLight
                        ? "bg-[#FEF3C7]/80 text-[#92691B] border border-[#C99A3B]/40 shadow-sm"
                        : "bg-[#C99A3B]/15 text-[#E5C16D] border border-[#C99A3B]/35"
                      : isLight
                      ? "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                      : "text-[#94A3B8] hover:bg-[#181C24] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={
                        isActive
                          ? "text-[#C99A3B]"
                          : isLight
                          ? "text-[#64748B]"
                          : "text-[#64748B]"
                      }
                    >
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  {typeof item.count === "number" && (
                    <span
                      className={`px-2 py-0.5 text-[10px] rounded-full font-mono ${
                        isActive
                          ? "bg-[#C99A3B] text-white"
                          : isLight
                          ? "bg-[#F1F5F9] text-[#64748B]"
                          : "bg-[#1E232D] text-[#8A94A6]"
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Info */}
        <div
          className={`p-4 m-3.5 rounded-lg border text-xs space-y-2 ${
            isLight
              ? "bg-[#F8FAFC] border-[#E2E8F0] text-[#475569]"
              : "bg-[#161922] border-[#232834] text-[#94A3B8]"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[11px] uppercase tracking-wider text-[#C99A3B]">
              TRAIN WITH WALID
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <p className="text-[11px] leading-relaxed">
            All changes made here sync immediately with the live website.
          </p>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER BAR — Matches `<- View Website` on left and Theme Toggle on right */}
        <header
          className={`sticky top-0 z-30 h-16 px-4 sm:px-8 flex items-center justify-between gap-4 backdrop-blur-md ${bgTopbar}`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className={`lg:hidden p-2 rounded-lg border ${
                isLight
                  ? "border-[#E2E8F0] bg-white text-[#0F172A]"
                  : "border-[#222630] bg-[#13161C] text-white"
              }`}
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>

            <Link
              href="/"
              className={`inline-flex items-center gap-2 text-xs font-medium transition-colors ${
                isLight
                  ? "text-[#64748B] hover:text-[#0F172A]"
                  : "text-[#8A94A6] hover:text-white"
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Website</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Search Input */}
            <div className="relative hidden sm:block w-56 md:w-64">
              <Search
                className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${textSubtle}`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter catalog..."
                className={`w-full pl-8 pr-3 py-1.5 rounded-lg text-xs border focus:outline-none ${
                  isLight
                    ? "bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#C99A3B]"
                    : "bg-[#13161C] border-[#222630] text-white placeholder:text-[#64748B] focus:border-[#C99A3B]"
                }`}
              />
            </div>

            <button
              type="button"
              onClick={fetchCMS}
              title="Refresh data"
              className={actionBtn}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            </button>

            {/* Light / Dark Mode Button (Top Right, matching screenshot) */}
            <button
              type="button"
              onClick={() => setTheme(isLight ? "dark" : "light")}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                isLight
                  ? "bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:bg-[#F1F5F9]"
                  : "bg-[#151921] border-[#262C38] text-white hover:bg-[#1E2430]"
              }`}
              aria-label="Toggle Light/Dark Mode"
            >
              {isLight ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span className="hidden sm:inline">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#E5C16D]" />
                  <span className="hidden sm:inline">Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 p-4 sm:p-8 max-w-[1400px] w-full mx-auto space-y-6">
          {/* Mobile Search Bar */}
          <div className="sm:hidden relative">
            <Search
              className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${textSubtle}`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search items..."
              className={`w-full pl-9 pr-3 py-2 rounded-lg text-xs border ${
                isLight
                  ? "bg-white border-[#E2E8F0] text-[#0F172A]"
                  : "bg-[#13161C] border-[#222630] text-white"
              }`}
            />
          </div>

          {/* TAB 1: DASHBOARD OVERVIEW */}
          {activeTab === "dashboard" && cmsData && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">
                    Dashboard
                  </h1>
                  <p className={`text-xs ${textSubtle} mt-1`}>
                    Overview of Train With Walid programs, transformations, and
                    coaching inquiries
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/"
                    target="_blank"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC]"
                  >
                    <span>Open Live Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("programs");
                      openAddProgram();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#C99A3B] hover:bg-[#B3862C] text-white shadow-sm transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Program</span>
                  </button>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Training Programs",
                    val: cmsData.programs.length,
                    sub: "Active coaching tracks",
                    tab: "programs" as TabType,
                  },
                  {
                    label: "Transformations",
                    val: cmsData.transformations.length,
                    sub: "Before & after cases",
                    tab: "transformations" as TabType,
                  },
                  {
                    label: "Client Testimonials",
                    val: cmsData.testimonials.length,
                    sub: "Verified 5-star reviews",
                    tab: "testimonials" as TabType,
                  },
                  {
                    label: "Consultation Leads",
                    val: consultations.length,
                    sub: "Submitted inquiries",
                    tab: "inquiries" as TabType,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    onClick={() => setActiveTab(stat.tab)}
                    className={`p-5 rounded-xl cursor-pointer transition-all ${bgTableWrap} hover:border-[#C99A3B]`}
                  >
                    <p className={`text-xs font-medium ${textSubtle}`}>
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold mt-2">{stat.val}</p>
                    <p className="text-[11px] text-[#C99A3B] font-medium mt-1">
                      {stat.sub} →
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Catalog Table Preview */}
              <div className={`rounded-xl overflow-hidden ${bgTableWrap}`}>
                <div className="px-6 py-4 flex items-center justify-between border-b border-inherit">
                  <h2 className="text-sm font-bold">Active Coaching Programs</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("programs")}
                    className="text-xs font-semibold text-[#C99A3B] hover:underline"
                  >
                    Manage All →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className={`text-[11px] font-semibold uppercase tracking-wider ${bgTableHeader}`}>
                        <th className="py-3.5 px-6">Program</th>
                        <th className="py-3.5 px-4">Brand</th>
                        <th className="py-3.5 px-4">Category</th>
                        <th className="py-3.5 px-4">Availability</th>
                        <th className="py-3.5 px-4">Updated</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      {cmsData.programs.map((prog) => (
                        <tr key={prog.id} className={rowBorder}>
                          <td className="py-3.5 px-6 font-medium">
                            {prog.title}
                          </td>
                          <td className="py-3.5 px-4 text-xs font-bold text-[#C99A3B]">
                            TWW
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] ${badgePill}`}
                            >
                              {prog.tag}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs font-medium text-emerald-600">
                            ✓ {prog.status || "Active"}
                          </td>
                          <td className={`py-3.5 px-4 text-xs ${textSubtle}`}>
                            {prog.updatedAt || "November 16, 2026"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROGRAMS CATALOG (Exact match to screenshot layout) */}
          {activeTab === "programs" && cmsData && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">
                    Programs
                  </h1>
                  <p className={`text-xs ${textSubtle} mt-0.5`}>
                    {cmsData.programs.length} programs in catalog
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openAddProgram}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#C99A3B] hover:bg-[#B3862C] text-white shadow-sm transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD PROGRAM</span>
                </button>
              </div>

              <div className={`rounded-xl overflow-hidden ${bgTableWrap}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[820px]">
                    <thead>
                      <tr
                        className={`text-[10px] font-bold uppercase tracking-[0.08em] ${bgTableHeader}`}
                      >
                        <th className="py-3.5 px-6">PROGRAM</th>
                        <th className="py-3.5 px-4">BRAND</th>
                        <th className="py-3.5 px-4">CODE</th>
                        <th className="py-3.5 px-4">CATEGORY</th>
                        <th className="py-3.5 px-4">AVAILABILITY</th>
                        <th className="py-3.5 px-4">FEATURED</th>
                        <th className="py-3.5 px-4">ADDED</th>
                        <th className="py-3.5 px-6 text-right">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs sm:text-sm">
                      {cmsData.programs
                        .filter(
                          (p) =>
                            !q ||
                            p.title.toLowerCase().includes(q) ||
                            p.tag.toLowerCase().includes(q)
                        )
                        .map((prog) => (
                          <tr
                            key={prog.id}
                            className={`transition-colors ${rowBorder}`}
                          >
                            <td className="py-3.5 px-6">
                              <div className="flex items-center gap-3">
                                <img
                                  src={prog.image}
                                  alt={prog.title}
                                  className="w-9 h-9 rounded-md object-cover border border-[#CBD5E1]/60 shrink-0"
                                />
                                <div>
                                  <p className="font-semibold text-xs sm:text-sm">
                                    {prog.title}
                                  </p>
                                  <p
                                    className={`text-[11px] ${textSubtle} line-clamp-1 max-w-xs`}
                                  >
                                    {prog.shortDescription}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs font-bold text-[#C99A3B]">
                              WALID
                            </td>
                            <td className={`py-3.5 px-4 text-xs font-mono ${textSubtle}`}>
                              #{prog.number}
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-medium ${badgePill}`}
                              >
                                {prog.tag}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                                <Check className="w-3.5 h-3.5" />
                                <span>{prog.status || "Active"}</span>
                              </span>
                            </td>
                            <td className={`py-3.5 px-4 text-xs ${textSubtle}`}>
                              {prog.featured ? "Featured" : "—"}
                            </td>
                            <td className={`py-3.5 px-4 text-xs ${textSubtle}`}>
                              {prog.updatedAt || "November 16, 2026"}
                            </td>
                            <td className="py-3.5 px-6">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsNewProgram(false);
                                    setEditingProgram(prog);
                                  }}
                                  className={actionBtn}
                                  title="Edit Program"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteProgram(prog.id)}
                                  className={`${actionBtn} hover:text-red-600 hover:border-red-300`}
                                  title="Delete Program"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TRANSFORMATIONS CATALOG */}
          {activeTab === "transformations" && cmsData && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">
                    Transformations
                  </h1>
                  <p className={`text-xs ${textSubtle} mt-0.5`}>
                    {cmsData.transformations.length} transformation cases in
                    catalog
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openAddTransformation}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#C99A3B] hover:bg-[#B3862C] text-white shadow-sm transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD TRANSFORMATION</span>
                </button>
              </div>

              <div className={`rounded-xl overflow-hidden ${bgTableWrap}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[820px]">
                    <thead>
                      <tr
                        className={`text-[10px] font-bold uppercase tracking-[0.08em] ${bgTableHeader}`}
                      >
                        <th className="py-3.5 px-6">TRANSFORMATION CASE</th>
                        <th className="py-3.5 px-4">SLOT</th>
                        <th className="py-3.5 px-4">TIMEFRAME</th>
                        <th className="py-3.5 px-4">CATEGORY</th>
                        <th className="py-3.5 px-4">STATUS</th>
                        <th className="py-3.5 px-4">ADDED</th>
                        <th className="py-3.5 px-6 text-right">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs sm:text-sm">
                      {cmsData.transformations
                        .filter(
                          (t) =>
                            !q ||
                            t.category.toLowerCase().includes(q) ||
                            t.focus.toLowerCase().includes(q)
                        )
                        .map((item) => (
                          <tr
                            key={item.id}
                            className={`transition-colors ${rowBorder}`}
                          >
                            <td className="py-3.5 px-6">
                              <div className="flex items-center gap-3">
                                <div className="flex -space-x-2">
                                  <img
                                    src={item.stage1Image}
                                    alt="Before"
                                    className="w-8 h-8 rounded-md object-cover border border-white"
                                  />
                                  <img
                                    src={item.stage2Image}
                                    alt="After"
                                    className="w-8 h-8 rounded-md object-cover border border-[#C99A3B]"
                                  />
                                </div>
                                <div>
                                  <p className="font-semibold text-xs sm:text-sm">
                                    {item.focus}
                                  </p>
                                  <p
                                    className={`text-[11px] ${textSubtle} line-clamp-1 max-w-xs`}
                                  >
                                    {item.summary}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs font-bold text-[#C99A3B]">
                              {item.code}
                            </td>
                            <td className={`py-3.5 px-4 text-xs ${textSubtle}`}>
                              {item.timeframe}
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-medium ${badgePill}`}
                              >
                                {item.category}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                                <Check className="w-3.5 h-3.5" />
                                <span>{item.status || "Published"}</span>
                              </span>
                            </td>
                            <td className={`py-3.5 px-4 text-xs ${textSubtle}`}>
                              {item.updatedAt || "November 16, 2026"}
                            </td>
                            <td className="py-3.5 px-6">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsNewTransformation(false);
                                    setEditingTransformation(item);
                                  }}
                                  className={actionBtn}
                                  title="Edit Transformation"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteTransformation(item.id)
                                  }
                                  className={`${actionBtn} hover:text-red-600 hover:border-red-300`}
                                  title="Delete Transformation"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TESTIMONIALS CATALOG */}
          {activeTab === "testimonials" && cmsData && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">
                    Testimonials
                  </h1>
                  <p className={`text-xs ${textSubtle} mt-0.5`}>
                    {cmsData.testimonials.length} client testimonials in catalog
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openAddTestimonial}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#C99A3B] hover:bg-[#B3862C] text-white shadow-sm transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD TESTIMONIAL</span>
                </button>
              </div>

              <div className={`rounded-xl overflow-hidden ${bgTableWrap}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[820px]">
                    <thead>
                      <tr
                        className={`text-[10px] font-bold uppercase tracking-[0.08em] ${bgTableHeader}`}
                      >
                        <th className="py-3.5 px-6">CLIENT &amp; FEEDBACK</th>
                        <th className="py-3.5 px-4">RATING</th>
                        <th className="py-3.5 px-4">PROGRAM TRACK</th>
                        <th className="py-3.5 px-4">STATUS</th>
                        <th className="py-3.5 px-4">ADDED</th>
                        <th className="py-3.5 px-6 text-right">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs sm:text-sm">
                      {cmsData.testimonials
                        .filter(
                          (t) =>
                            !q ||
                            t.clientName.toLowerCase().includes(q) ||
                            t.quote.toLowerCase().includes(q)
                        )
                        .map((item) => (
                          <tr
                            key={item.id}
                            className={`transition-colors ${rowBorder}`}
                          >
                            <td className="py-3.5 px-6">
                              <div className="flex items-center gap-3">
                                <img
                                  src={item.image}
                                  alt={item.clientName}
                                  className="w-9 h-9 rounded-full object-cover border border-[#C99A3B]"
                                />
                                <div>
                                  <p className="font-semibold text-xs sm:text-sm">
                                    {item.clientName}
                                  </p>
                                  <p
                                    className={`text-[11px] ${textSubtle} line-clamp-1 max-w-md`}
                                  >
                                    &ldquo;{item.quote}&rdquo;
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs font-bold text-[#C99A3B]">
                              {"★".repeat(item.rating)} ({item.rating}.0)
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-medium ${badgePill}`}
                              >
                                {item.programTrack}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                                <Check className="w-3.5 h-3.5" />
                                <span>{item.status || "Published"}</span>
                              </span>
                            </td>
                            <td className={`py-3.5 px-4 text-xs ${textSubtle}`}>
                              {item.updatedAt || "November 16, 2026"}
                            </td>
                            <td className="py-3.5 px-6">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsNewTestimonial(false);
                                    setEditingTestimonial(item);
                                  }}
                                  className={actionBtn}
                                  title="Edit Testimonial"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteTestimonial(item.id)
                                  }
                                  className={`${actionBtn} hover:text-red-600 hover:border-red-300`}
                                  title="Delete Testimonial"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: INSTAGRAM FEED CATALOG */}
          {activeTab === "instagram" && cmsData && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">
                    Instagram Feed
                  </h1>
                  <p className={`text-xs ${textSubtle} mt-0.5`}>
                    {cmsData.instagramPosts.length} posts in @trainwithwalid
                    gallery
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openAddIgPost}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#C99A3B] hover:bg-[#B3862C] text-white shadow-sm transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD INSTAGRAM POST</span>
                </button>
              </div>

              <div className={`rounded-xl overflow-hidden ${bgTableWrap}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[820px]">
                    <thead>
                      <tr
                        className={`text-[10px] font-bold uppercase tracking-[0.08em] ${bgTableHeader}`}
                      >
                        <th className="py-3.5 px-6">POST PREVIEW &amp; CAPTION</th>
                        <th className="py-3.5 px-4">ACCOUNT</th>
                        <th className="py-3.5 px-4">CATEGORY</th>
                        <th className="py-3.5 px-4">STATUS</th>
                        <th className="py-3.5 px-4">ADDED</th>
                        <th className="py-3.5 px-6 text-right">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs sm:text-sm">
                      {cmsData.instagramPosts
                        .filter(
                          (p) =>
                            !q ||
                            p.caption.toLowerCase().includes(q) ||
                            p.category.toLowerCase().includes(q)
                        )
                        .map((post) => (
                          <tr
                            key={post.id}
                            className={`transition-colors ${rowBorder}`}
                          >
                            <td className="py-3.5 px-6">
                              <div className="flex items-center gap-3">
                                <img
                                  src={post.image}
                                  alt={post.caption}
                                  className="w-10 h-10 rounded-md object-cover border border-[#CBD5E1]"
                                />
                                <p className="font-medium text-xs sm:text-sm line-clamp-1 max-w-md">
                                  {post.caption}
                                </p>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs font-bold text-[#C99A3B]">
                              @trainwithwalid
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-medium ${badgePill}`}
                              >
                                {post.category}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                                <Check className="w-3.5 h-3.5" />
                                <span>{post.status || "Published"}</span>
                              </span>
                            </td>
                            <td className={`py-3.5 px-4 text-xs ${textSubtle}`}>
                              {post.updatedAt || "November 16, 2026"}
                            </td>
                            <td className="py-3.5 px-6">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsNewIgPost(false);
                                    setEditingIgPost(post);
                                  }}
                                  className={actionBtn}
                                  title="Edit Post"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteIgPost(post.id)}
                                  className={`${actionBtn} hover:text-red-600 hover:border-red-300`}
                                  title="Delete Post"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: CONSULTATION INQUIRIES */}
          {activeTab === "inquiries" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">
                    Consultation Inquiries
                  </h1>
                  <p className={`text-xs ${textSubtle} mt-0.5`}>
                    {consultations.length} coaching applications submitted via
                    website form
                  </p>
                </div>
              </div>

              <div className={`rounded-xl overflow-hidden ${bgTableWrap}`}>
                {consultations.length === 0 ? (
                  <div className="p-12 text-center space-y-2">
                    <Inbox className="w-8 h-8 text-[#C99A3B] mx-auto" />
                    <p className="text-sm font-semibold">
                      No consultation requests yet
                    </p>
                    <p className={`text-xs ${textSubtle}`}>
                      When visitors submit the Consultation Form on the website,
                      their details will appear here automatically.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[820px]">
                      <thead>
                        <tr
                          className={`text-[10px] font-bold uppercase tracking-[0.08em] ${bgTableHeader}`}
                        >
                          <th className="py-3.5 px-6">CLIENT</th>
                          <th className="py-3.5 px-4">CONTACT</th>
                          <th className="py-3.5 px-4">COACHING TRACK</th>
                          <th className="py-3.5 px-4">FITNESS GOAL</th>
                          <th className="py-3.5 px-4">STATUS</th>
                          <th className="py-3.5 px-4">SUBMITTED</th>
                          <th className="py-3.5 px-6 text-right">ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody className="text-xs sm:text-sm">
                        {consultations.map((c) => (
                          <tr key={c.id} className={rowBorder}>
                            <td className="py-3.5 px-6">
                              <p className="font-semibold">{c.name}</p>
                              <p className={`text-[11px] ${textSubtle} line-clamp-1 max-w-xs`}>
                                {c.message}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 text-xs">
                              <p>{c.email}</p>
                              <p className={textSubtle}>{c.phone}</p>
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-medium ${badgePill}`}
                              >
                                {c.coachingType}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-xs">
                              {c.fitnessGoals}
                            </td>
                            <td className="py-3.5 px-4">
                              <button
                                type="button"
                                onClick={() =>
                                  handleToggleConsultationStatus(c.id)
                                }
                                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:underline"
                                title="Click to cycle status"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>{c.status || "New"}</span>
                              </button>
                            </td>
                            <td className={`py-3.5 px-4 text-xs ${textSubtle}`}>
                              {new Date(c.submittedAt).toLocaleDateString()}
                            </td>
                            <td className="py-3.5 px-6 text-right">
                              <button
                                type="button"
                                onClick={() => handleDeleteConsultation(c.id)}
                                className={`${actionBtn} ml-auto hover:text-red-600`}
                                title="Delete Lead"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 7: SITE CONTENT & HERO SETTINGS */}
          {activeTab === "settings" && settingsDraft && (
            <form onSubmit={handleSaveSettings} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">
                    Site Content &amp; Hero Settings
                  </h1>
                  <p className={`text-xs ${textSubtle} mt-0.5`}>
                    Customize Hero headlines, About Walid biography, imagery,
                    and contact details
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#C99A3B] hover:bg-[#B3862C] text-white shadow-sm transition-colors"
                >
                  <Check className="w-4 h-4" />
                  <span>{saving ? "SAVING..." : "SAVE ALL CHANGES"}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Hero Section Settings */}
                <div className={`p-6 rounded-xl space-y-4 ${bgTableWrap}`}>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-[#C99A3B]">
                    Hero Section
                  </h2>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Top Label Badge
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.heroBadge}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          heroBadge: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Headline Line 1
                      </label>
                      <input
                        type="text"
                        value={settingsDraft.heroTitleLine1}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            heroTitleLine1: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Headline Line 2
                      </label>
                      <input
                        type="text"
                        value={settingsDraft.heroTitleLine2}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            heroTitleLine2: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Gold Line 3
                      </label>
                      <input
                        type="text"
                        value={settingsDraft.heroTitleLine3}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            heroTitleLine3: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Supporting Line 1
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.heroSubtitle1}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          heroSubtitle1: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Supporting Line 2
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.heroSubtitle2}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          heroSubtitle2: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* About Walid & Contact Settings */}
                <div className={`p-6 rounded-xl space-y-4 ${bgTableWrap}`}>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-[#C99A3B]">
                    About Walid &amp; Contact
                  </h2>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      About Paragraph 1
                    </label>
                    <textarea
                      rows={3}
                      value={settingsDraft.aboutParagraph1}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          aboutParagraph1: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      About Paragraph 2
                    </label>
                    <textarea
                      rows={2}
                      value={settingsDraft.aboutParagraph2}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          aboutParagraph2: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Instagram Handle
                      </label>
                      <input
                        type="text"
                        value={settingsDraft.instagramHandle}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            instagramHandle: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Contact Email
                      </label>
                      <input
                        type="email"
                        value={settingsDraft.contactEmail}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            contactEmail: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </form>
          )}
        </main>
      </div>

      {/* MODAL: ADD / EDIT PROGRAM */}
      {editingProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setEditingProgram(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl rounded-xl p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl ${bgTableWrap}`}
          >
            <div className="flex items-center justify-between border-b border-inherit pb-3">
              <h3 className="text-lg font-bold">
                {isNewProgram ? "Add Training Program" : "Edit Training Program"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProgram(null)}
                className={actionBtn}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProgram} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Number
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProgram.number}
                    onChange={(e) =>
                      setEditingProgram({
                        ...editingProgram,
                        number: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">
                    Program Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProgram.title}
                    onChange={(e) =>
                      setEditingProgram({
                        ...editingProgram,
                        title: e.target.value.toUpperCase(),
                      })
                    }
                    placeholder="e.g. PERSONAL TRAINING"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Category Tag
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProgram.tag}
                    onChange={(e) =>
                      setEditingProgram({
                        ...editingProgram,
                        tag: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Availability Status
                  </label>
                  <select
                    value={editingProgram.status || "Active"}
                    onChange={(e) =>
                      setEditingProgram({
                        ...editingProgram,
                        status: e.target.value as "Active" | "Draft",
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Active">Active</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingProgram.shortDescription}
                  onChange={(e) =>
                    setEditingProgram({
                      ...editingProgram,
                      shortDescription: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Program Image (URL or Upload File)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editingProgram.image}
                    onChange={(e) =>
                      setEditingProgram({
                        ...editingProgram,
                        image: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                  <label className="cursor-pointer shrink-0 inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#C99A3B] text-xs font-semibold text-[#C99A3B] hover:bg-[#C99A3B]/10">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageFileUpload(e, (url) =>
                          setEditingProgram({ ...editingProgram, image: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-inherit">
                <button
                  type="button"
                  onClick={() => setEditingProgram(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold border border-[#CBD5E1] text-[#64748B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#C99A3B] text-white"
                >
                  Save Program
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT TRANSFORMATION */}
      {editingTransformation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setEditingTransformation(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl rounded-xl p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl ${bgTableWrap}`}
          >
            <div className="flex items-center justify-between border-b border-inherit pb-3">
              <h3 className="text-lg font-bold">
                {isNewTransformation
                  ? "Add Transformation Case"
                  : "Edit Transformation Case"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingTransformation(null)}
                className={actionBtn}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTransformation} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Focus Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editingTransformation.focus}
                    onChange={(e) =>
                      setEditingTransformation({
                        ...editingTransformation,
                        focus: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    required
                    value={editingTransformation.category}
                    onChange={(e) =>
                      setEditingTransformation({
                        ...editingTransformation,
                        category: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Summary Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingTransformation.summary}
                  onChange={(e) =>
                    setEditingTransformation({
                      ...editingTransformation,
                      summary: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Before Image
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editingTransformation.stage1Image}
                      onChange={(e) =>
                        setEditingTransformation({
                          ...editingTransformation,
                          stage1Image: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                    <label className="cursor-pointer shrink-0 inline-flex items-center px-2.5 rounded-lg border border-[#C99A3B] text-xs text-[#C99A3B]">
                      <Upload className="w-3.5 h-3.5" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageFileUpload(e, (url) =>
                            setEditingTransformation({
                              ...editingTransformation,
                              stage1Image: url,
                            })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    After / Progression Image
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editingTransformation.stage2Image}
                      onChange={(e) =>
                        setEditingTransformation({
                          ...editingTransformation,
                          stage2Image: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                    <label className="cursor-pointer shrink-0 inline-flex items-center px-2.5 rounded-lg border border-[#C99A3B] text-xs text-[#C99A3B]">
                      <Upload className="w-3.5 h-3.5" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageFileUpload(e, (url) =>
                            setEditingTransformation({
                              ...editingTransformation,
                              stage2Image: url,
                            })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-inherit">
                <button
                  type="button"
                  onClick={() => setEditingTransformation(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold border border-[#CBD5E1] text-[#64748B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#C99A3B] text-white"
                >
                  Save Transformation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT TESTIMONIAL */}
      {editingTestimonial && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setEditingTestimonial(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl rounded-xl p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl ${bgTableWrap}`}
          >
            <div className="flex items-center justify-between border-b border-inherit pb-3">
              <h3 className="text-lg font-bold">
                {isNewTestimonial ? "Add Testimonial" : "Edit Testimonial"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingTestimonial(null)}
                className={actionBtn}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTestimonial} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Client Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editingTestimonial.clientName}
                    onChange={(e) =>
                      setEditingTestimonial({
                        ...editingTestimonial,
                        clientName: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Program Track
                  </label>
                  <input
                    type="text"
                    required
                    value={editingTestimonial.programTrack}
                    onChange={(e) =>
                      setEditingTestimonial({
                        ...editingTestimonial,
                        programTrack: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Client Quote
                </label>
                <textarea
                  rows={3}
                  required
                  value={editingTestimonial.quote}
                  onChange={(e) =>
                    setEditingTestimonial({
                      ...editingTestimonial,
                      quote: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-inherit">
                <button
                  type="button"
                  onClick={() => setEditingTestimonial(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold border border-[#CBD5E1] text-[#64748B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#C99A3B] text-white"
                >
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT INSTAGRAM POST */}
      {editingIgPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setEditingIgPost(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl rounded-xl p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl ${bgTableWrap}`}
          >
            <div className="flex items-center justify-between border-b border-inherit pb-3">
              <h3 className="text-lg font-bold">
                {isNewIgPost ? "Add Instagram Post" : "Edit Instagram Post"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingIgPost(null)}
                className={actionBtn}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveIgPost} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Category Label
                </label>
                <input
                  type="text"
                  required
                  value={editingIgPost.category}
                  onChange={(e) =>
                    setEditingIgPost({
                      ...editingIgPost,
                      category: e.target.value.toUpperCase(),
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Caption
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingIgPost.caption}
                  onChange={(e) =>
                    setEditingIgPost({
                      ...editingIgPost,
                      caption: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Image URL or Upload
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingIgPost.image}
                    onChange={(e) =>
                      setEditingIgPost({
                        ...editingIgPost,
                        image: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                  <label className="cursor-pointer shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#C99A3B] text-xs font-semibold text-[#C99A3B]">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageFileUpload(e, (url) =>
                          setEditingIgPost({ ...editingIgPost, image: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-inherit">
                <button
                  type="button"
                  onClick={() => setEditingIgPost(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold border border-[#CBD5E1] text-[#64748B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#C99A3B] text-white"
                >
                  Save Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

