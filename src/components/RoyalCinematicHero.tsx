"use client";

import React, { useEffect, useRef, useState } from "react";

export interface SalonCinematicLevel {
  levelNumber: 1 | 2 | 3 | 4;
  id: "keratin" | "color" | "nails" | "makeup";
  persianTitle: string;
  englishHeadlineTop: string;
  englishHeadlineBottom: string;
  badge: string;
  description: string;
  ctaText: string;
  realisticBehaviorLabel: string;
  metrics: {
    label: string;
    value: string;
  }[];
  gradientOverlay: string;
  ringAccent: string;
}

const FOUR_LEVELS: SalonCinematicLevel[] = [
  {
    levelNumber: 1,
    id: "keratin",
    persianTitle: "کراتین مو",
    englishHeadlineTop: "LEVEL 01 • KERATIN",
    englishHeadlineBottom: "SILK & REPAIR.",
    badge: "سطح ۱ از ۴ • احیا و صافی ماندگار مو",
    description:
      "احیای عمقی تارهای آسیب‌دیده، کاهش وز و ایجاد درخشش آینه‌ای؛ همراه با بهینه‌سازی کلمات کلیدی کراتین و احیای مو در جستجوی محلی و هوش مصنوعی.",
    ctaText: "شروع پایش و ثبت سالن کراتین ←",
    realisticBehaviorLabel: "شبیه‌سازی درخشش و نرمی ساقه مو با حرکت حرکتی صحنه",
    metrics: [
      { label: "احیا و نرمی", value: "۹۴٪" },
      { label: "تقاضای محلی", value: "بسیار بالا" },
      { label: "قلاب پیشنهادی", value: "قبل/بعد واقعی" },
    ],
    gradientOverlay: "from-amber-600/30 via-orange-950/50 to-[#090706]",
    ringAccent: "#fbbf24",
  },
  {
    levelNumber: 2,
    id: "color",
    persianTitle: "رنگ مو",
    englishHeadlineTop: "LEVEL 02 • COLOR",
    englishHeadlineBottom: "RICH TONES.",
    badge: "سطح ۲ از ۴ • رنگ، لایت و بالیاژ تخصصی",
    description:
      "نمایش حرفه‌ای هارمونی رنگ، بالیاژ، آمبره و سلامت مو پس از دکلره؛ جذب مراجعه‌کنندگانی که به دنبال نمونه‌کار شفاف و مشاوره تخصصی هستند.",
    ctaText: "بهینه‌سازی صفحه رنگ و لایت ←",
    realisticBehaviorLabel: "نمایش عمق رنگ و تضاد نوری برای جذب مخاطب نمونه‌کارمحور",
    metrics: [
      { label: "جذابیت بصری", value: "۹۶٪" },
      { label: "نرخ ذخیره پست", value: "+۳۲٪" },
      { label: "مسیر تبدیل", value: "مشاوره دایرکت" },
    ],
    gradientOverlay: "from-orange-600/35 via-amber-950/50 to-[#090706]",
    ringAccent: "#f59e0b",
  },
  {
    levelNumber: 3,
    id: "nails",
    persianTitle: "ناخن",
    englishHeadlineTop: "LEVEL 03 • NAILS",
    englishHeadlineBottom: "SHARP CRAFT.",
    badge: "سطح ۳ از ۴ • کاشت، ژلیش و طراحی ظریف",
    description:
      "تمرکز بر ظرافت مانیکور، استحکام کاشت و سرعت رزرو؛ ایده‌آل برای جذب مشتریان پرتکرار در هر محله از طریق سئو مکانی (GEO) و مدل مشتری‌یار.",
    ctaText: "فعال‌سازی جذب مشتری ناخن ←",
    realisticBehaviorLabel: "تمرکز بر ظرافت فرم و رزرو سریع دوره‌ای در محدوده سالن",
    metrics: [
      { label: "تکرار مراجعه", value: "بالا" },
      { label: "سرعت رزرو", value: "فوری" },
      { label: "مزیت GEO", value: "نزدیک من" },
    ],
    gradientOverlay: "from-yellow-600/25 via-stone-900/60 to-[#090706]",
    ringAccent: "#fde047",
  },
  {
    levelNumber: 4,
    id: "makeup",
    persianTitle: "میکاپ",
    englishHeadlineTop: "LEVEL 04 • MAKEUP",
    englishHeadlineBottom: "ROYAL FINISH.",
    badge: "سطح ۴ از ۴ • میکاپ و گریم حرفه‌ای",
    description:
      "جلوه لوکس میکاپ و گریم با ماندگاری بالا و اعتمادسازی ویژه برای مراسم و مشتریان VIP؛ همراه با اولویت نمایش در پلن‌های حرفه‌ای و مشتری‌یار.",
    ctaText: "مشاهده پلن‌های VIP / CIP میکاپ ←",
    realisticBehaviorLabel: "نورپردازی سینمایی ویژه مشتریان ویژه و مناسبتی",
    metrics: [
      { label: "ارزش رزرو", value: "VIP / CIP" },
      { label: "اعتماد بصری", value: "۹۵٪" },
      { label: "اولویت نمایش", value: "بالاترین سطح" },
    ],
    gradientOverlay: "from-amber-500/35 via-rose-950/30 to-[#090706]",
    ringAccent: "#f97316",
  },
];

export default function RoyalCinematicHero() {
  const [stageIndex, setStageIndex] = useState<number>(0);
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const wheelLockRef = useRef<number>(0);

  const currentLevel = FOUR_LEVELS[stageIndex];

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setStageIndex((prev) => (prev + 1) % FOUR_LEVELS.length);
    }, 6000);
    return () => clearInterval(id);
  }, [autoPlay]);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setParallax({ x: nx * 16, y: ny * -16 });
  }

  function handlePointerLeave() {
    setParallax({ x: 0, y: 0 });
  }

  function handleWheel(e: React.WheelEvent<HTMLElement>) {
    const now = Date.now();
    if (now - wheelLockRef.current < 550) return;
    if (Math.abs(e.deltaY) < 28) return;
    wheelLockRef.current = now;
    setAutoPlay(false);
    if (e.deltaY > 0) {
      setStageIndex((prev) => (prev + 1) % FOUR_LEVELS.length);
    } else {
      setStageIndex((prev) => (prev - 1 + FOUR_LEVELS.length) % FOUR_LEVELS.length);
    }
  }

  function goToWorkspace() {
    const target = document.getElementById("royal-suite-anchor");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section
      dir="rtl"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onWheel={handleWheel}
      onMouseEnter={() => setAutoPlay(false)}
      className="relative w-full min-h-[86vh] bg-[#090706] text-stone-100 overflow-hidden border-b border-amber-500/25 flex flex-col justify-between"
    >
      {/* Dynamic Cinematic Background Glow */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${currentLevel.gradientOverlay} transition-all duration-700`}
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[420px] rounded-full blur-3xl opacity-45 transition-transform duration-300"
        style={{
          background: `radial-gradient(circle, ${currentLevel.ringAccent}55 0%, rgba(180,83,9,0.16) 52%, rgba(9,7,6,0) 75%)`,
          transform: `translate3d(${parallax.x * 1.3}px, ${parallax.y * 1.3}px, 0)`,
        }}
      />

      {/* Top Clean Navigation & 4-Stage Progress Bar */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-5 pb-4 border-b border-white/10 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-sm sm:text-base font-black tracking-wide text-amber-300">
              ROYAL SALON • رویالموتورز
            </span>
            <span className="hidden md:inline-block text-xs text-stone-400">
              مسیر ۴ سطحی تخصصی: کراتین مو ← رنگ مو ← ناخن ← میکاپ
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="px-3 py-1.5 rounded-full text-xs bg-white/5 hover:bg-white/10 border border-white/15 text-stone-200 transition"
            >
              {autoPlay ? "مکث حرکت خودکار" : "پخش خودکار ۴ سطح"}
            </button>
            <button
              type="button"
              onClick={goToWorkspace}
              className="px-4 py-1.5 rounded-full text-xs font-extrabold bg-amber-400 hover:bg-amber-300 text-neutral-950 transition"
            >
              ورود به داشبورد و ثبت‌نام
            </button>
          </div>
        </div>

        {/* 4-Step Segmented Indicator */}
        <div className="grid grid-cols-4 gap-2">
          {FOUR_LEVELS.map((lvl, idx) => {
            const active = idx === stageIndex;
            const passed = idx < stageIndex;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setStageIndex(idx);
                }}
                className="group text-right space-y-1.5 focus:outline-none"
              >
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      active
                        ? "w-full bg-amber-400"
                        : passed
                        ? "w-full bg-amber-500/50"
                        : "w-0 bg-amber-400/40"
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] sm:text-xs">
                  <span className={active ? "font-black text-amber-300" : "text-stone-400 group-hover:text-stone-200"}>
                    ۰{lvl.levelNumber}. {lvl.persianTitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Stage: Typography + Realistic Interactive Visual */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 my-auto">
        <div className="lg:col-span-7 space-y-5 text-right">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-200 text-xs font-bold">
            <span>{currentLevel.badge}</span>
          </div>

          <div dir="ltr" className="text-left space-y-1">
            <div className="text-xs sm:text-sm font-extrabold tracking-widest text-amber-300/90">
              {currentLevel.englishHeadlineTop}
            </div>
            <div className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-none">
              {currentLevel.englishHeadlineBottom}
            </div>
          </div>

          <h1 className="text-xl sm:text-3xl font-black text-amber-200">
            تخصص در {currentLevel.persianTitle} برای جذب مشتری واقعی و صدرنشینی در گوگل و هوش مصنوعی
          </h1>

          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-2xl">
            {currentLevel.description}
          </p>

          {/* Realistic Stage Metrics */}
          <div className="grid grid-cols-3 gap-3 max-w-xl">
            {currentLevel.metrics.map((m, i) => (
              <div
                key={i}
                className="rounded-2xl bg-black/50 border border-white/10 p-3 backdrop-blur-md"
              >
                <div className="text-[11px] text-stone-400">{m.label}</div>
                <div className="text-sm sm:text-base font-black text-amber-300 mt-0.5">{m.value}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={goToWorkspace}
              className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs sm:text-sm transition shadow-lg shadow-amber-500/20"
            >
              {currentLevel.ctaText}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="سطح قبلی"
                onClick={() => {
                  setAutoPlay(false);
                  setStageIndex((prev) => (prev - 1 + FOUR_LEVELS.length) % FOUR_LEVELS.length);
                }}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-amber-200 font-bold transition"
              >
                →
              </button>
              <button
                type="button"
                aria-label="سطح بعدی"
                onClick={() => {
                  setAutoPlay(false);
                  setStageIndex((prev) => (prev + 1) % FOUR_LEVELS.length);
                }}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-amber-200 font-bold transition"
              >
                ←
              </button>
            </div>
          </div>
        </div>

        {/* Right Interactive Luxury Stage Emblem */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div
            className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl bg-gradient-to-b from-white/10 to-black/70 border border-amber-400/30 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center shadow-2xl transition-transform duration-200"
            style={{
              transform: `perspective(900px) rotateY(${parallax.x}deg) rotateX(${parallax.y}deg)`,
            }}
          >
            <div
              className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-black mb-4 border"
              style={{
                borderColor: currentLevel.ringAccent,
                backgroundColor: "rgba(0,0,0,0.55)",
                color: currentLevel.ringAccent,
              }}
            >
              0{currentLevel.levelNumber}
            </div>
            <div className="text-2xl font-black text-white">{currentLevel.persianTitle}</div>
            <div className="text-xs text-amber-200/90 mt-2 leading-relaxed">
              {currentLevel.realisticBehaviorLabel}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4 Level Cards in Exact Order: Keratin -> Color -> Nails -> Makeup */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {FOUR_LEVELS.map((lvl, idx) => {
            const active = idx === stageIndex;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setStageIndex(idx);
                }}
                className={`text-right rounded-2xl p-3.5 sm:p-4 border transition-all backdrop-blur-md ${
                  active
                    ? "bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/15"
                    : "bg-black/50 border-white/10 hover:border-amber-400/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-black text-amber-300">
                    {lvl.levelNumber}. {lvl.persianTitle}
                  </span>
                  <span className="text-[11px] text-stone-400">{lvl.englishHeadlineTop.split("•")[1]?.trim()}</span>
                </div>
                <p className="text-[11px] text-stone-300 mt-1.5 line-clamp-2">
                  {lvl.badge}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
