"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  runThousandKeywordSeoGeoAudit,
  type ThousandKeywordAuditResult,
} from "@/modules/seo-engine/keywords-1000";
import { generateAutoTrendPage } from "@/modules/seo-engine/auto-content-generator";
import {
  analyzePageLikeGoogle,
  type AuditPlanTier,
  type GooglePageAnalysisReport,
} from "@/modules/seo-engine/google-page-analyzer";

const FREE_LIMIT = 3;
const ADMIN_PHONE = "989366681963";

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
  const [selectedPlan, setSelectedPlan] = useState<AuditPlanTier>("FREE");
  const [usedFreeCount, setUsedFreeCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<ThousandKeywordAuditResult | null>(null);
  const [googleReport, setGoogleReport] = useState<GooglePageAnalysisReport | null>(null);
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
      setErrorMsg("آدرس پیج، @آیدی یا عبارت/کلیدواژه را وارد کنید تا تحلیل واقعی ساخته شود.");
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
      const serpReport = analyzePageLikeGoogle(cleanQuery, selectedPlan);

      setAuditResult(calculated);
      setGoogleReport(serpReport);
      appendAutoContentToSite(cleanQuery);
    } catch {
      setErrorMsg("خطا در ارتباط با سرور؛ دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  const handlePlanSwitch = (nextPlan: AuditPlanTier) => {
    setSelectedPlan(nextPlan);
    if (nextPlan !== "FREE") {
      setLimitReached(false);
    } else if (usedFreeCount >= FREE_LIMIT) {
      setLimitReached(true);
    }
    if (inputVal.trim()) {
      setGoogleReport(analyzePageLikeGoogle(inputVal.trim(), nextPlan));
    }
  };

  const planBonus = selectedPlan === "CIP" ? 8 : selectedPlan === "VIP" ? 4 : 0;
  const liveSeo = googleReport?.seoScore ?? Math.min(99, (auditResult?.avgSeoScore ?? 84) + planBonus);
  const liveGeo = googleReport?.geoScore ?? Math.min(99, (auditResult?.avgGeoScore ?? 82) + planBonus);
  const liveDemand = Math.min(99, (auditResult?.demandIndex ?? 88) + planBonus);

  const upgradeText = encodeURIComponent(
    `سلام، برای پلن ${selectedPlan} در موتور سئو/GEO و تحلیل پیج رویال سالن درخواست فعال‌سازی دارم. ورودی: ${inputVal || "عمومی"}`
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
            موتور تحلیل پیج شبیه گوگل + سئو و GEO روی ۱۰۰۰ کلمه + داشبورد زنده
          </div>
          <div style={{ fontSize: "11.5px", color: "#cbd5e1", marginTop: "2px" }}>
            خروجی داینامیک بر اساس پیج/عبارت و پلن انتخابی (رایگان ۳ بار سمت سرور • VIP • CIP) + تولید محتوای اتوماتیک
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
            : `پلن فعال: ${selectedPlan}`}
        </div>
      </div>

      {/* ۳ پلن: رایگان / VIP / CIP */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "8px" }}>
        {(
          [
            {
              key: "FREE" as AuditPlanTier,
              title: "پلن رایگان (۳ بار تست واقعی)",
              desc: "شبیه‌ساز SERP گوگل + امتیاز SEO/GEO + ۳ کلیدواژه + ۳ اصلاح کلیدی",
            },
            {
              key: "VIP" as AuditPlanTier,
              title: "پلن رشد VIP",
              desc: "تحلیل عمیق‌تر پیج + ۵ کلیدواژه هدف + مقایسه رقبا + ۴ اقدام بهینه‌سازی",
            },
            {
              key: "CIP" as AuditPlanTier,
              title: "پلن اختصاصی CIP",
              desc: "تحلیل جامع پیج و GEO + ۸ کلیدواژه + پیش‌نویس آماده انتشار برای همان پیج",
            },
          ]
        ).map((p) => {
          const active = selectedPlan === p.key;
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => handlePlanSwitch(p.key)}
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

      {/* فرم جستجو و تحلیل پیج */}
      <form onSubmit={handleRunAudit} style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        <input
          type="text"
          placeholder="آدرس پیج، @آیدی یا عبارت را بزنید (مثال: https://example.com یا کراتین سعادت‌آباد)..."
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
          {loading ? "در حال تحلیل پیج..." : "تحلیل شبیه گوگل + سئو و GEO"}
        </button>
      </form>

      {errorMsg && (
        <div style={{ fontSize: "12px", color: "#fca5a5", fontWeight: "bold" }}>{errorMsg}</div>
      )}

      {/* داشبورد زنده */}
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
            داشبورد زنده سئو، GEO و جایگاه جستجو
          </strong>
          <span style={{ fontSize: "11px", color: "#94a3b8" }}>
            بانک کلمات: 1,000 کلیدواژه | محتوای اتوماتیک سایت: {siteGeneratedItems.length} مورد
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))", gap: "8px" }}>
          <div style={{ background: "#1e293b", borderRadius: "12px", padding: "9px" }}>
            <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>امتیاز زنده SEO</div>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "#34d399" }}>{liveSeo} / 100</div>
          </div>
          <div style={{ background: "#1e293b", borderRadius: "12px", padding: "9px" }}>
            <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>امتیاز زنده GEO</div>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "#38bdf8" }}>{liveGeo} / 100</div>
          </div>
          <div style={{ background: "#1e293b", borderRadius: "12px", padding: "9px" }}>
            <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>جایگاه تخمینی SERP</div>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "#fbbf24" }}>
              #{googleReport?.estimatedRank ?? 4}
            </div>
          </div>
          <div style={{ background: "#1e293b", borderRadius: "12px", padding: "9px" }}>
            <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>شاخص تقاضا</div>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "#f472b6" }}>{liveDemand} / 100</div>
          </div>
        </div>

        {/* خروجی داینامیک شبیه گوگل برای پیج/عبارت واردشده */}
        {googleReport && (
          <div
            style={{
              background: "#111827",
              border: "1px solid #374151",
              borderRadius: "14px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div style={{ fontSize: "12px", fontWeight: 900, color: "#38bdf8" }}>
              خروجی شبیه‌ساز گوگل (SERP) و تحلیل GEO برای: «{googleReport.inputTarget}» — پلن {googleReport.plan}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {googleReport.serpPreview.map((item) => (
                <div
                  key={`${item.rank}-${item.title}`}
                  style={{
                    background: item.isTarget ? "#1e293b" : "#0b1120",
                    border: item.isTarget ? "1px solid #38bdf8" : "1px solid #1f2937",
                    borderRadius: "10px",
                    padding: "9px",
                  }}
                >
                  <div style={{ fontSize: "10.5px", color: "#94a3b8" }}>
                    نتیجه #{item.rank} — {item.urlOrHandle}
                  </div>
                  <div style={{ fontSize: "12.5px", fontWeight: 800, color: "#93c5fd", marginTop: "2px" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "11px", color: "#e2e8f0", marginTop: "3px", lineHeight: 1.55 }}>
                    {item.snippet}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ fontSize: "11px", color: "#cbd5e1", lineHeight: 1.6 }}>
              <strong style={{ color: "#34d399" }}>کلیدواژه‌های استخراج‌شده برای این ورودی:</strong>{" "}
              {googleReport.matchedKeywords.join(" • ")}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "11px", color: "#f8fafc" }}>
              <strong style={{ color: "#fbbf24" }}>اقدامات اصلاحی اختصاصی پلن {googleReport.plan}:</strong>
              {googleReport.actionableFixes.map((fix, i) => (
                <div key={i}>• {fix}</div>
              ))}
            </div>

            {googleReport.plan === "CIP" && (
              <div
                style={{
                  background: "#0f172a",
                  border: "1px dashed #34d399",
                  borderRadius: "10px",
                  padding: "9px",
                  fontSize: "11px",
                  color: "#a7f3d0",
                  whiteSpace: "pre-line",
                  lineHeight: 1.6,
                }}
              >
                {googleReport.generatedDraftForTarget}
              </div>
            )}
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
            سهمیه ۳ بار آنالیز رایگان شما به پایان رسید — برای ادامه پلن VIP یا CIP را انتخاب کنید:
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
