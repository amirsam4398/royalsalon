"use client";

import React, { useState } from "react";

const ADMIN_PHONE = "989366681963";

interface EcosystemNode {
  id: string;
  stage: string;
  title: string;
  role: string;
  revenueLoop: string;
  targetActionLabel: string;
  targetAnchorId: string;
}

const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "node-1",
    stage: "لایه ۱ • جذب ورودی",
    title: "موتور جستجو و آنالیز RAG بالای سایت",
    role: "ورود کاربر با ۳ بار آنالیز رایگان سئو، GEO و رقبا (حتی در حالت ناشناس)",
    revenueLoop: "تبدیل کاربران کنجکاو و صاحبان پیج به سرنخ گرم پس از پایان ۳ بار رایگان",
    targetActionLabel: "رفتن به موتور آنالیز",
    targetAnchorId: "top-rag-search",
  },
  {
    id: "node-2",
    stage: "لایه ۲ • هوش بازار و GEO",
    title: "تحلیل نیاز مشتری، کامنت اینستاگرام و گوگل ترند",
    role: "استخراج تقاضای واقعی کاربران و همگام‌سازی محتوا و Schema برای جستجو و AI",
    revenueLoop: "افزایش دیده‌شدن مراکز عضو در برابر رقبایی مثل بهترین‌ها و سیما وب",
    targetActionLabel: "مشاهده ترند و نیازسنجی",
    targetAnchorId: "trend-demand-top",
  },
  {
    id: "node-3",
    stage: "لایه ۳ • ثبت و ویترین تجاری",
    title: "دایرکتوری ۲۲۰ سالن + کلینیک و گالری ۳ عکس",
    role: "نمایش نام واقعی، آدرس، لوکیشن، پیج اینستاگرام، تلفن مستقیم و تا ۳ عکس نمونه کار",
    revenueLoop: "فروش پلن‌های VIP و CIP و دریافت اطلاعات کامل مرکز هنگام ثبت آگهی",
    targetActionLabel: "رفتن به فرم ثبت آگهی",
    targetAnchorId: "register-center-form",
  },
  {
    id: "node-4",
    stage: "لایه ۴ • تبدیل به مشتری و پول‌سازی",
    title: "رزرو مستقیم با تلفن مرکز + پیام فوری واتساپ / بله",
    role: "اتصال مستقیم رزرو به شماره هر سالن/کلینیک و ارسال سریع اطلاع‌رسانی به مدیر",
    revenueLoop: "تکمیل چرخه جذب مشتری، ثبت نوبت و پیگیری فروش پلن‌ها",
    targetActionLabel: "رفتن به بخش رزرو",
    targetAnchorId: "direct-booking-form",
  },
];

export default function RoyalEcosystemArchitecture() {
  const [activeNodeId, setActiveNodeId] = useState<string>(ECOSYSTEM_NODES[0].id);

  const selectedNode =
    ECOSYSTEM_NODES.find((n) => n.id === activeNodeId) || ECOSYSTEM_NODES[0];

  const scrollToSection = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const partnerMsg = encodeURIComponent(
    "سلام، درباره همکاری، ثبت مرکز یا ارتقا در اکوسیستم رویال فام و رویال سالن راهنمایی می‌خواهم."
  );

  return (
    <section
      style={{
        background: "linear-gradient(145deg, #090d16 0%, #111827 60%, #1f1328 100%)",
        color: "#f8fafc",
        borderRadius: "22px",
        padding: "16px",
        border: "1px solid #374151",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div>
          <div style={{ fontWeight: 900, fontSize: "15px", color: "#f472b6" }}>
            معماری یکپارچه اکوسیستم هوشمند رویال فام و رویال سالن
          </div>
          <div style={{ fontSize: "11.5px", color: "#cbd5e1", marginTop: "2px" }}>
            اتصال زنجیره‌ای آنالیز RAG → نیازسنجی و GEO → ثبت مرکز با گالری ۳ عکس → رزرو مستقیم و واتساپ/بله
          </div>
        </div>

        <div style={{ display: "flex", gap: "6px" }}>
          <a
            href={`https://wa.me/${ADMIN_PHONE}?text=${partnerMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#16a34a",
              color: "#ffffff",
              padding: "6px 11px",
              borderRadius: "9px",
              textDecoration: "none",
              fontSize: "11px",
              fontWeight: "bold",
            }}
          >
            واتساپ مدیر
          </a>
          <a
            href={`https://ble.ir/09366681963?text=${partnerMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#0284c7",
              color: "#ffffff",
              padding: "6px 11px",
              borderRadius: "9px",
              textDecoration: "none",
              fontSize: "11px",
              fontWeight: "bold",
            }}
          >
            بله مدیر
          </a>
        </div>
      </div>

      {/* ۴ گره متصل اکوسیستم */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "10px",
        }}
      >
        {ECOSYSTEM_NODES.map((node) => {
          const isActive = node.id === selectedNode.id;
          return (
            <div
              key={node.id}
              onClick={() => setActiveNodeId(node.id)}
              style={{
                background: isActive ? "#1e293b" : "#111827",
                border: isActive ? "2px solid #f472b6" : "1px solid #374151",
                borderRadius: "15px",
                padding: "11px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "8px",
              }}
            >
              <div>
                <div style={{ fontSize: "10.5px", color: "#38bdf8", fontWeight: "bold" }}>
                  {node.stage}
                </div>
                <div style={{ fontWeight: 800, fontSize: "12.5px", color: "#f9fafb", marginTop: "3px" }}>
                  {node.title}
                </div>
                <div style={{ fontSize: "11px", color: "#cbd5e1", marginTop: "4px", lineHeight: 1.55 }}>
                  {node.role}
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollToSection(node.targetAnchorId);
                }}
                style={{
                  background: isActive ? "#db2777" : "#334155",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "6px 9px",
                  fontSize: "11px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {node.targetActionLabel}
              </button>
            </div>
          );
        })}
      </div>

      {/* توضیح چرخه درآمدی و اتصال گره انتخاب‌شده */}
      <div
        style={{
          background: "#0f172a",
          border: "1px solid #334155",
          borderRadius: "14px",
          padding: "11px 13px",
          fontSize: "11.5px",
          lineHeight: 1.7,
        }}
      >
        <strong style={{ color: "#34d399" }}>چرخه پول‌سازی در «{selectedNode.title}»: </strong>
        <span style={{ color: "#e2e8f0" }}>{selectedNode.revenueLoop}</span>
      </div>
    </section>
  );
}
