"use client";

import React, { useEffect, useState } from "react";

interface CinematicSlide {
  id: string;
  tag: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  ctaLabel: string;
  targetAnchor: string;
  accentGlow: string;
  badgeText: string;
  visualType: "serum" | "crown" | "mirror";
}

const SLIDES: CinematicSlide[] = [
  {
    id: "glow",
    tag: "مجموعه اول • احیا و درخشش",
    titleLine1: "THE ROYAL",
    titleLine2: "GLOW.",
    subtitle:
      "ترکیب زیبایی لوکس با هوش مصنوعی رویالموتورز؛ دیده‌شدن سالن و کلینیک شما در صدر گوگل و جستجوهای هوشمند با نورپردازی و هویت بصری ماندگار.",
    ctaLabel: "کاوش و پایش ۲۴/۷ ←",
    targetAnchor: "#royal-suite-anchor",
    accentGlow: "from-amber-500/35 via-orange-600/20 to-transparent",
    badgeText: "سئو و GEO هوشمند • ۲۴/۷",
    visualType: "serum",
  },
  {
    id: "luxury",
    tag: "مجموعه دوم • اوج دقت و اصالت",
    titleLine1: "TURN UP",
    titleLine2: "THE LUXURY.",
    subtitle:
      "جذب مشتریان واقعی در محله شما با مدل مشتری‌یار، سناریوهای قلاب و هوک و معرفی تخصصی خدمات زیبایی بدون هدررفت بودجه.",
    ctaLabel: "ثبت‌نام سریع سالن ←",
    targetAnchor: "#royal-suite-anchor",
    accentGlow: "from-orange-500/40 via-amber-500/20 to-transparent",
    badgeText: "مشتری‌یار و رزرو مستقیم",
    visualType: "crown",
  },
  {
    id: "finish",
    tag: "مجموعه سوم • نتیجه بی‌نقص",
    titleLine1: "THE",
    titleLine2: "FINISH.",
    subtitle:
      "از اولین نگاه در اینستاگرام و گوگل تا رزرو قطعی در سالن؛ مدیریت یکپارچه اعتبار برند، نمونه‌کارها و پلن‌های VIP و CIP.",
    ctaLabel: "مشاهده پلن‌های VIP / CIP ←",
    targetAnchor: "#royal-suite-anchor",
    accentGlow: "from-yellow-500/35 via-amber-700/25 to-transparent",
    badgeText: "اشتراک ۱، ۳ و ۱۲ ماهه",
    visualType: "mirror",
  },
];

export default function RoyalCinematicHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = SLIDES[activeIndex];

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 14, y: ny * -14 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  function scrollToSuite() {
    const el = document.getElementById("royal-suite-anchor");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section
      dir="rtl"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsPaused(true)}
      className="relative w-full min-h-[84vh] bg-[#0c0907] text-stone-100 overflow-hidden border-b border-amber-500/25 select-none flex flex-col justify-between"
    >
      {/* Ambient Warm Golden & Ember Lighting */}
      <div
        className={`pointer-events-none absolute inset-0 bg-radial transition-all duration-1000 bg-gradient-to-tr ${current.accentGlow}`}
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[460px] rounded-full blur-3xl opacity-45 transition-transform duration-500"
        style={{
          background:
            "radial-gradient(circle, rgba(245,158,11,0.42) 0%, rgba(180,83,9,0.18) 48%, rgba(12,9,7,0) 75%)",
          transform: `translate3d(${tilt.x * 1.4}px, ${tilt.y * 1.4}px, 0)`,
        }}
      />

      {/* Subtle Warm Floor / Studio Reflection */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-70"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,9,7,0) 0%, rgba(45,26,12,0.55) 60%, rgba(10,8,6,0.98) 100%)",
        }}
      />

      {/* Top Minimal Editorial Header Bar */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-5 pb-3 flex items-center justify-between gap-4 border-b border-amber-200/10">
        <div className="flex items-center gap-3">
          <span className="text-sm sm:text-base font-black tracking-wider text-amber-200">
            S. ROYAL SALON
          </span>
          <span className="hidden sm:inline-block text-xs text-stone-400">
            — هنر زیبایی، سئو و هوش مصنوعی رویال فام
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={scrollToSuite}
            className="px-3 py-1.5 rounded-full text-xs text-stone-200 hover:text-amber-200 bg-white/5 hover:bg-white/10 border border-white/10 transition"
          >
            جستجو و پایش
          </button>
          <button
            type="button"
            onClick={scrollToSuite}
            className="px-3.5 py-1.5 rounded-full text-xs font-extrabold text-neutral-950 bg-amber-400 hover:bg-amber-300 transition shadow-lg shadow-amber-500/20"
          >
            ورود به پنل ۲۴/۷
          </button>
        </div>
      </header>

      {/* Center Cinematic Stage (Editorial Typography + Floating 3D Luxury Object) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 my-auto">
        {/* Left/Right Navigation Arrows */}
        <button
          type="button"
          aria-label="اسلاید قبلی"
          onClick={() => setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
          className="hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-white/5 hover:bg-amber-400/20 border border-white/15 text-amber-200 transition absolute right-4 top-1/2 -translate-y-1/2 z-30"
        >
          ›
        </button>
        <button
          type="button"
          aria-label="اسلاید بعدی"
          onClick={() => setActiveIndex((prev) => (prev + 1) % SLIDES.length)}
          className="hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-white/5 hover:bg-amber-400/20 border border-white/15 text-amber-200 transition absolute left-4 top-1/2 -translate-y-1/2 z-30"
        >
          ‹
        </button>

        {/* Editorial Headline & Glass CTA */}
        <div className="lg:col-span-6 space-y-5 text-right z-20 lg:pr-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs font-bold">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
            <span>{current.tag}</span>
          </div>

          <div dir="ltr" className="text-left space-y-0.5">
            <div className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight text-stone-100 leading-none drop-shadow-[0_8px_28px_rgba(0,0,0,0.85)]">
              {current.titleLine1}
            </div>
            <div className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent leading-none drop-shadow-[0_8px_28px_rgba(245,158,11,0.35)]">
              {current.titleLine2}
            </div>
          </div>

          <p className="text-xs sm:text-base text-stone-300 leading-relaxed max-w-xl">
            {current.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={scrollToSuite}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-amber-400 hover:text-neutral-950 text-amber-100 border border-amber-300/40 backdrop-blur-md text-xs sm:text-sm font-extrabold tracking-wide transition-all duration-300 shadow-[0_0_30px_rgba(245,158,11,0.2)]"
            >
              {current.ctaLabel}
            </button>
            <span className="px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-amber-200/90">
              {current.badgeText}
            </span>
          </div>
        </div>

        {/* Floating 3D-Style Luxury Beauty & Golden Halo Centerpiece */}
        <div className="lg:col-span-6 flex items-center justify-center relative py-4">
          <div
            className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
            }}
          >
            {/* Golden Orbit Ring (inspired by the swirling golden flame/ribbon in the video) */}
            <svg
              viewBox="0 0 400 400"
              className="absolute inset-0 w-full h-full drop-shadow-[0_0_30px_rgba(251,191,36,0.55)]"
            >
              <defs>
                <linearGradient id="royalGoldArc" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#ea580c" stopOpacity="0.15" />
                </linearGradient>
                <radialGradient id="vesselCore" cx="50%" cy="42%" r="55%">
                  <stop offset="0%" stopColor="#fef3c7" />
                  <stop offset="40%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#291509" />
                </radialGradient>
              </defs>

              {/* Swirling Golden Ribbon */}
              <ellipse
                cx="200"
                cy="235"
                rx="162"
                ry="56"
                fill="none"
                stroke="url(#royalGoldArc)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="420 140"
              />
              <ellipse
                cx="200"
                cy="228"
                rx="145"
                ry="44"
                fill="none"
                stroke="#fef08a"
                strokeOpacity="0.45"
                strokeWidth="2.5"
              />

              {/* Luxury Golden Elixir / Serum Flacon */}
              <g transform="translate(132, 68)">
                {/* Cap */}
                <rect
                  x="44"
                  y="0"
                  width="48"
                  height="32"
                  rx="8"
                  fill="#fbbf24"
                  stroke="#fef3c7"
                  strokeWidth="1.5"
                />
                <rect x="52" y="32" width="32" height="14" rx="3" fill="#92400e" />
                {/* Glass Body */}
                <rect
                  x="16"
                  y="46"
                  width="104"
                  height="146"
                  rx="28"
                  fill="url(#vesselCore)"
                  stroke="#fcd34d"
                  strokeOpacity="0.7"
                  strokeWidth="2.5"
                />
                {/* Inner Specular Highlight */}
                <rect
                  x="28"
                  y="60"
                  width="16"
                  height="112"
                  rx="8"
                  fill="#ffffff"
                  fillOpacity="0.24"
                />
                {/* Royal Emblem on Bottle */}
                <circle
                  cx="68"
                  cy="118"
                  r="26"
                  fill="#140d08"
                  fillOpacity="0.78"
                  stroke="#fbbf24"
                  strokeWidth="1.8"
                />
                <text
                  x="68"
                  y="115"
                  textAnchor="middle"
                  fill="#fde68a"
                  fontSize="10"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  ROYAL
                </text>
                <text
                  x="68"
                  y="128"
                  textAnchor="middle"
                  fill="#f59e0b"
                  fontSize="8"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  SALON
                </text>
              </g>

              {/* Floating Golden Sparkles */}
              <circle cx="84" cy="126" r="4" fill="#fde68a" opacity="0.85" />
              <circle cx="322" cy="142" r="5" fill="#fbbf24" opacity="0.75" />
              <circle cx="298" cy="272" r="3.5" fill="#fed7aa" opacity="0.8" />
              <circle cx="105" cy="268" r="3" fill="#fde047" opacity="0.7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Thumbnail Strip (Just like the bottom cards in the video) */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-8 pb-6">
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group text-right rounded-2xl p-3 sm:p-4 border backdrop-blur-md transition-all ${
                  active
                    ? "bg-amber-500/20 border-amber-400 shadow-[0_0_24px_rgba(245,158,11,0.25)]"
                    : "bg-black/45 border-white/10 hover:border-amber-400/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] sm:text-xs font-black text-amber-200">
                    0{idx + 1} • {slide.titleLine1}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      active ? "bg-amber-400" : "bg-stone-600"
                    }`}
                  />
                </div>
                <div className="mt-1 text-[11px] sm:text-xs text-stone-300 truncate">
                  {slide.badgeText}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
