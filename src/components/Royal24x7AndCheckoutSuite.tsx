"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  buildNotificationLinks,
  type RoyalDurationPlan,
  type RoyalPlanSpec,
  ROYAL_AD_MODELS,
  ROYAL_DURATION_PLANS,
  ROYAL_PAID_PLANS,
  ROYAL_PAYMENT_INFO,
  runRoyal24x7Monitor,
  type BillingDurationId,
} from "@/modules/seo-engine/royal-24-7-engine";

export interface RegisteredSalonItem {
  id: string;
  name: string;
  category: string;
  district: string;
  phone: string;
  instagram: string;
  durationPlan: BillingDurationId;
  tierPlan: "FREE" | "VIP" | "CIP";
  adModel: "CPC" | "LEAD";
  dailyBudgetLabel: string;
  imageUrl: string;
  createdAt: string;
}

const SERVICE_CATEGORIES = [
  { id: "hair-keratin", label: "کراتین و احیای مو", tag: "پرتقاضای گوگل و GEO" },
  { id: "color-balayage", label: "رنگ، لایت و بالیاژ", tag: "نمونه‌کار محور" },
  { id: "nail-art", label: "کاشت و ترمیم ناخن", tag: "رزرو سریع" },
  { id: "skin-clinic", label: "فیشیال و کلینیک پوست", tag: "اعتماد تخصصی" },
  { id: "brow-lash", label: "لیفت و اکستنشن مژه/ابرو", tag: "محبوب محلی" },
  { id: "bridal-makeup", label: "میکاپ و شنیون تخصصی", tag: "مناسبتی و VIP" },
] as const;

const FREE_TOKEN_LIMIT = 3;
const STORAGE_TOKENS_KEY = "royal_motors_free_tokens_used_v1";
const STORAGE_SALONS_KEY = "royal_salon_registered_items_v1";

const DEFAULT_SALON_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#171410"/>
          <stop offset="100%" stop-color="#0b0b0c"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bg)"/>
      <rect x="20" y="20" width="600" height="320" rx="22" fill="none" stroke="#eab308" stroke-opacity="0.4" stroke-width="2"/>
      <text x="320" y="162" text-anchor="middle" fill="#facc15" font-family="sans-serif" font-size="28" font-weight="bold">ROYAL SALON</text>
      <text x="320" y="204" text-anchor="middle" fill="#e5e7eb" font-family="sans-serif" font-size="16">پروفایل مرکز زیبایی و کلینیک</text>
    </svg>`
  );

export default function Royal24x7AndCheckoutSuite() {
  const [activeTab, setActiveTab] = useState<"monitor" | "register" | "plans">("monitor");

  // 24/7 Engine & SERP / Hooks state
  const [handleInput, setHandleInput] = useState("@royalsalon_official");
  const [districtInput, setDistrictInput] = useState("منطقه ۲ - سعادت‌آباد");
  const [selectedCategoryLabel, setSelectedCategoryLabel] = useState<string>(SERVICE_CATEGORIES[0].label);
  const [commandInput, setCommandInput] = useState("");
  const [freeTokensUsed, setFreeTokensUsed] = useState<number>(0);

  // Plans & CPC/Lead & Payment state
  const [selectedTier, setSelectedTier] = useState<"VIP" | "CIP">("VIP");
  const [selectedDuration, setSelectedDuration] = useState<BillingDurationId>("3M");
  const [adModel, setAdModel] = useState<"CPC" | "LEAD">("LEAD");
  const [dailyBudget, setDailyBudget] = useState<string>("روزانه ۳۵۰,۰۰۰ تومان (سقف ایمن)");
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [receiptNote, setReceiptNote] = useState("");
  const [checkoutSubmitted, setCheckoutSubmitted] = useState(false);

  // Tiktime-like registration + photo upload/URL state
  const [salonName, setSalonName] = useState("");
  const [salonDistrict, setSalonDistrict] = useState("منطقه ۲ - سعادت‌آباد");
  const [salonPhone, setSalonPhone] = useState("");
  const [salonInstagram, setSalonInstagram] = useState("");
  const [salonImageInput, setSalonImageInput] = useState(DEFAULT_SALON_IMAGE);
  const [imageErrorMsg, setImageErrorMsg] = useState("");
  const [registeredSalons, setRegisteredSalons] = useState<RegisteredSalonItem[]>([]);
  const [copiedKey, setCopiedKey] = useState("");

  useEffect(() => {
    try {
      const savedTokens = Number(localStorage.getItem(STORAGE_TOKENS_KEY) || "0");
      if (!Number.isNaN(savedTokens) && savedTokens >= 0) {
        setFreeTokensUsed(Math.min(FREE_TOKEN_LIMIT, savedTokens));
      }
      const rawSalons = localStorage.getItem(STORAGE_SALONS_KEY);
      if (rawSalons) {
        const parsed = JSON.parse(rawSalons);
        if (Array.isArray(parsed)) setRegisteredSalons(parsed);
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const remainingTokens = Math.max(0, FREE_TOKEN_LIMIT - freeTokensUsed);
  const isFreeQuotaLocked = remainingTokens === 0;

  const snapshot = useMemo(
    () =>
      runRoyal24x7Monitor({
        handleOrUrl: handleInput,
        district: districtInput,
        category: selectedCategoryLabel,
        plan: selectedTier,
      }),
    [handleInput, districtInput, selectedCategoryLabel, selectedTier]
  );

  const notifyLinks = useMemo(() => {
    const durationTitle =
      ROYAL_DURATION_PLANS.find((d: RoyalDurationPlan) => d.id === selectedDuration)?.title || selectedDuration;
    const adTitle = adModel === "LEAD" ? ROYAL_AD_MODELS.leadLabel : ROYAL_AD_MODELS.cpcLabel;
    const combinedNote = [
      `دوره: ${durationTitle}`,
      `مدل: ${adTitle} (${dailyBudget})`,
      receiptNote.trim(),
    ]
      .filter(Boolean)
      .join(" | ");

    return buildNotificationLinks({
      planId: selectedTier,
      buyerName,
      buyerPhone,
      pageHandle: handleInput,
      district: districtInput,
      receiptNote: combinedNote,
    });
  }, [selectedTier, selectedDuration, adModel, dailyBudget, receiptNote, buyerName, buyerPhone, handleInput, districtInput]);

  function copyText(text: string, key: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 2200);
  }

  function consumeFreeTokenIfNeeded(): boolean {
    if (remainingTokens > 0) {
      const nextUsed = Math.min(FREE_TOKEN_LIMIT, freeTokensUsed + 1);
      setFreeTokensUsed(nextUsed);
      try {
        localStorage.setItem(STORAGE_TOKENS_KEY, String(nextUsed));
      } catch {
        // ignore
      }
      return true;
    }
    setActiveTab("plans");
    return false;
  }

  function handleRunAuditWithToken(e: React.FormEvent) {
    e.preventDefault();
    consumeFreeTokenIfNeeded();
  }

  function handleQuickCommand(e: React.FormEvent) {
    e.preventDefault();
    const cmd = commandInput.trim();
    if (!cmd) return;
    if (cmd.toLowerCase().includes("cip")) {
      setSelectedTier("CIP");
      setActiveTab("plans");
      return;
    }
    if (cmd.toLowerCase().includes("vip")) {
      setSelectedTier("VIP");
      setActiveTab("plans");
      return;
    }
    const clean = cmd.replace(/^\/[a-zA-Z0-9_-]+\s*/i, "").trim();
    if (clean) {
      setHandleInput(clean.startsWith("@") ? clean : "@" + clean.split(/s+/)[0]);
    }
    setActiveTab("monitor");
    consumeFreeTokenIfNeeded();
  }

  function handlePhotoFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setImageErrorMsg("");
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageErrorMsg("لطفاً فقط فایل تصویری (JPG, PNG, WEBP) انتخاب کنید.");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setImageErrorMsg("حجم فایل بیشتر از ۴ مگابایت است؛ تصویر سبک‌تر انتخاب کنید یا لینک عکس وارد نمایید.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setSalonImageInput(reader.result);
      }
    };
    reader.onerror = () => {
      setImageErrorMsg("امکان خواندن فایل تصویر نبود؛ لینک مستقیم عکس را وارد کنید.");
    };
    reader.readAsDataURL(file);
  }

  function handleRegisterSalon(e: React.FormEvent) {
    e.preventDefault();
    if (!salonName.trim()) return;

    const newItem: RegisteredSalonItem = {
      id: String(Date.now()),
      name: salonName.trim(),
      category: selectedCategoryLabel,
      district: salonDistrict.trim() || districtInput,
      phone: salonPhone.trim() || "ثبت نشده",
      instagram: salonInstagram.trim()
        ? "@" + salonInstagram.trim().replace(/^@/, "")
        : handleInput,
      durationPlan: selectedDuration,
      tierPlan: remainingTokens > 0 ? "FREE" : selectedTier,
      adModel,
      dailyBudgetLabel: dailyBudget,
      imageUrl: salonImageInput.trim() || DEFAULT_SALON_IMAGE,
      createdAt: new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" }),
    };

    const updated = [newItem, ...registeredSalons];
    setRegisteredSalons(updated);
    try {
      localStorage.setItem(STORAGE_SALONS_KEY, JSON.stringify(updated.slice(0, 20)));
    } catch {
      // ignore
    }

    if (newItem.instagram) {
      setHandleInput(newItem.instagram);
    }
    setDistrictInput(newItem.district);
    setSalonName("");
    setSalonPhone("");
    setSalonInstagram("");
    setImageErrorMsg("");
  }

  const jsonLdSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "BeautySalon",
      name: snapshot.pageAudit.displayName || "رویال سالن و رویالموتورز",
      areaServed: districtInput,
      description: snapshot.pageAudit.serp.metaDescription,
      telephone: ROYAL_PAYMENT_INFO.notifyPhone,
    }),
    [snapshot, districtInput]
  );

  return (
    <section
      id="royal-suite-anchor"
      dir="rtl"
      className="w-full max-w-6xl mx-auto my-8 px-3 sm:px-6 text-neutral-100"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
      />

      <div className="rounded-3xl border border-amber-500/30 bg-neutral-950 shadow-2xl overflow-hidden">
        {/* Header + Quick Command */}
        <div className="p-4 sm:p-6 border-b border-neutral-800/90 bg-gradient-to-l from-amber-950/35 via-neutral-950 to-neutral-950 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>موتور ۲۴/۷ پیج و سایت فعال</span>
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  توکن رایگان باقی‌مانده: {remainingTokens} از {FREE_TOKEN_LIMIT}
                </span>
              </div>
              <h2 className="text-lg sm:text-2xl font-black text-amber-300">
                رویالموتورز ۲۴/۷ | سئو و GEO، ثبت‌نام سالن، پلن‌های ۱/۳/۱۲ ماهه و مشتری‌یار
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                پایش مداوم پیج و سایت برای رقابت در گوگل و موتورهای هوش مصنوعی، ثبت‌نام سریع سالن‌دار با عکس، پلن‌های ۱/۳/۱۲ ماهه و VIP/CIP با مدل کلیک و مشتری‌یار.
              </p>
            </div>

            <form onSubmit={handleQuickCommand} className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
              <input
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                placeholder="دستور سریع: /open salon_id یا vip"
                className="w-full sm:w-64 rounded-xl bg-neutral-900 border border-neutral-700 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-extrabold px-4 py-2.5 text-xs sm:text-sm transition shrink-0"
              >
                اجرای دستور
              </button>
            </form>
          </div>

          {/* Beautiful Category Strip for SEO & GEO */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-neutral-300">دسته‌بندی تخصصی خدمات (بهینه‌شده برای سئو و GEO):</div>
            <div className="flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((cat) => {
                const active = selectedCategoryLabel === cat.label;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategoryLabel(cat.label)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border flex items-center gap-1.5 ${
                      active
                        ? "bg-amber-400 text-neutral-950 border-amber-300"
                        : "bg-neutral-900/90 text-neutral-200 border-neutral-800 hover:border-amber-500/40"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`text-[10px] ${active ? "text-neutral-900" : "text-amber-300/80"}`}>
                      ({cat.tag})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Tabs */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => setActiveTab("monitor")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                activeTab === "monitor"
                  ? "bg-amber-400 text-neutral-950"
                  : "bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800"
              }`}
            >
              ۱. پایش ۲۴/۷، SERP و قلاب/هوک ({remainingTokens}/{FREE_TOKEN_LIMIT} توکن)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("register")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                activeTab === "register"
                  ? "bg-amber-400 text-neutral-950"
                  : "bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800"
              }`}
            >
              ۲. ثبت‌نام سالن‌دار + آپلود عکس
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("plans")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                activeTab === "plans"
                  ? "bg-amber-400 text-neutral-950"
                  : "bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800"
              }`}
            >
              ۳. پلن‌های ۱/۳/۱۲ ماهه، VIP/CIP و مشتری‌یار
            </button>
          </div>
        </div>

        {/* TAB 1: 24/7 ENGINE, METRICS, SERP & 2 HOOK SCENARIOS */}
        {activeTab === "monitor" && (
          <div className="p-4 sm:p-6 space-y-6">
            <form onSubmit={handleRunAuditWithToken} className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">آیدی یا لینک پیج</label>
                <input
                  type="text"
                  value={handleInput}
                  onChange={(e) => setHandleInput(e.target.value)}
                  className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-400 mb-1">منطقه / محله (GEO)</label>
                <input
                  type="text"
                  value={districtInput}
                  onChange={(e) => setDistrictInput(e.target.value)}
                  className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-400 mb-1">دسته انتخاب‌شده</label>
                <input
                  type="text"
                  value={selectedCategoryLabel}
                  onChange={(e) => setSelectedCategoryLabel(e.target.value)}
                  className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-extrabold px-4 py-2.5 text-sm transition"
                >
                  {isFreeQuotaLocked ? "اتمام ۳ توکن — مشاهده پلن‌ها" : "اجرای پایش ۲۴/۷ (مصرف ۱ توکن)"}
                </button>
              </div>
            </form>

            {isFreeQuotaLocked && (
              <div className="rounded-2xl bg-amber-950/40 border border-amber-400/50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="space-y-1 text-xs sm:text-sm">
                  <div className="font-extrabold text-amber-300">
                    سقف ۳ تست رایگان این دستگاه تکمیل شده است!
                  </div>
                  <div className="text-neutral-200">
                    برای ادامه پایش ۲۴/۷ نامحدود، دریافت سناریوهای بیشتر و فعال‌سازی مدل کلیک/مشتری‌یار، پلن ۱، ۳ یا ۱۲ ماهه (VIP یا CIP) را انتخاب کنید.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("plans")}
                  className="rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black px-4 py-2.5 text-xs sm:text-sm shrink-0"
                >
                  انتخاب پلن و واریز
                </button>
              </div>
            )}

            {/* KPI Summary */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-4">
                <div className="text-xs text-neutral-400">امتیاز کل رویالموتورز</div>
                <div className="mt-1 text-2xl font-black text-amber-300">{snapshot.pageAudit.overallScore}/100</div>
              </div>
              <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-4">
                <div className="text-xs text-neutral-400">سئو / GEO محلی</div>
                <div className="mt-1 text-2xl font-black text-emerald-300">
                  {snapshot.pageAudit.seoScore}% / {snapshot.pageAudit.geoScore}%
                </div>
              </div>
              <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-4">
                <div className="text-xs text-neutral-400">سلامت ۲۴/۷ سایت</div>
                <div className="mt-1 text-2xl font-black text-sky-300">{snapshot.siteHealthScore}/100</div>
              </div>
              <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-4">
                <div className="text-xs text-neutral-400">نرخ تعامل تخمینی</div>
                <div className="mt-1 text-2xl font-black text-amber-200">{snapshot.pageAudit.engagementEstimate}</div>
              </div>
            </div>

            {/* Google SERP Preview */}
            <div className="rounded-2xl bg-neutral-900/90 border border-neutral-800 p-4 sm:p-5 space-y-2">
              <div className="text-xs font-extrabold text-amber-300">پیش‌نمایش نتیجه جستجو (SERP شبیه گوگل و AI Search)</div>
              <div className="text-xs text-emerald-300/90 truncate" dir="ltr">
                {snapshot.pageAudit.serp.displayUrl}
              </div>
              <div className="text-base sm:text-lg font-bold text-sky-300">{snapshot.pageAudit.serp.pageTitle}</div>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">{snapshot.pageAudit.serp.metaDescription}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {snapshot.pageAudit.serp.richSnippets.map((snip: string, i: number) => (
                  <span key={i} className="text-[11px] px-2.5 py-1 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-300">
                    {snip}
                  </span>
                ))}
              </div>
            </div>

            {/* 2 Hook + Follow-Up Hook Scenarios */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {snapshot.pageAudit.hooks.map((sc: any) => (
                <div key={sc.id} className="rounded-2xl bg-neutral-900 border border-amber-500/25 p-4 sm:p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-amber-300">{sc.title}</h3>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">
                      {sc.expectedLift}
                    </span>
                  </div>
                  <div className="text-xs text-neutral-400">قالب پیشنهادی: {sc.format}</div>
                  <div className="rounded-xl bg-neutral-950 p-3 border border-neutral-800 text-xs sm:text-sm text-white">
                    <strong className="text-amber-300">قلاب اصلی:</strong> {sc.hook}
                  </div>
                  <div className="rounded-xl bg-neutral-950 p-3 border border-neutral-800 text-xs sm:text-sm text-sky-200">
                    <strong className="text-sky-300">هوک مکمل:</strong> {sc.followUpHook}
                  </div>
                  <div className="text-xs text-neutral-300">
                    <strong className="text-emerald-300">فراخوان اقدام (CTA):</strong> {sc.cta}
                  </div>
                </div>
              ))}
            </div>

            {/* All 7 Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {snapshot.pageAudit.metrics.map((m: any) => (
                <div key={m.id} className="rounded-2xl bg-neutral-900/75 border border-neutral-800 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs sm:text-sm text-white">{m.label}</span>
                    <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300">
                      {m.score}/{m.target} • {m.status}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-neutral-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full"
                      style={{ width: `${Math.min(100, m.score)}%` }}
                    />
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{m.insight}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: TIKTIME-LIKE SALON REGISTRATION + PHOTO UPLOAD */}
        {activeTab === "register" && (
          <div className="p-4 sm:p-6 space-y-6">
            <form onSubmit={handleRegisterSalon} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-neutral-400 mb-1">نام سالن یا کلینیک *</label>
                    <input
                      type="text"
                      required
                      value={salonName}
                      onChange={(e) => setSalonName(e.target.value)}
                      placeholder="مثلاً: سالن تخصصی زیبایی رویال"
                      className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-neutral-400 mb-1">منطقه / محله</label>
                    <input
                      type="text"
                      value={salonDistrict}
                      onChange={(e) => setSalonDistrict(e.target.value)}
                      placeholder="مثلاً: منطقه ۲ - سعادت‌آباد"
                      className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-neutral-400 mb-1">شماره تماس رزرو و هماهنگی</label>
                    <input
                      type="text"
                      value={salonPhone}
                      onChange={(e) => setSalonPhone(e.target.value)}
                      placeholder="0912..."
                      className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-neutral-400 mb-1">آیدی اینستاگرام</label>
                    <input
                      type="text"
                      value={salonInstagram}
                      onChange={(e) => setSalonInstagram(e.target.value)}
                      placeholder="@salon_handle"
                      className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                </div>

                {/* Photo upload from device + direct image URL */}
                <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-4 space-y-3">
                  <div className="text-xs sm:text-sm font-extrabold text-amber-300">
                    افزودن عکس سالن (آپلود فایل از گوشی/سیستم یا وارد کردن لینک مستقیم عکس)
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                    <label className="cursor-pointer rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-extrabold px-4 py-2.5 text-xs text-center transition shrink-0">
                      انتخاب فایل عکس از دستگاه
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoFileChange}
                        className="hidden"
                      />
                    </label>
                    <input
                      type="text"
                      value={salonImageInput}
                      onChange={(e) => {
                        setImageErrorMsg("");
                        setSalonImageInput(e.target.value);
                      }}
                      placeholder="یا لینک مستقیم تصویر (https://...)"
                      className="w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3.5 py-2.5 text-xs text-white"
                    />
                  </div>
                  {imageErrorMsg && <p className="text-xs text-rose-400">{imageErrorMsg}</p>}
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black px-6 py-3 text-sm transition"
                >
                  ثبت سریع سالن در رویال سالن
                </button>
              </div>

              {/* Live Photo Preview */}
              <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-4 flex flex-col justify-between space-y-3">
                <div className="text-xs font-bold text-neutral-300">پیش‌نمایش زنده تصویر سالن</div>
                <div className="w-full h-48 rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800">
                  <img
                    src={salonImageInput || DEFAULT_SALON_IMAGE}
                    alt="پیش‌نمایش سالن"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = DEFAULT_SALON_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-[11px] text-neutral-400">
                  دسته فعال: <strong className="text-amber-300">{selectedCategoryLabel}</strong> • پلن دوره:{" "}
                  <strong className="text-amber-300">{selectedDuration}</strong>
                </div>
              </div>
            </form>

            {registeredSalons.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="text-sm font-black text-amber-300">سالن‌های ثبت‌شده ({registeredSalons.length})</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {registeredSalons.map((s) => (
                    <div key={s.id} className="rounded-2xl bg-neutral-900 border border-neutral-800 overflow-hidden">
                      <img
                        src={s.imageUrl || DEFAULT_SALON_IMAGE}
                        alt={s.name}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = DEFAULT_SALON_IMAGE;
                        }}
                        className="w-full h-40 object-cover bg-neutral-950"
                      />
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-sm text-white">{s.name}</span>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300">
                            {s.durationPlan} • {s.tierPlan}
                          </span>
                        </div>
                        <div className="text-xs text-neutral-400">
                          {s.category} • {s.district}
                        </div>
                        <div className="text-xs text-amber-200/90">
                          {s.instagram} • تماس: {s.phone}
                        </div>
                        <div className="text-[11px] text-emerald-300/90">
                          {s.adModel === "LEAD" ? "مشتری‌یار" : "کلیک (CPC)"} ({s.dailyBudgetLabel})
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: 1M / 3M / 1Y PLANS + VIP/CIP + CPC/LEAD + CARD & NOTIFICATIONS */}
        {activeTab === "plans" && (
          <div className="p-4 sm:p-6 space-y-6">
            {/* Duration Plans: 1M, 3M, 1Y */}
            <div className="space-y-2.5">
              <div className="text-sm font-black text-amber-300">انتخاب بازه اشتراک (۱ ماهه، ۳ ماهه و ۱ ساله)</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ROYAL_DURATION_PLANS.map((dur: RoyalDurationPlan) => {
                  const active = selectedDuration === dur.id;
                  return (
                    <div
                      key={dur.id}
                      onClick={() => setSelectedDuration(dur.id)}
                      className={`cursor-pointer rounded-2xl p-4 border transition space-y-2.5 ${
                        active
                          ? "bg-amber-950/30 border-amber-400"
                          : "bg-neutral-900/85 border-neutral-800 hover:border-neutral-700"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-black text-amber-300">{dur.title}</span>
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-200">
                          {dur.discountBadge}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-300">{dur.subtitle}</p>
                      <ul className="space-y-1 text-xs text-neutral-200">
                        {dur.perks.map((pk: string, idx: number) => (
                          <li key={idx}>• {pk}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* VIP & CIP Tier Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ROYAL_PAID_PLANS.map((plan: RoyalPlanSpec) => {
                const isSelected = selectedTier === plan.id;
                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedTier(plan.id)}
                    className={`cursor-pointer rounded-2xl p-5 border transition space-y-3 ${
                      isSelected
                        ? "bg-amber-950/25 border-amber-400 shadow-lg"
                        : "bg-neutral-900/80 border-neutral-800 hover:border-neutral-700"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-lg font-black text-amber-300">{plan.title}</span>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-200 border border-amber-500/30">
                        {plan.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-300">{plan.summary}</p>
                    <ul className="space-y-1.5 text-xs text-neutral-200">
                      {plan.features.map((feat: string, idx: number) => (
                        <li key={idx}>• {feat}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* CPC & Lead (Moshtari-Yar) Model */}
            <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-4 sm:p-5 space-y-3">
              <div className="text-sm font-black text-amber-300">
                مدل تبلیغات بر اساس کلیک (CPC) و مشتری‌یار
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAdModel("LEAD")}
                  className={`text-right rounded-xl p-3.5 border transition ${
                    adModel === "LEAD"
                      ? "bg-emerald-950/30 border-emerald-400"
                      : "bg-neutral-950 border-neutral-800"
                  }`}
                >
                  <div className="text-sm font-bold text-emerald-300">{ROYAL_AD_MODELS.leadLabel}</div>
                  <div className="text-xs text-neutral-300 mt-1">{ROYAL_AD_MODELS.leadDesc}</div>
                </button>
                <button
                  type="button"
                  onClick={() => setAdModel("CPC")}
                  className={`text-right rounded-xl p-3.5 border transition ${
                    adModel === "CPC"
                      ? "bg-sky-950/30 border-sky-400"
                      : "bg-neutral-950 border-neutral-800"
                  }`}
                >
                  <div className="text-sm font-bold text-sky-300">{ROYAL_AD_MODELS.cpcLabel}</div>
                  <div className="text-xs text-neutral-300 mt-1">{ROYAL_AD_MODELS.cpcDesc}</div>
                </button>
              </div>
              <div>
                <label className="block text-xs text-neutral-400 mb-1">سقف بودجه روزانه پیشنهادی</label>
                <input
                  type="text"
                  value={dailyBudget}
                  onChange={(e) => setDailyBudget(e.target.value)}
                  className="w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3.5 py-2 text-xs sm:text-sm text-white"
                />
              </div>
            </div>

            {/* Card Transfer & Instant Bale / WhatsApp Alert */}
            <div className="rounded-2xl bg-neutral-900 border border-amber-500/35 p-5 space-y-4">
              <div className="text-sm font-black text-amber-300">
                واریز کارت‌به‌کارت و ارسال نوتیفیکیشن به بله و واتساپ ({ROYAL_PAYMENT_INFO.notifyPhone})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="rounded-xl bg-neutral-950 p-3 border border-neutral-800">
                  <div className="text-neutral-400 text-xs">شماره کارت</div>
                  <div className="mt-1 font-mono font-extrabold text-white select-all" dir="ltr">
                    {ROYAL_PAYMENT_INFO.cardNumber}
                  </div>
                </div>
                <div className="rounded-xl bg-neutral-950 p-3 border border-neutral-800">
                  <div className="text-neutral-400 text-xs">به‌نام</div>
                  <div className="mt-1 font-bold text-amber-200">{ROYAL_PAYMENT_INFO.accountHolder}</div>
                </div>
                <div className="rounded-xl bg-neutral-950 p-3 border border-neutral-800">
                  <div className="text-neutral-400 text-xs">شماره اعلان بله و واتساپ</div>
                  <div className="mt-1 font-mono font-bold text-emerald-300" dir="ltr">
                    {ROYAL_PAYMENT_INFO.notifyPhone}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="نام مشتری یا نام سالن"
                  className="rounded-xl bg-neutral-950 border border-neutral-800 px-3.5 py-2.5 text-xs sm:text-sm text-white"
                />
                <input
                  type="text"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  placeholder="شماره تماس مشتری"
                  className="rounded-xl bg-neutral-950 border border-neutral-800 px-3.5 py-2.5 text-xs sm:text-sm text-white"
                />
                <input
                  type="text"
                  value={receiptNote}
                  onChange={(e) => setReceiptNote(e.target.value)}
                  placeholder="شماره پیگیری / توضیح واریز (اختیاری)"
                  className="rounded-xl bg-neutral-950 border border-neutral-800 px-3.5 py-2.5 text-xs sm:text-sm text-white"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCheckoutSubmitted(true)}
                  className="rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black px-5 py-2.5 text-xs sm:text-sm transition"
                >
                  ثبت سفارش ({selectedDuration} • {selectedTier})
                </button>
                <a
                  href={notifyLinks.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 text-xs sm:text-sm transition"
                >
                  اعلان واتساپ ({ROYAL_PAYMENT_INFO.notifyPhone})
                </a>
                <a
                  href={notifyLinks.baleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold px-4 py-2.5 text-xs sm:text-sm transition"
                >
                  اعلان بله ({ROYAL_PAYMENT_INFO.notifyPhone})
                </a>
                <button
                  type="button"
                  onClick={() => copyText(notifyLinks.openCommand, "cmd-order")}
                  className="rounded-xl bg-neutral-800 hover:bg-neutral-700 text-amber-300 font-bold px-4 py-2.5 text-xs sm:text-sm transition"
                >
                  {copiedKey === "cmd-order" ? "دستور کپی شد ✓" : "کپی دستور باز کردن"}
                </button>
              </div>

              {checkoutSubmitted && (
                <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/30 p-3.5 text-xs text-emerald-200 space-y-1">
                  <div className="font-bold">سفارش آماده ارسال شد.</div>
                  <div>
                    واریز را به کارت <strong dir="ltr">{ROYAL_PAYMENT_INFO.cardNumber}</strong> به نام{" "}
                    <strong>{ROYAL_PAYMENT_INFO.accountHolder}</strong> انجام دهید و دکمه واتساپ یا بله را بزنید.
                  </div>
                  <div className="font-mono text-amber-300 pt-1" dir="ltr">
                    {notifyLinks.openCommand}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
