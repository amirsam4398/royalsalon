"use client";

import React, { useEffect, useState } from "react";
import type { RagAuditReport } from "@/modules/seo-engine/rag-engine";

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
      .catch(() => {
        // در صورت خطای شبکه، کلاینت منتظر ارسال فرم می‌ماند
      });

    return () => {
      mounted = false;
    };
  }, []);

  const remainingFree = Math.max(0, FREE_LIMIT - usedCount);

  const handleSearchAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!inputVal.trim()) {
      setErrorMsg("لطفاً آیدی پیج، نام سالن/کلینیک یا کلیدواژه را وارد کنید.");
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

  const upgradeMsg = encodeURIComponent(
    `سلام، سهمیه ۳ بار آنالیز رایگان سئو و GEO در رویال سالن تمام شد و برای ارتقا به پلن پولی (برای پیج/مرکز: ${inputVal || "نامشخص"}) راهنمایی می‌خواهم.`
  );

  return (
    <section
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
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
          <div style={{ fontWeight: 900, fontSize: "15px", color: "#38bdf8" }}>
            موتور هوشمند RAG و آنالیز سئو / GEO (کنترل سهمیه در سرور)
          </div>
          <div style={{ fontSize: "11.5px", color: "#cbd5e1", marginTop: "2px" }}>
            ۳ بار آنالیز رایگان واقعی (حتی در حالت ناشناس) — پس از آن ارجاع به پلن‌های پولی
          </div>
        </div>

        <div
          style={{
            background: remainingFree > 0 ? "#064e3b" : "#7f1d1d",
            color: "#ffffff",
            padding: "5px 12px",
            borderRadius: "999px",
            fontSize: "11.5px",
            fontWeight: "bold",
          }}
        >
          سهمیه رایگان باقی‌مانده: {remainingFree} از {FREE_LIMIT} بار
        </div>
      </div>

      <form
        onSubmit={handleSearchAudit}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <input
          type="text"
          placeholder="مثال: @betisaaa_salon یا کلینیک لیزر سعادت‌آباد یا رنگ و لایت..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          style={{
            flex: 1,
            minWidth: "220px",
            padding: "10px 14px",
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
            padding: "10px 18px",
            fontWeight: 900,
            fontSize: "12.5px",
            cursor: "pointer",
          }}
        >
          {loading
            ? "در حال بررسی..."
            : limitReached
              ? "مشاهده پلن‌های پولی"
              : "آنالیز رایگان RAG + سئو و GEO"}
        </button>
      </form>

      {errorMsg && (
        <div style={{ fontSize: "12px", color: "#fca5a5", fontWeight: "bold" }}>{errorMsg}</div>
      )}

      {report && (
        <div
          style={{
            background: "#1e293b",
            border: "1px solid #475569",
            borderRadius: "16px",
            padding: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            fontSize: "12px",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px" }}>
            <strong>گزارش RAG برای: {report.normalizedHandle}</strong>
            <span style={{ color: "#34d399", fontWeight: "bold" }}>
              امتیاز سئو: {report.seoScore}/100 | امتیاز GEO: {report.geoScore}/100
            </span>
          </div>

          <div style={{ color: "#e2e8f0", lineHeight: 1.7 }}>{report.aiSummary}</div>

          <div style={{ fontSize: "11.5px", color: "#93c5fd" }}>
            کلیدواژه‌های پیشنهادی: {report.topKeywords.join(" • ")}
          </div>

          <div style={{ fontSize: "11px", color: "#cbd5e1" }}>
            شواهد بازیابی‌شده از اکوسیستم: {report.retrievedEvidence.slice(0, 3).join(" | ")}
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
