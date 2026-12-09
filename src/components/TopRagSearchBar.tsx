"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { RagAuditReport } from "@/modules/seo-engine/rag-engine";
import {
  generateAutoTrendPage,
  AUTO_TREND_SEED_PAGES,
} from "@/modules/seo-engine/auto-content-generator";

const FREE_LIMIT = 3;
const ADMIN_PHONE = "989366681963";

export default function TopRagSearchBar() {
  const [inputVal, setInputVal] = useState("");
  const [usedCount, setUsedCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<RagAuditReport | null>(null);
  const [limitReached, setLimitReached] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let mounted = true;
    fetch("/api/rag-audit", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        if (typeof data?.used === "number") {
          setUsedCount(data.used);
          setLimitReached(Boolean(data.quotaExceeded));
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  const remainingFree = Math.max(0, FREE_LIMIT - usedCount);

  const handleSearchAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!inputVal.trim()) {
      setErrorMsg("لطفاً آیدی پیج، نام سالن/کلینیک، هشتگ یا کلیدواژه را وارد کنید.");
      return;
    }

    if (limitReached || usedCount >= FREE_LIMIT) {
      setLimitReached(true);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/rag-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: inputVal.trim() }),
      });

      const data = await res.json();

      if (typeof data?.used === "number") {
        setUsedCount(data.used);
      }

      if (res.status === 402 || data?.quotaExceeded) {
        setLimitReached(true);
        if (data?.report) {
          setReport(data.report);
        }
        return;
      }

      if (!res.ok) {
        setErrorMsg(data?.error || "خطا در دریافت گزارش آنالیز.");
        return;
      }

      if (data?.report) {
        setReport(data.report);
      }
      if (data?.quotaExceeded) {
        setLimitReached(true);
      }
    } catch {
      setErrorMsg("ارتباط با سرور برقرار نشد؛ دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  const activeAutoPage = generateAutoTrendPage(inputVal || report?.query || "سالن زیبایی تهران");

  const upgradeMsg = encodeURIComponent(
    `سلام، سهمیه ۳ بار آنالیز رایگان موتور اختصاصی رویال فام تمام شد و برای ارتقا به پلن پولی (برای: ${inputVal || "پیج/مرکز"}) راهنمایی می‌خواهم.`
  );

  return (
    <section
      id="top-rag-search"
      style={{
        background: "linear-gradient(135deg, #090d16 0%, #172033 100%)",
        color: "#f8fafc",
        borderRadius: "22px",
        padding: "16px",
        border: "1px solid #334155",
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
          <div style={{ fontWeight: 900, fontSize: "15.5px", color: "#38bdf8" }}>
            موتور اختصاصی رویال فام — آنالیز سئو، GEO، رقبا و تولید محتوای خودکار ترند
          </div>
          <div style={{ fontSize: "11.5px", color: "#cbd5e1", marginTop: "2px" }}>
            ۳ بار آنالیز رایگان واقعی (حتی در حالت ناشناس) + داشبورد رقبا و ساخت خودکار صفحات و هشتگ‌های ترند
          </div>
        </div>

        <div
          style={{
            background: remainingFree > 0 ? "#065f46" : "#991b1b",
            color: "#ffffff",
            padding: "5px 12px",
            borderRadius: "999px",
            fontSize: "11.5px",
            fontWeight: "bold",
          }}
        >
          سهمیه رایگان: {remainingFree} از {FREE_LIMIT} بار
        </div>
      </div>

      <form onSubmit={handleSearchAudit} style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        <input
          type="text"
          placeholder="عبارت، هشتگ یا پیج را بزنید (مثال: کراتین و احیا، لیزر، @betisaaa_salon)..."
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
          {loading
            ? "در حال آنالیز..."
            : limitReached
              ? "مشاهده پلن‌های پولی"
              : "آنالیز و تولید محتوای خودکار"}
        </button>
      </form>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", fontSize: "11px" }}>
        <span style={{ color: "#94a3b8", fontWeight: "bold" }}>صفحات ترند آماده:</span>
        {AUTO_TREND_SEED_PAGES.slice(0, 4).map((t) => (
          <Link
            key={t.slug}
            href={`/trends/${encodeURIComponent(t.slug)}`}
            style={{
              background: "#1e293b",
              color: "#7dd3fc",
              border: "1px solid #334155",
              borderRadius: "999px",
              padding: "3px 10px",
              textDecoration: "none",
            }}
          >
            {t.keyword}
          </Link>
        ))}
      </div>

      {errorMsg && (
        <div style={{ fontSize: "12px", color: "#fca5a5", fontWeight: "bold" }}>{errorMsg}</div>
      )}

      {report && (
        <div
          style={{
            background: "#111827",
            border: "1px solid #374151",
            borderRadius: "18px",
            padding: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            fontSize: "12px",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
            <div style={{ fontWeight: 900, fontSize: "13.5px", color: "#f472b6" }}>
              داشبورد داینامیک رویال فام برای: {report.normalizedHandle}
            </div>
            <Link
              href={`/trends/${encodeURIComponent(activeAutoPage.slug)}`}
              style={{
                background: "#db2777",
                color: "#ffffff",
                padding: "5px 11px",
                borderRadius: "9px",
                textDecoration: "none",
                fontSize: "11px",
                fontWeight: "bold",
              }}
            >
              باز کردن صفحه خودکار SEO/GEO ترند
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "8px" }}>
            <div style={{ background: "#1f2937", borderRadius: "12px", padding: "10px", border: "1px solid #374151" }}>
              <div style={{ fontSize: "11px", color: "#9ca3af" }}>شاخص سئو (SEO)</div>
              <div style={{ fontSize: "17px", fontWeight: 900, color: "#34d399", marginTop: "2px" }}>
                {report.seoScore} / 100
              </div>
            </div>

            <div style={{ background: "#1f2937", borderRadius: "12px", padding: "10px", border: "1px solid #374151" }}>
              <div style={{ fontSize: "11px", color: "#9ca3af" }}>شاخص GEO و هوش مصنوعی</div>
              <div style={{ fontSize: "17px", fontWeight: 900, color: "#38bdf8", marginTop: "2px" }}>
                {report.geoScore} / 100
              </div>
            </div>

            <div style={{ background: "#1f2937", borderRadius: "12px", padding: "10px", border: "1px solid #374151" }}>
              <div style={{ fontSize: "11px", color: "#9ca3af" }}>تقاضای واقعی و ترند</div>
              <div style={{ fontSize: "17px", fontWeight: 900, color: "#fbbf24", marginTop: "2px" }}>
                {report.demandScore} / 100
              </div>
            </div>
          </div>

          <div style={{ color: "#e5e7eb", lineHeight: 1.75 }}>{report.aiSummary}</div>

          <div style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: "14px", padding: "12px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ fontWeight: 800, color: "#34d399", fontSize: "12px" }}>
              محتوای خودکار تولیدشده (SEO + پاسخ GEO + هشتگ اینستاگرام):
            </div>
            <div style={{ fontSize: "11.5px", color: "#f8fafc", fontWeight: "bold" }}>
              عنوان پیشنهادی: {activeAutoPage.seoTitle}
            </div>
            <div style={{ fontSize: "11.5px", color: "#cbd5e1", lineHeight: 1.65 }}>
              متن آماده GEO: {activeAutoPage.geoDirectAnswer}
            </div>
            <div style={{ fontSize: "11px", color: "#f472b6" }}>
              هشتگ‌های ترند اینستاگرام: {activeAutoPage.hashtags.join(" ")}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "8px" }}>
            {report.competitorsAnalysis.map((comp) => (
              <div
                key={comp.competitorName}
                style={{
                  background: "#1f2937",
                  border: "1px solid #4b5563",
                  borderRadius: "12px",
                  padding: "10px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <div style={{ fontWeight: 800, color: "#f9fafb", fontSize: "12px" }}>
                  {comp.competitorName}
                </div>
                <div style={{ fontSize: "10.5px", color: "#9ca3af" }}>{comp.category}</div>
                <div style={{ fontSize: "11px", color: "#6ee7b7", fontWeight: "bold" }}>
                  SEO: {comp.estimatedSeo} | GEO: {comp.estimatedGeo}
                </div>
                <div style={{ fontSize: "11px", color: "#e5e7eb", lineHeight: 1.55 }}>
                  {comp.advantageGap}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {limitReached && (
        <div
          style={{
            background: "#fff1f2",
            color: "#0f172a",
            border: "2px solid #db2777",
            borderRadius: "16px",
            padding: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            fontSize: "12px",
          }}
        >
          <div style={{ fontWeight: 900, fontSize: "13.5px", color: "#9d174d" }}>
            سهمیه ۳ بار آنالیز رایگان شما به پایان رسید — برای ادامه و رشد مستمر پلن پولی را انتخاب کنید:
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "8px" }}>
            <div style={{ background: "#ffffff", border: "1px solid #fbcfe8", borderRadius: "12px", padding: "10px" }}>
              <div style={{ fontWeight: 800, color: "#831843" }}>پلن رشد VIP</div>
              <div style={{ fontSize: "11px", color: "#334155", marginTop: "4px" }}>
                آنالیز نامحدود سئو و GEO + ثبت ویژه در لیست + گالری ۳ عکس
              </div>
            </div>
            <div style={{ background: "#ffffff", border: "1px solid #db2777", borderRadius: "12px", padding: "10px" }}>
              <div style={{ fontWeight: 800, color: "#9d174d" }}>پلن اختصاصی CIP و RAG</div>
              <div style={{ fontSize: "11px", color: "#334155", marginTop: "4px" }}>
                اولویت نمایش در نتایج و هوش مصنوعی + پایش ترند و کامنت + پشتیبانی مستقیم
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            <a
              href={`https://wa.me/${ADMIN_PHONE}?text=${upgradeMsg}`}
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
              فعال‌سازی پلن پولی در واتساپ
            </a>
            <a
              href={`https://ble.ir/09366681963?text=${upgradeMsg}`}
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
              فعال‌سازی پلن پولی در بله
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
