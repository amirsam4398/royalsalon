"use client";

import React, { useEffect, useState } from "react";
import {
  runRoyalMotorsInstagramAudit,
  type RoyalMotorsPageReport,
  type RoyalMotorsPlan,
} from "@/modules/seo-engine/royal-motors-page-engine";

const FREE_LIMIT = 3;
const ADMIN_PHONE = "989366681963";

export default function TopRagSearchBar() {
  const [pageInput, setPageInput] = useState("");
  const [plan, setPlan] = useState<RoyalMotorsPlan>("FREE");
  const [usedFreeCount, setUsedFreeCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [limitReached, setLimitReached] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [report, setReport] = useState<RoyalMotorsPageReport | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/api/rag-audit", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        if (typeof data?.used === "number") {
          setUsedFreeCount(data.used);
          if (data.quotaExceeded && plan === "FREE") {
            setLimitReached(true);
          }
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [plan]);

  const remainingFree = Math.max(0, FREE_LIMIT - usedFreeCount);

  const handleAnalyzePage = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const cleanTarget = pageInput.trim();
    if (!cleanTarget) {
      setErrorMsg("آیدی یا لینک پیج اینستاگرام را وارد کنید (مثال: @betisaaa_salon).");
      return;
    }

    if (plan === "FREE" && (limitReached || usedFreeCount >= FREE_LIMIT)) {
      setLimitReached(true);
      return;
    }

    setLoading(true);
    try {
      if (plan === "FREE") {
        const res = await fetch("/api/rag-audit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: cleanTarget }),
        });
        const data = await res.json();

        if (typeof data?.used === "number") {
          setUsedFreeCount(data.used);
        }

        if (res.status === 402 || data?.quotaExceeded) {
          setLimitReached(true);
          return;
        }

        if (!res.ok) {
          setErrorMsg(data?.error || "خطا در بررسی سهمیه رایگان سرور.");
          return;
        }
      }

      const nextReport = runRoyalMotorsInstagramAudit(cleanTarget, plan);
      setReport(nextReport);
    } catch {
      setErrorMsg("خطا در ارتباط با سرور؛ دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlan = (nextPlan: RoyalMotorsPlan) => {
    setPlan(nextPlan);
    if (nextPlan !== "FREE") {
      setLimitReached(false);
    } else if (usedFreeCount >= FREE_LIMIT) {
      setLimitReached(true);
    }
    if (pageInput.trim()) {
      setReport(runRoyalMotorsInstagramAudit(pageInput.trim(), nextPlan));
    }
  };

  const upgradeText = encodeURIComponent(
    `سلام، در «رویال موتورز» برای پیج ${pageInput || "@page"} پلن ${plan} را بررسی کردم و درخواست فعال‌سازی دارم.`
  );

  return (
    <section
      id="top-rag-search"
      style={{
        background: "linear-gradient(145deg, #090d16 0%, #111827 55%, #1d1429 100%)",
        color: "#f8fafc",
        borderRadius: "22px",
        padding: "16px",
        border: "1px solid #334155",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
      }}
    >
      {/* هدر رویال موتورز */}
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
          <div style={{ fontWeight: 900, fontSize: "16px", color: "#38bdf8" }}>
            رویال موتورز — موتور تحلیل پیج اینستاگرام، سئو و GEO شبیه گوگل
          </div>
          <div style={{ fontSize: "11.5px", color: "#cbd5e1", marginTop: "2px" }}>
            خروجی اختصاصی فقط برای پیج اینستاگرام + نمودار تحلیلی + ۲ سناریوی ترند با قلاب و هوک (پلن رایگان، VIP و CIP)
          </div>
        </div>

        <div
          style={{
            background: plan === "FREE" && remainingFree === 0 ? "#991b1b" : "#065f46",
            color: "#ffffff",
            padding: "5px 12px",
            borderRadius: "999px",
            fontSize: "11.5px",
            fontWeight: "bold",
          }}
        >
          {plan === "FREE"
            ? `سهمیه رایگان سرور: ${remainingFree} از ${FREE_LIMIT}`
            : `پلن فعال: ${plan}`}
        </div>
      </div>

      {/* ۳ پلن: رایگان / VIP / CIP */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "8px" }}>
        {(
          [
            {
              key: "FREE" as RoyalMotorsPlan,
              title: "پلن رایگان (۳ بار تست واقعی)",
              desc: "نتیجه شبیه گوگل برای پیج + نمودار SEO/GEO + ۲ سناریوی قلاب و هوک",
            },
            {
              key: "VIP" as RoyalMotorsPlan,
              title: "پلن رشد VIP",
              desc: "تقویت امتیاز پیج + نمودار رشد گسترده‌تر + ۲ سناریوی ترند اختصاصی پیج",
            },
            {
              key: "CIP" as RoyalMotorsPlan,
              title: "پلن اختصاصی CIP",
              desc: "بالاترین سطح تحلیل GEO و سئو پیج + نمودار کامل + ۲ سناریوی جامع قلاب و هوک",
            },
          ]
        ).map((item) => {
          const isSelected = plan === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleSelectPlan(item.key)}
              style={{
                textAlign: "right",
                background: isSelected ? "#1e293b" : "#0f172a",
                border: isSelected ? "2px solid #f472b6" : "1px solid #334155",
                borderRadius: "14px",
                padding: "10px",
                color: "#f8fafc",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: 900, fontSize: "12px", color: isSelected ? "#f472b6" : "#38bdf8" }}>
                {item.title}
              </div>
              <div style={{ fontSize: "10.5px", color: "#cbd5e1", marginTop: "3px", lineHeight: 1.5 }}>
                {item.desc}
              </div>
            </button>
          );
        })}
      </div>

      {/* فرم ورود پیج اینستاگرام */}
      <form onSubmit={handleAnalyzePage} style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        <input
          type="text"
          placeholder="آیدی یا لینک پیج اینستاگرام را وارد کنید (مثال: @betisaaa_salon)..."
          value={pageInput}
          onChange={(e) => setPageInput(e.target.value)}
          style={{
            flex: 1,
            minWidth: "220px",
            padding: "11px 14px",
            borderRadius: "12px",
            border: "1px solid #64748b",
            background: "#ffffff",
            color: "#0f172a",
            fontSize: "12.5px",
            fontWeight: 600,
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#db2777",
            color: "#ffffff",
            border: "none",
            borderRadius: "12px",
            padding: "11px 18px",
            fontWeight: 900,
            fontSize: "12.5px",
            cursor: "pointer",
          }}
        >
          {loading ? "در حال تحلیل پیج..." : "تحلیل پیج در رویال موتورز"}
        </button>
      </form>

      {errorMsg && (
        <div style={{ fontSize: "12px", color: "#fca5a5", fontWeight: "bold" }}>{errorMsg}</div>
      )}

      {/* خروجی اختصاصی پیج شبیه گوگل + نمودار + ۲ سناریوی قلاب و هوک */}
      {report && (
        <div
          style={{
            background: "#0f172a",
            border: "1px solid #334155",
            borderRadius: "16px",
            padding: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          {/* نتیجه شبیه گوگل فقط برای پیج */}
          <div
            style={{
              background: "#111827",
              border: "1px solid #38bdf8",
              borderRadius: "12px",
              padding: "12px",
            }}
          >
            <div style={{ fontSize: "11px", color: "#94a3b8" }}>
              {report.engineName} • نتیجه جستجو و GEO برای پیج {report.pageHandle} (پلن {report.plan})
            </div>
            <div style={{ fontSize: "10.5px", color: "#6ee7b7", marginTop: "2px" }}>
              {report.googleStyleUrl}
            </div>
            <div style={{ fontSize: "13px", fontWeight: 900, color: "#93c5fd", marginTop: "4px" }}>
              {report.googleStyleTitle}
            </div>
            <div style={{ fontSize: "11.5px", color: "#e2e8f0", marginTop: "4px", lineHeight: 1.6 }}>
              {report.googleStyleSnippet}
            </div>
          </div>

          {/* نمودار شاخص‌های پیج */}
          <div
            style={{
              background: "#111827",
              border: "1px solid #374151",
              borderRadius: "12px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div style={{ fontWeight: 900, fontSize: "12.5px", color: "#34d399" }}>
              نمودار تحلیلی سئو، GEO و رشد پیج {report.pageHandle}
            </div>
            {report.chartMetrics.map((m) => (
              <div key={m.label} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#e2e8f0" }}>
                  <span>{m.label}</span>
                  <strong style={{ color: m.color }}>{m.value}%</strong>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: "10px",
                    background: "#1e293b",
                    borderRadius: "999px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${m.value}%`,
                      height: "100%",
                      background: m.color,
                      borderRadius: "999px",
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* ۲ سناریوی ترند با قلاب و هوک */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "10px" }}>
            {report.scenarios.map((sc) => (
              <div
                key={sc.id}
                style={{
                  background: "#1e293b",
                  border: "1px solid #475569",
                  borderRadius: "12px",
                  padding: "11px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  fontSize: "11px",
                }}
              >
                <div style={{ fontWeight: 900, color: "#f472b6", fontSize: "12px" }}>{sc.trendTitle}</div>
                <div style={{ color: "#38bdf8", fontWeight: 700, lineHeight: 1.55 }}>{sc.hookLine}</div>
                <div style={{ color: "#fbbf24", lineHeight: 1.55 }}>{sc.followUpHook}</div>
                <div style={{ color: "#e2e8f0", lineHeight: 1.55 }}>ایده کپشن: {sc.captionIdea}</div>
                <div style={{ color: "#34d399", lineHeight: 1.55 }}>زاویه GEO: {sc.geoAngle}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ارجاع به پلن‌های پولی پس از پایان ۳ بار رایگان */}
      {limitReached && plan === "FREE" && (
        <div
          style={{
            background: "#fff1f2",
            color: "#0f172a",
            border: "2px solid #db2777",
            borderRadius: "16px",
            padding: "13px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            fontSize: "12px",
          }}
        >
          <div style={{ fontWeight: 900, color: "#9d174d" }}>
            سهمیه ۳ بار تست رایگان رویال موتورز تمام شد — برای ادامه پلن VIP یا CIP را فعال کنید:
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <a
              href={`https://wa.me/${ADMIN_PHONE}?text=${upgradeText}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#16a34a",
                color: "#ffffff",
                padding: "8px 14px",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: "bold",
                fontSize: "12px",
              }}
            >
              فعال‌سازی در واتساپ
            </a>
            <a
              href={`https://ble.ir/09366681963?text=${upgradeText}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#0284c7",
                color: "#ffffff",
                padding: "8px 14px",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: "bold",
                fontSize: "12px",
              }}
            >
              فعال‌سازی در بله
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
