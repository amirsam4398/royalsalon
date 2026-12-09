"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  runThousandKeywordSeoGeoAudit,
  type ThousandKeywordAuditResult,
} from "@/modules/seo-engine/keywords-1000";
import { generateAutoTrendPage } from "@/modules/seo-engine/auto-content-generator";

const FREE_LIMIT = 3;
const ADMIN_PHONE = "989366681963";

type PlanKey = "FREE" | "VIP" | "CIP";

interface GeneratedSiteContentItem {
  id: string;
  keyword: string;
  seoTitle: string;
  geoParagraph: string;
  hashtags: string[];
  slug: string;
}

export default function TopRagSearchBar() {
  const [inputVal, setInputVal] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>("FREE");
  const [usedFreeCount, setUsedFreeCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<ThousandKeywordAuditResult | null>(null);
  const [limitReached, setLimitReached] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [siteGeneratedItems, setSiteGeneratedItems] = useState<GeneratedSiteContentItem[]>(() => {
    const seed = generateAutoTrendPage("کراتین و احیای موهای آسیب‌دیده تهران");
    return [
      {
        id: "seed-1",
        keyword: seed.keyword,
        seoTitle: seed.seoTitle,
        geoParagraph: seed.geoDirectAnswer,
        hashtags: seed.hashtags,
        slug: seed.slug,
      },
    ];
  });

  useEffect(() => {
    let mounted = true;
    fetch("/api/rag-audit", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        if (typeof data?.used === "number") {
          setUsedFreeCount(data.used);
          if (data.quotaExceeded && selectedPlan === "FREE") {
            setLimitReached(true);
          }
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, [selectedPlan]);

  const remainingFree = Math.max(0, FREE_LIMIT - usedFreeCount);

  const appendAutoContentToSite = (queryText: string) => {
    const trendPage = generateAutoTrendPage(queryText);
    setSiteGeneratedItems((prev) => {
      if (prev.some((x) => x.slug === trendPage.slug)) return prev;
      return [
        {
          id: `${Date.now()}-${trendPage.slug}`,
          keyword: trendPage.keyword,
          seoTitle: trendPage.seoTitle,
          geoParagraph: trendPage.geoDirectAnswer,
          hashtags: trendPage.hashtags,
          slug: trendPage.slug,
        },
        ...prev.slice(0, 5),
      ];
    });
  };

  const handleRunAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const cleanQuery = inputVal.trim();
    if (!cleanQuery) {
      setErrorMsg("لطفاً کلیدواژه، آیدی پیج یا نام سالن/کلینیک را وارد کنید.");
      return;
    }

    if (selectedPlan === "FREE" && (limitReached || usedFreeCount >= FREE_LIMIT)) {
      setLimitReached(true);
      return;
    }

    setLoading(true);
    try {
      if (selectedPlan === "FREE") {
        const res = await fetch("/api/rag-audit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: cleanQuery }),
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

      const calculated = runThousandKeywordSeoGeoAudit(cleanQuery);
      setAuditResult(calculated);
      appendAutoContentToSite(cleanQuery);
    } catch {
      setErrorMsg("خطا در ارتباط با سرور؛ دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  const planBonus = selectedPlan === "CIP" ? 8 : selectedPlan === "VIP" ? 4 : 0;
  const liveSeo = Math.min(99, (auditResult?.avgSeoScore ?? 84) + planBonus);
  const liveGeo = Math.min(99, (auditResult?.avgGeoScore ?? 82) + planBonus);
  const liveDemand = Math.min(99, (auditResult?.demandIndex ?? 88) + planBonus);

  const upgradeText = encodeURIComponent(
    `سلام، برای پلن ${selectedPlan} در اکوسیستم سئو/GEO رویال سالن (۱۰۰۰ کلمه + تولید محتوای اتوماتیک) درخواست راهنمایی دارم. عبارت: ${inputVal || "عمومی"}`
  );

  return (
    <section
      id="top-rag-search"
      style={{
        background: "linear-gradient(145deg, #090d16 0%, #111827 55%, #1e152a 100%)",
        color: "#f8fafc",
        borderRadius: "22px",
        padding: "16px",
        border: "1px solid #334155",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
      }}
    >
      {/* هدر موتور ۱۰۰۰ کلمه‌ای و وضعیت سهمیه */}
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
          <div style={{ fontWeight: 900, fontSize: "15.5px", color: "#38bdf8" }}>
            موتور سئو و GEO رویال فام روی ۱۰۰۰ کلمه + داشبورد زنده و تولید محتوای اتوماتیک
          </div>
          <div style={{ fontSize: "11.5px", color: "#cbd5e1", marginTop: "2px" }}>
            ۳ پلن (رایگان ۳ بار سمت سرور حتی در ناشناس • VIP • CIP) + تحلیل رقبا و ساخت خودکار محتوا در سایت
          </div>
        </div>

        <div
          style={{
            background: selectedPlan === "FREE" && remainingFree === 0 ? "#991b1b" : "#065f46",
            color: "#ffffff",
            padding: "5px 12px",
            borderRadius: "999px",
            fontSize: "11.5px",
            fontWeight: "bold",
          }}
        >
          {selectedPlan === "FREE"
            ? `سهمیه رایگان سرور: ${remainingFree} از ${FREE_LIMIT}`
            : `پلن فعال انتخابی: ${selectedPlan}`}
        </div>
      </div>

      {/* ۳ پلن: رایگان / VIP / CIP */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "8px" }}>
        {(
          [
            {
              key: "FREE" as PlanKey,
              title: "پلن رایگان (تستی)",
              desc: "۳ بار آنالیز رایگان در سرور (حتی حالت ناشناس) + تولید محتوای نمونه",
            },
            {
              key: "VIP" as PlanKey,
              title: "پلن رشد VIP",
              desc: "آنالیز ۱۰۰۰ کلمه + تحلیل رقبا + تولید محتوای اتوماتیک برای سایت",
            },
            {
              key: "CIP" as PlanKey,
              title: "پلن اختصاصی CIP",
              desc: "اولویت کامل GEO/SEO + داشبورد زنده اختصاصی + پشتیبانی مستقیم",
            },
          ]
        ).map((p) => {
          const active = selectedPlan === p.key;
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => {
                setSelectedPlan(p.key);
                if (p.key !== "FREE") setLimitReached(false);
                else if (usedFreeCount >= FREE_LIMIT) setLimitReached(true);
              }}
              style={{
                textAlign: "right",
                background: active ? "#1e293b" : "#0f172a",
                border: active ? "2px solid #f472b6" : "1px solid #334155",
                borderRadius: "14px",
                padding: "10px",
                color: "#f8fafc",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: 900, fontSize: "12px", color: active ? "#f472b6" : "#38bdf8" }}>
                {p.title}
              </div>
              <div style={{ fontSize: "10.5px", color: "#cbd5e1", marginTop: "3px", lineHeight: 1.5 }}>
                {p.desc}
              </div>
            </button>
          );
        })}
      </div>

      {/* باکس جستجو و آنالیز */}
      <form onSubmit={handleRunAudit} style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        <input
          type="text"
          placeholder="عبارت از ۱۰۰۰ کلمه یا پیج را بزنید (مثال: کراتین سعادت‌آباد، لیزر، @betisaaa_salon)..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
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
          {loading ? "در حال پردازش..." : "اجرای آنالیز و تولید محتوای اتوماتیک"}
        </button>
      </form>

      {errorMsg && (
        <div style={{ fontSize: "12px", color: "#fca5a5", fontWeight: "bold" }}>{errorMsg}</div>
      )}

      {/* داشبورد زنده (Live KPI Dashboard) */}
      <div
        style={{
          background: "#0f172a",
          border: "1px solid #334155",
          borderRadius: "16px",
          padding: "12px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" }}>
          <strong style={{ fontSize: "12.5px", color: "#34d399" }}>
            داشبورد زنده سئو، GEO و ۱۰۰۰ کلمه کلیدی
          </strong>
          <span style={{ fontSize: "11px", color: "#94a3b8" }}>
            بانک کلمات فعال: 1,000 کلیدواژه | محتوای اتوماتیک ساخته‌شده در سایت: {siteGeneratedItems.length} مورد
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px" }}>
          <div style={{ background: "#1e293b", borderRadius: "12px", padding: "9px" }}>
            <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>شاخص زنده SEO</div>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "#34d399" }}>{liveSeo} / 100</div>
          </div>
          <div style={{ background: "#1e293b", borderRadius: "12px", padding: "9px" }}>
            <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>شاخص زنده GEO</div>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "#38bdf8" }}>{liveGeo} / 100</div>
          </div>
          <div style={{ background: "#1e293b", borderRadius: "12px", padding: "9px" }}>
            <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>شاخص تقاضا و ترند</div>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "#fbbf24" }}>{liveDemand} / 100</div>
          </div>
          <div style={{ background: "#1e293b", borderRadius: "12px", padding: "9px" }}>
            <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>کلمات هم‌راستای یافته‌شده</div>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "#f472b6" }}>
              {auditResult?.matchedKeywordsCount ?? 1000}
            </div>
          </div>
        </div>

        {/* تحلیل رقبا در خروجی آنالیز */}
        {auditResult && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "8px" }}>
            {auditResult.competitors.map((c) => (
              <div
                key={c.name}
                style={{
                  background: "#111827",
                  border: "1px solid #374151",
                  borderRadius: "12px",
                  padding: "9px",
                  fontSize: "11px",
                }}
              >
                <div style={{ fontWeight: 800, color: "#f8fafc" }}>{c.name}</div>
                <div style={{ color: "#9ca3af", fontSize: "10.5px" }}>{c.focus}</div>
                <div style={{ color: "#6ee7b7", fontWeight: "bold", marginTop: "3px" }}>
                  SEO: {c.seo} | GEO: {c.geo}
                </div>
                <div style={{ color: "#e5e7eb", marginTop: "3px", lineHeight: 1.5 }}>{c.gapAction}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* مخزن تولید محتوای اتوماتیک داخل سایت */}
      <div
        style={{
          background: "#111827",
          border: "1px solid #374151",
          borderRadius: "16px",
          padding: "12px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <div style={{ fontWeight: 800, fontSize: "12.5px", color: "#f472b6" }}>
          محتوای اتوماتیک تولیدشده برای سایت (SEO + GEO + هشتگ‌های ترند)
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "8px" }}>
          {siteGeneratedItems.map((item) => (
            <div
              key={item.id}
              style={{
                background: "#1f2937",
                border: "1px solid #4b5563",
                borderRadius: "12px",
                padding: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                fontSize: "11px",
              }}
            >
              <div style={{ fontWeight: 800, color: "#38bdf8" }}>{item.keyword}</div>
              <div style={{ fontWeight: 700, color: "#f9fafb", lineHeight: 1.5 }}>{item.seoTitle}</div>
              <div style={{ color: "#cbd5e1", lineHeight: 1.55 }}>{item.geoParagraph}</div>
              <div style={{ color: "#f472b6", fontSize: "10.5px" }}>{item.hashtags.slice(0, 4).join(" ")}</div>
              <Link
                href={`/trends/${encodeURIComponent(item.slug)}`}
                style={{ color: "#34d399", fontWeight: "bold", textDecoration: "none", marginTop: "2px" }}
              >
                مشاهده صفحه کامل سئو و GEO →
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* ارجاع به پلن‌های پولی پس از پایان ۳ بار رایگان */}
      {limitReached && selectedPlan === "FREE" && (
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
            سهمیه ۳ بار آنالیز رایگان شما به پایان رسید — برای ادامه و تولید محتوای نامحدود پلن VIP یا CIP را انتخاب کنید:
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
              ارتقا در واتساپ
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
              ارتقا در بله
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
