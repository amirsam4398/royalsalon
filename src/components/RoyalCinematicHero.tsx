"use client";

import React, { useEffect, useState } from "react";

interface BeautySlide {
  id: "keratin" | "color-lights" | "nails" | "makeup";
  orderNum: string;
  faName: string;
  enCategory: string;
  headlineTop: string;
  headlineMain: string;
  subtext: string;
  ctaText: string;
  badge: string;
  themeBg: string;
  accent: string;
  glowRgba: string;
  packages: { title: string; subtitle: string; tag: string }[];
}

const SLIDES: BeautySlide[] = [
  {
    id: "keratin",
    orderNum: "01",
    faName: "کراتین و احیای مو",
    enCategory: "KERATIN & SILK",
    headlineTop: "01 • KERATIN THERAPY",
    headlineMain: "THE SILK GLOW.",
    subtext:
      "احیای عمقی فیبر مو، نرمی آینه‌ای و رفع وز با ارائه تخصصی کراتین و پروتئین؛ همراه با بهینه‌سازی سئو و GEO برای دیده‌شدن در جستجوی گوگل و هوش مصنوعی.",
    ctaText: "شروع پایش و ثبت سالن کراتین",
    badge: "مرحله ۱ • احیا و صافی مو",
    themeBg:
      "radial-gradient(circle at 65% 28%, rgba(245, 158, 11, 0.24) 0%, rgba(28, 18, 12, 0.96) 52%, #090706 100%)",
    accent: "#fbbf24",
    glowRgba: "251, 191, 36",
    packages: [
      { title: "پکیج کراتین آینه‌ای", subtitle: "نمونه‌کار قبل/بعد واقعی", tag: "محبوب محلی" },
      { title: "پکیج GEO کراتین", subtitle: "جستجوی محله و هوش مصنوعی", tag: "سئو محلی" },
      { title: "پکیج مشتری‌یار مو", subtitle: "جذب متقاضی آماده‌رزرو", tag: "مشتری‌یار" },
    ],
  },
  {
    id: "color-lights",
    orderNum: "02",
    faName: "رنگ و لایت",
    enCategory: "COLOR & BALAYAGE",
    headlineTop: "02 • COLOR & LIGHTS",
    headlineMain: "RICH TONES.",
    subtext:
      "نمایش چشم‌نواز ترکیب رنگ، بالیاژ، لایت و حفظ سلامت مو؛ جذب مراجعه‌کنندگانی که به دنبال نمونه‌کار حرفه‌ای و مشاوره دقیق هستند.",
    ctaText: "بهینه‌سازی صفحه رنگ و لایت",
    badge: "مرحله ۲ • رنگ و لایت تخصصی",
    themeBg:
      "radial-gradient(circle at 65% 28%, rgba(234, 88, 12, 0.26) 0%, rgba(30, 16, 11, 0.96) 52%, #090706 100%)",
    accent: "#fb923c",
    glowRgba: "251, 146, 60",
    packages: [
      { title: "پکیج لایت و بالیاژ", subtitle: "نمایش شفاف تنالیته و نور", tag: "نمونه‌کار" },
      { title: "پکیج قلاب و هوک ریلز", subtitle: "افزایش نگهداری ۳ ثانیه اول", tag: "محتوا" },
      { title: "پکیج کلیک هوشمند CPC", subtitle: "ورودی کلیک هدفمند", tag: "CPC" },
    ],
    },
  {
    id: "nails",
    orderNum: "03",
    faName: "ناخن",
    enCategory: "NAIL ARTISTRY",
    headlineTop: "03 • NAIL CRAFT",
    headlineMain: "SHARP DETAIL.",
    subtext:
      "تمرکز بر ظرافت مانیکور، استحکام کاشت و رزرو سریع؛ ایده‌آل برای تکرار مراجعه دوره‌ای مشتریان در محدوده سالن با سئو مکانی و مشتری‌یار.",
    ctaText: "فعال‌سازی جذب مشتری ناخن",
    badge: "مرحله ۳ • کاشت و طراحی ناخن",
    themeBg:
      "radial-gradient(circle at 65% 28%, rgba(250, 204, 21, 0.22) 0%, rgba(24, 20, 15, 0.96) 52%, #090706 100%)",
    accent: "#facc15",
    glowRgba: "250, 204, 21",
    packages: [
      { title: "پکیج کاشت و ژلیش محلی", subtitle: "رزرو سریع نوبت‌های دوره‌ای", tag: "تکرار بالا" },
      { title: "پکیج مشتری‌یار محله", subtitle: "جذب مخاطب اطراف سالن", tag: "نزدیک من" },
      { title: "پکیج اشتراک ۳ یا ۱۲ ماهه", subtitle: "رشد پایدار و اقتصادی", tag: "اشتراک" },
    ],
  },
  {
    id: "makeup",
    orderNum: "04",
    faName: "میکاپ",
    enCategory: "ROYAL MAKEUP",
    headlineTop: "04 • BRIDAL & GLAM",
    headlineMain: "THE ROYAL FINISH.",
    subtext:
      "جلوه لوکس میکاپ و گریم با ماندگاری بالا و اعتمادسازی ویژه برای مراسم و مشتریان VIP؛ همراه با اولویت نمایش در پلن‌های حرفه‌ای و CIP.",
    ctaText: "مشاهده پلن‌های VIP / CIP میکاپ",
    badge: "مرحله ۴ • میکاپ و گریم VIP",
    themeBg:
      "radial-gradient(circle at 65% 28%, rgba(217, 119, 6, 0.28) 0%, rgba(26, 15, 12, 0.96) 52%, #090706 100%)",
    accent: "#f59e0b",
    glowRgba: "245, 158, 11",
    packages: [
      { title: "پکیج ویترین عروس و VIP", subtitle: "اعتمادسازی بصری ممتاز", tag: "VIP" },
      { title: "پکیج پایش ۲۴/۷ CIP", subtitle: "اولویت ویژه در منطقه", tag: "CIP" },
      { title: "پکیج سناریوی جذب رزرو", subtitle: "تبدیل بازدید به رزرو قطعی", tag: "تبدیل" },
    ],
  },
];

export default function RoyalCinematicHero() {
  const [index, setIndex] = useState<number>(0);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [autoPlay, setAutoPlay] = useState<boolean>(true);

  const active = SLIDES[index];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
    const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
    setTilt({ x: nx * 12, y: ny * -12 });
  }

  function scrollToWorkspace() {
    const target = document.getElementById("royal-suite-anchor");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      dir="rtl"
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      onMouseEnter={() => setAutoPlay(false)}
      style={{
        background: active.themeBg,
        color: "#f5f5f4",
        borderBottom: "1px solid rgba(251, 191, 36, 0.25)",
        padding: "20px 16px 28px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @keyframes floatHero {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .hero-float {
          animation: floatHero 4s ease-in-out infinite;
        }
      `}</style>

      <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            paddingBottom: "14px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <span style={{ fontWeight: 900, fontSize: "15px", color: "#fde68a" }}>
              ROYAL SALON • رویالموتورز
            </span>
            <span style={{ fontSize: "12px", color: "#d6d3d1" }}>
              پلتفرم جامع زیبایی، سئو/GEO و جذب مشتری ۲۴/۷
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              style={{
                padding: "7px 14px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.06)",
                color: "#f5f5f4",
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              {autoPlay ? "توقف حرکت خودکار" : "پخش خودکار"}
            </button>
            <button
              type="button"
              onClick={scrollToWorkspace}
              style={{
                padding: "7px 16px",
                borderRadius: "999px",
                border: "none",
                background: "#fbbf24",
                color: "#111827",
                fontWeight: 900,
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              ورود به پنل ۲۴/۷ و ثبت‌نام
            </button>
          </div>
        </div>

        {/* Main Editorial Stage */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "24px",
            alignItems: "center",
            marginTop: "24px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: "999px",
                  background: `rgba(${active.glowRgba}, 0.18)`,
                  border: `1px solid rgba(${active.glowRgba}, 0.45)`,
                  color: "#fde68a",
                  fontSize: "12px",
                  fontWeight: 800,
                }}
              >
                {active.badge}
              </span>
              <span dir="ltr" style={{ fontSize: "11px", color: "#d6d3d1" }}>
                {active.headlineTop}
              </span>
            </div>

            <div dir="ltr" style={{ textAlign: "left" }}>
              <div
                style={{
                  fontSize: "clamp(32px, 5.2vw, 54px)",
                  fontWeight: 900,
                  lineHeight: 1.05,
                  color: "#fef3c7",
                  textShadow: `0 8px 28px rgba(${active.glowRgba}, 0.35)`,
                }}
              >
                {active.headlineMain}
              </div>
            </div>

            <h1 style={{ margin: 0, fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 900, color: "#fde68a" }}>
              {active.faName} — جذب مشتری واقعی و صدرنشینی در گوگل و هوش مصنوعی
            </h1>

            <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.8, color: "#e7e5e4" }}>
              {active.subtext}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginTop: "4px" }}>
              <button
                type="button"
                onClick={scrollToWorkspace}
                style={{
                  padding: "11px 20px",
                  borderRadius: "12px",
                  border: `1px solid ${active.accent}`,
                  background: `rgba(${active.glowRgba}, 0.22)`,
                  color: "#fef3c7",
                  fontWeight: 900,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                {active.ctaText} ←
              </button>

              <button
                type="button"
                aria-label="قبلی"
                onClick={() => {
                  setAutoPlay(false);
                  setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
                }}
                style={{
                  padding: "10px 14px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.18)",
                  background: "rgba(255,255,255,0.06)",
                  color: "#fde68a",
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                ‹ قبلی
              </button>

              <button
                type="button"
                aria-label="بعدی"
                onClick={() => {
                  setAutoPlay(false);
                  setIndex((prev) => (prev + 1) % SLIDES.length);
                }}
                style={{
                  padding: "10px 14px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.18)",
                  background: "rgba(255,255,255,0.06)",
                  color: "#fde68a",
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                بعدی ›
              </button>
            </div>
          </div>

          {/* Centerpiece Luxury Bottle / Spotlight */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div
              className="hero-float"
              style={{
                transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                transition: "transform 0.2s ease-out",
                width: "285px",
                maxWidth: "100%",
                borderRadius: "24px",
                padding: "20px",
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.12) 0%, rgba(28,19,12,0.88) 55%, rgba(10,8,6,0.96) 100%)",
                border: `1px solid rgba(${active.glowRgba}, 0.45)`,
                boxShadow: `0 20px 50px rgba(${active.glowRgba}, 0.22)`,
                textAlign: "center",
              }}
            >
              <svg viewBox="0 0 240 200" style={{ width: "100%", height: "170px", display: "block", margin: "0 auto" }}>
                <defs>
                  <linearGradient id="stageArc" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
                    <stop offset="60%" stopColor={active.accent} stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#9a3412" stopOpacity="0.15" />
                  </linearGradient>
                  <linearGradient id="stageGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.45" />
                    <stop offset="55%" stopColor="#d97706" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#271509" stopOpacity="0.92" />
                  </linearGradient>
                </defs>
                <ellipse cx="120" cy="124" rx="92" ry="28" fill="none" stroke="url(#stageArc)" strokeWidth="4" />
                <rect x="104" y="16" width="32" height="18" rx="5" fill="#fbbf24" />
                <rect x="109" y="34" width="22" height="9" rx="2" fill="#92400e" />
                <rect
                  x="80"
                  y="43"
                  width="80"
                  height="112"
                  rx="18"
                  fill="url(#stageGlass)"
                  stroke="#fcd34d"
                  strokeWidth="1.8"
                />
                <circle cx="120" cy="100" r="22" fill="rgba(12,10,9,0.75)" stroke="#fbbf24" strokeWidth="1.4" />
                <text x="120" y="97" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="bold">
                  {active.orderNum}
                </text>
                <text x="120" y="110" textAnchor="middle" fill="#fbbf24" fontSize="7.5" fontWeight="bold">
                  ROYAL
                </text>
              </svg>
              <div style={{ fontWeight: 900, fontSize: "15px", color: "#fde68a" }}>{active.faName}</div>
              <div style={{ fontSize: "11px", color: "#d6d3d1", marginTop: "4px" }}>{active.enCategory}</div>
            </div>
          </div>
        </div>

        {/* Packages Strip */}
        <div
          style={{
            marginTop: "20px",
            padding: "14px",
            borderRadius: "18px",
            background: "rgba(0,0,0,0.45)",
            border: "1px solid rgba(251, 191, 36, 0.22)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "10px",
            }}
          >
            {active.packages.map((p, i) => (
              <div
                key={i}
                onClick={scrollToWorkspace}
                style={{
                  cursor: "pointer",
                  padding: "12px",
                  borderRadius: "14px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontWeight: 800, fontSize: "13px", color: "#fff" }}>{p.title}</span>
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 800,
                      padding: "2px 8px",
                      borderRadius: "999px",
                      background: `rgba(${active.glowRgba}, 0.2)`,
                      color: "#fde68a",
                    }}
                  >
                    {p.tag}
                  </span>
                </div>
                <div style={{ fontSize: "11px", color: "#d6d3d1", marginTop: "4px" }}>{p.subtitle}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 4 Preview Selector Cards (like video bottom thumbnails) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "10px",
            marginTop: "14px",
          }}
        >
          {SLIDES.map((s, idx) => {
            const selected = idx === index;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setIndex(idx);
                }}
                style={{
                  textAlign: "right",
                  padding: "10px 12px",
                  borderRadius: "14px",
                  cursor: "pointer",
                  border: selected ? `1.5px solid ${active.accent}` : "1px solid rgba(255,255,255,0.12)",
                  background: selected ? `rgba(${active.glowRgba}, 0.22)` : "rgba(0,0,0,0.5)",
                  color: "#fff",
                }}
              >
                <div style={{ fontSize: "12px", fontWeight: 900, color: selected ? "#fde68a" : "#e7e5e4" }}>
                  {s.orderNum} • {s.faName}
                </div>
                <div style={{ fontSize: "10px", color: "#a8a29e", marginTop: "2px" }}>{s.enCategory}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
