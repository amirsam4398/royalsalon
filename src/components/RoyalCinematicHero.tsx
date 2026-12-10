"use client";

import React, { useEffect, useRef, useState } from "react";

interface ServicePackageCard {
  name: string;
  tag: string;
  highlight: string;
}

interface SalonStageLevel {
  level: 1 | 2 | 3 | 4;
  id: "keratin" | "makeup" | "color-lights" | "nails";
  faTitle: string;
  enSub: string;
  headlineTop: string;
  headlineMain: string;
  description: string;
  ctaLabel: string;
  behaviorDesc: string;
  accentHex: string;
  glowRgb: string;
  packages: ServicePackageCard[];
  stats: { label: string; value: string }[];
}

const ORDERED_LEVELS: SalonStageLevel[] = [
  {
    level: 1,
    id: "keratin",
    faTitle: "کراتین مو",
    enSub: "KERATIN & SILK",
    headlineTop: "STAGE 01 • KERATIN THERAPY",
    headlineMain: "SILK & RESTORE.",
    description:
      "احیای عمقی فیبر مو، رفع وز و ایجاد درخشش آینه‌ای؛ بهینه‌سازی کلمات کلیدی کراتین و پروتئین در گوگل و هوش مصنوعی برای جذب مشتریان واقعی در محله شما.",
    ctaLabel: "ورود به پایش و ثبت سالن کراتین",
    behaviorDesc: "موج طلایی روان و هاله درخشش نرمی مو با حرکت شناور",
    accentHex: "#f59e0b",
    glowRgb: "245, 158, 11",
    packages: [
      { name: "پکیج احیای آینه‌ای", tag: "محبوب محلی", highlight: "تمرکز بر قبل/بعد واقعی" },
      { name: "پکیج سئو کراتین GEO", tag: "جستجوی محلی", highlight: "صدرنشینی در محله هدف" },
      { name: "پکیج VIP سالن مو", tag: "مشتری‌یار", highlight: "جذب متقاضی آماده‌رزرو" },
    ],
    stats: [
      { label: "احیا و نرمی", value: "۹۴٪" },
      { label: "تقاضای محلی", value: "بسیار بالا" },
      { label: "قلاب اصلی", value: "مقایسه قبل/بعد" },
    ],
  },
  {
    level: 2,
    id: "makeup",
    faTitle: "میکاپ",
    enSub: "ROYAL MAKEUP",
    headlineTop: "STAGE 02 • BRIDAL & GLAM",
    headlineMain: "LUXURY FINISH.",
    description:
      "نمایش حرفه‌ای میکاپ و گریم با ماندگاری بالا و اعتمادسازی ویژه برای مراسم و مشتریان VIP؛ همراه با بسته‌بندی معرفی تخصصی و مسیر رزرو مستقیم.",
    ctaLabel: "فعال‌سازی مسیر جذب مشتری میکاپ",
    behaviorDesc: "نورپردازی سینمایی گرم و ذرات درخشان متناسب با جلوه میکاپ",
    accentHex: "#fbbf24",
    glowRgb: "251, 191, 36",
    packages: [
      { name: "پکیج ویترین عروس و VIP", tag: "ارزش بالا", highlight: "اعتمادسازی بصری حرفه‌ای" },
      { name: "پکیج قلاب و هوک ریلز", tag: "وایرال‌محور", highlight: "نگهداری ۳ ثانیه اول" },
      { name: "پکیج CIP اختصاصی", tag: "پایش ۲۴/۷", highlight: "اولویت ویژه منطقه" },
    ],
    stats: [
      { label: "ارزش رزرو", value: "VIP / CIP" },
      { label: "اعتماد بصری", value: "۹۵٪" },
      { label: "مسیر تبدیل", value: "رزرو مستقیم" },
    ],
  },
  {
    level: 3,
    id: "color-lights",
    faTitle: "رنگ و لایت",
    enSub: "COLOR & BALAYAGE",
    headlineTop: "STAGE 03 • COLOR & LIGHTS",
    headlineMain: "RICH TONES.",
    description:
      "نمایش چشم‌نواز ترکیب رنگ، لایت، بالیاژ و سلامت مو پس از دکلره؛ طراحی بسته‌بندی نمونه‌کار و کلمات کلیدی رنگ و لایت برای جذب مخاطب جستجوگر.",
    ctaLabel: "بهینه‌سازی سئو رنگ و لایت",
    behaviorDesc: "تغییر طیف نور و حرکت عمقی شیشه سرم رنگ برای نمایش هارمونی",
    accentHex: "#fb923c",
    glowRgb: "251, 146, 60",
    packages: [
      { name: "پکیج لایت و بالیاژ مدرن", tag: "نمونه‌کار محور", highlight: "نمایش شفاف تنالیته" },
      { name: "پکیج سئو و GEO رنگ مو", tag: "رتبه‌سازی", highlight: "هم‌راستایی با جستجو" },
      { name: "پکیج کلیک هوشمند CPC", tag: "هدفمند", highlight: "ورودی کلیک واقعی" },
    ],
    stats: [
      { label: "جذابیت بصری", value: "۹۶٪" },
      { label: "نرخ ذخیره پست", value: "+۳۲٪" },
      { label: "نوع جذب", value: "مشاوره تخصصی" },
    ],
  },
  {
    level: 4,
    id: "nails",
    faTitle: "ناخن",
    enSub: "NAIL ARTISTRY",
    headlineTop: "STAGE 04 • NAIL CRAFT",
    headlineMain: "SHARP DETAIL.",
    description:
      "تمرکز بر ظرافت مانیکور، استحکام کاشت و طراحی‌های منظم؛ بسته‌بندی ویژه رزرو سریع و تکرار مراجعه دوره‌ای مشتریان در محدوده سالن.",
    ctaLabel: "شروع جذب سریع مشتری ناخن",
    behaviorDesc: "حرکت دقیق و منظم حلقه‌های طلایی با تمرکز بر ظرافت جزئیات",
    accentHex: "#facc15",
    glowRgb: "250, 204, 21",
    packages: [
      { name: "پکیج کاشت و ژلیش محلی", tag: "تکرار بالا", highlight: "رزرو نوبت‌های دوره‌ای" },
      { name: "پکیج مشتری‌یار محله", tag: "نزدیک من", highlight: "جذب ساکنین اطراف" },
      { name: "پکیج اشتراک ۳ یا ۱۲ ماهه", tag: "به‌صرفه", highlight: "رشد پایدار سالانه" },
    ],
    stats: [
      { label: "تکرار مراجعه", value: "بسیار بالا" },
      { label: "سرعت رزرو", value: "فوری" },
      { label: "مزیت محلی", value: "نزدیک من" },
    ],
  },
];

export default function RoyalCinematicHero() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [autoCycle, setAutoCycle] = useState<boolean>(true);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const wheelLock = useRef<number>(0);

  const current = ORDERED_LEVELS[activeIdx];

  useEffect(() => {
    if (!autoCycle) return;
    const t = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ORDERED_LEVELS.length);
    }, 6500);
    return () => clearInterval(t);
  }, [autoCycle]);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setTilt({ x: nx * 14, y: ny * -14 });
  }

  function onWheel(e: React.WheelEvent<HTMLDivElement>) {
    const now = Date.now();
    if (now - wheelLock.current < 500 || Math.abs(e.deltaY) < 25) return;
    wheelLock.current = now;
    setAutoCycle(false);
    setActiveIdx((prev) =>
      e.deltaY > 0
        ? (prev + 1) % ORDERED_LEVELS.length
        : (prev - 1 + ORDERED_LEVELS.length) % ORDERED_LEVELS.length
    );
  }

  function jumpToDashboard() {
    const el = document.getElementById("royal-suite-anchor");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div
      dir="rtl"
      onPointerMove={onPointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      onWheel={onWheel}
      onMouseEnter={() => setAutoCycle(false)}
      style={{
        background:
          "radial-gradient(circle at 50% 20%, rgba(217, 119, 6, 0.24) 0%, rgba(20, 14, 10, 0.96) 52%, #080605 100%)",
        color: "#f5f5f4",
        borderBottom: "1px solid rgba(251, 191, 36, 0.25)",
        position: "relative",
        overflow: "hidden",
        padding: "20px 16px 28px",
        fontFamily: "inherit",
      }}
    >
      <style>{`
        @keyframes royalFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        @keyframes royalPulseRing {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 0.95; transform: scale(1.03); }
        }
        .royal-float-box {
          animation: royalFloat 4.2s ease-in-out infinite;
        }
        .royal-pulse-ring {
          animation: royalPulseRing 3.6s ease-in-out infinite;
        }
      `}</style>

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 2 }}>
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
            <span style={{ fontWeight: 900, fontSize: "15px", color: "#fcd34d" }}>
              ROYAL SALON • رویالموتورز
            </span>
            <span style={{ fontSize: "12px", color: "#d6d3d1" }}>
              ترتیب ۴ سطح: کراتین مو ← میکاپ ← رنگ و لایت ← ناخن
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => setAutoCycle((v) => !v)}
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
              {autoCycle ? "توقف حرکت خودکار" : "پخش خودکار ۴ سطح"}
            </button>
            <button
              type="button"
              onClick={jumpToDashboard}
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

        {/* Step Bar (1. Keratin -> 2. Makeup -> 3. Color & Lights -> 4. Nails) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
            gap: "8px",
            marginTop: "14px",
          }}
        >
          {ORDERED_LEVELS.map((lvl, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => {
                  setAutoCycle(false);
                  setActiveIdx(idx);
                }}
                style={{
                  textAlign: "right",
                  padding: "10px 12px",
                  borderRadius: "14px",
                  cursor: "pointer",
                  border: isSelected
                    ? `1.5px solid ${current.accentHex}`
                    : "1px solid rgba(255,255,255,0.1)",
                  background: isSelected
                    ? `rgba(${current.glowRgb}, 0.22)`
                    : "rgba(255,255,255,0.03)",
                  color: "#ffffff",
                  transition: "all 0.25s ease",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontWeight: 900,
                      fontSize: "13px",
                      color: isSelected ? "#fde68a" : "#e7e5e4",
                    }}
                  >
                    {lvl.level}. {lvl.faTitle}
                  </span>
                  <span style={{ fontSize: "11px", color: "#a8a29e" }}>سطح ۰{lvl.level}</span>
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    height: "4px",
                    borderRadius: "999px",
                    background: "rgba(255,255,255,0.12)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: idx <= activeIdx ? "100%" : "0%",
                      background: lvl.accentHex,
                      transition: "width 0.35s ease",
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Stage Content */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "24px",
            alignItems: "center",
            marginTop: "24px",
          }}
        >
          {/* Text & Stats */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: "999px",
                  background: `rgba(${current.glowRgb}, 0.18)`,
                  border: `1px solid rgba(${current.glowRgb}, 0.45)`,
                  color: "#fde68a",
                  fontSize: "12px",
                  fontWeight: 800,
                }}
              >
                سطح {current.level} از ۴ • {current.faTitle}
              </span>
              <span dir="ltr" style={{ fontSize: "11px", color: "#d6d3d1", letterSpacing: "0.06em" }}>
                {current.headlineTop}
              </span>
            </div>

            <div dir="ltr" style={{ textAlign: "left" }}>
              <div
                style={{
                  fontSize: "clamp(30px, 5vw, 52px)",
                  fontWeight: 900,
                  lineHeight: 1.05,
                  color: "#fef3c7",
                  textShadow: `0 8px 28px rgba(${current.glowRgb}, 0.35)`,
                }}
              >
                {current.headlineMain}
              </div>
            </div>

            <h1 style={{ margin: 0, fontSize: "clamp(19px, 3vw, 28px)", fontWeight: 900, color: "#fde68a" }}>
              تخصص در {current.faTitle} برای دیده‌شدن در گوگل، هوش مصنوعی و جذب مشتری واقعی
            </h1>

            <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.8, color: "#e7e5e4" }}>
              {current.description}
            </p>

            {/* 3 Metrics Row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "10px",
                marginTop: "4px",
              }}
            >
              {current.stats.map((st, i) => (
                <div
                  key={i}
                  style={{
                    padding: "10px 12px",
                    borderRadius: "14px",
                    background: "rgba(0,0,0,0.45)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  <div style={{ fontSize: "11px", color: "#a8a29e" }}>{st.label}</div>
                  <div style={{ fontSize: "15px", fontWeight: 900, color: "#fcd34d", marginTop: "3px" }}>
                    {st.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Action & Arrows */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginTop: "6px" }}>
              <button
                type="button"
                onClick={jumpToDashboard}
                style={{
                  padding: "11px 20px",
                  borderRadius: "12px",
                  border: `1px solid ${current.accentHex}`,
                  background: `rgba(${current.glowRgb}, 0.22)`,
                  color: "#fef3c7",
                  fontWeight: 900,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                {current.ctaLabel} ←
              </button>

              <button
                type="button"
                onClick={() => {
                  setAutoCycle(false);
                  setActiveIdx((prev) => (prev - 1 + ORDERED_LEVELS.length) % ORDERED_LEVELS.length);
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
                مرحله قبل
              </button>

              <button
                type="button"
                onClick={() => {
                  setAutoCycle(false);
                  setActiveIdx((prev) => (prev + 1) % ORDERED_LEVELS.length);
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
                مرحله بعد
              </button>
            </div>
          </div>

          {/* Interactive Luxury Bottle / Stage Visual (inspired by the video) */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "8px 0" }}>
            <div
              className="royal-float-box"
              style={{
                transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                transition: "transform 0.2s ease-out",
                width: "290px",
                maxWidth: "100%",
                borderRadius: "24px",
                padding: "22px",
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.12) 0%, rgba(28,19,12,0.88) 55%, rgba(10,8,6,0.96) 100%)",
                border: `1px solid rgba(${current.glowRgb}, 0.45)`,
                boxShadow: `0 20px 55px rgba(${current.glowRgb}, 0.22)`,
                textAlign: "center",
              }}
            >
              <svg viewBox="0 0 240 220" style={{ width: "100%", height: "190px", display: "block", margin: "0 auto" }}>
                <defs>
                  <linearGradient id="goldWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
                    <stop offset="55%" stopColor={current.accentHex} stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#9a3412" stopOpacity="0.15" />
                  </linearGradient>
                  <linearGradient id="flaconBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#d97706" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#271509" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                {/* Swirling golden arc */}
                <ellipse
                  className="royal-pulse-ring"
                  cx="120"
                  cy="132"
                  rx="96"
                  ry="32"
                  fill="none"
                  stroke="url(#goldWaveGrad)"
                  strokeWidth="4.5"
                />

                {/* Luxury bottle silhouette */}
                <rect x="103" y="18" width="34" height="20" rx="5" fill="#fbbf24" />
                <rect x="108" y="38" width="24" height="10" rx="2" fill="#92400e" />
                <rect
                  x="78"
                  y="48"
                  width="84"
                  height="118"
                  rx="20"
                  fill="url(#flaconBodyGrad)"
                  stroke="#fcd34d"
                  strokeWidth="1.8"
                />
                <circle cx="120" cy="108" r="24" fill="rgba(12,10,9,0.75)" stroke="#fbbf24" strokeWidth="1.4" />
                <text x="120" y="105" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="bold">
                  0{current.level}
                </text>
                <text x="120" y="118" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="bold">
                  {current.enSub.split(" ")[0]}
                </text>
              </svg>

              <div style={{ fontWeight: 900, fontSize: "16px", color: "#fde68a", marginTop: "6px" }}>
                {current.faTitle}
              </div>
              <div style={{ fontSize: "12px", color: "#d6d3d1", marginTop: "6px", lineHeight: 1.6 }}>
                {current.behaviorDesc}
              </div>
            </div>
          </div>
        </div>

        {/* Attractive Packages Box for the Active Level */}
        <div
          style={{
            marginTop: "22px",
            padding: "16px",
            borderRadius: "20px",
            background: "rgba(0, 0, 0, 0.42)",
            border: "1px solid rgba(251, 191, 36, 0.25)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
              marginBottom: "12px",
            }}
          >
            <span style={{ fontWeight: 900, fontSize: "14px", color: "#fde68a" }}>
              بسته‌بندی‌های پیشنهادی سطح {current.level} ({current.faTitle})
            </span>
            <span style={{ fontSize: "11px", color: "#a8a29e" }}>
              قابل ترکیب با اشتراک ۱، ۳ و ۱۲ ماهه، VIP / CIP و مشتری‌یار
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "12px",
            }}
          >
            {current.packages.map((pkg, idx) => (
              <div
                key={idx}
                onClick={jumpToDashboard}
                style={{
                  cursor: "pointer",
                  padding: "14px",
                  borderRadius: "16px",
                  background: "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(0,0,0,0.65))",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontWeight: 800, fontSize: "13px", color: "#ffffff" }}>{pkg.name}</span>
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 800,
                      padding: "2px 8px",
                      borderRadius: "999px",
                      background: `rgba(${current.glowRgb}, 0.2)`,
                      color: "#fde68a",
                    }}
                  >
                    {pkg.tag}
                  </span>
                </div>
                <div style={{ fontSize: "12px", color: "#d6d3d1" }}>{pkg.highlight}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
