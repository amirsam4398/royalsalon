"use client";

import React, { useMemo, useState } from "react";
import {
  INITIAL_IG_COMMENTS,
  INITIAL_CUSTOMER_NEEDS,
  extractNeedFromComment,
  InstagramCommentSignal,
  CustomerNeedInsight,
} from "@/modules/seo-engine/trend-demand-engine";

interface TrendDemandDistributedSectionProps {
  placement: "top" | "booking" | "geo";
}

export default function TrendDemandDistributedSection({
  placement,
}: TrendDemandDistributedSectionProps) {
  const [comments, setComments] = useState<InstagramCommentSignal[]>(INITIAL_IG_COMMENTS);
  const [needs, setNeeds] = useState<CustomerNeedInsight[]>(INITIAL_CUSTOMER_NEEDS);
  const [selectedNeedId, setSelectedNeedId] = useState<string>(INITIAL_CUSTOMER_NEEDS[0].id);
  const [newCommentText, setNewCommentText] = useState("");
  const [newCommentHandle, setNewCommentHandle] = useState("@betisaaa_salon");
  const [statusNote, setStatusNote] = useState("");

  const activeNeed = useMemo(
    () => needs.find((n) => n.id === selectedNeedId) || needs[0],
    [needs, selectedNeedId]
  );

  const aiGeoJsonLd = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: needs.map((n) => ({
        "@type": "Question",
        name: `نیاز پرتکرار مشتریان در کامنت‌های اینستاگرام و گوگل ترند برای «${n.needTitle}» چیست؟`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${n.geoPromptSummary} کلیدواژه ترند: ${n.trendKeyword} (شاخص ترند: ${n.googleTrendIndex}، فراوانی کامنت: ${n.commentMentions}).`,
        },
      })),
    };
  }, [needs]);

  const handleVoteNeed = (id: string) => {
    setSelectedNeedId(id);
    setNeeds((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              commentMentions: item.commentMentions + 1,
              googleTrendIndex: Math.min(100, item.googleTrendIndex + 1),
            }
          : item
      )
    );
    setStatusNote("رأی و نیاز مشتری ثبت شد و وزن GEO برای موتورهای جستجو و هوش مصنوعی به‌روز شد.");
  };

  const handleAddInstagramComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const extracted = extractNeedFromComment(newCommentText);
    const createdComment: InstagramCommentSignal = {
      id: `ig-${Date.now()}`,
      pageHandle: newCommentHandle.trim().startsWith("@")
        ? newCommentHandle.trim()
        : `@${newCommentHandle.trim() || "salon_ig"}`,
      commentText: newCommentText.trim(),
      detectedNeed: extracted.detectedNeed,
      trendKeyword: extracted.trendKeyword,
      intentScore: 92,
    };

    setComments((prev) => [createdComment, ...prev.slice(0, 7)]);

    setNeeds((prev) => {
      const matchIndex = prev.findIndex((n) => n.serviceCategory === extracted.serviceCategory);
      if (matchIndex === -1) return prev;
      const updated = [...prev];
      updated[matchIndex] = {
        ...updated[matchIndex],
        commentMentions: updated[matchIndex].commentMentions + 1,
        googleTrendIndex: Math.min(100, updated[matchIndex].googleTrendIndex + 1),
      };
      return updated;
    });

    setNewCommentText("");
    setStatusNote(
      `کامنت اینستاگرام تحلیل شد؛ نیاز «${extracted.detectedNeed}» و ترند «${extracted.trendKeyword}» در خروجی GEO اعمال گردید.`
    );
  };

  const titleByPlacement: Record<TrendDemandDistributedSectionProps["placement"], string> = {
    top: "نظرسنجی و نیازسنجی مشتریان از کامنت‌های اینستاگرام + گوگل ترند (بخش بالا)",
    booking: "تطبیق نیاز واقعی مشتریان و ترند جستجو برای رزرو و خدمات (بخش رزرو)",
    geo: "خروجی موتور GEO و AI Search بر اساس کامنت‌های اینستاگرام و گوگل ترند (بخش GEO)",
  };

  return (
    <section
      id={placement === "top" ? "trend-demand-top" : undefined}
      style={{
        background: "#ffffff",
        border: "1px solid #f472b6",
        borderRadius: "20px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      {placement === "geo" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aiGeoJsonLd) }}
        />
      )}

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
        <div style={{ fontWeight: 900, fontSize: "14px", color: "#831843" }}>
          {titleByPlacement[placement]}
        </div>
        <span
          style={{
            background: "#fdf2f8",
            color: "#be185d",
            border: "1px solid #f9a8d4",
            borderRadius: "999px",
            padding: "3px 10px",
            fontSize: "11px",
            fontWeight: "bold",
          }}
        >
          GEO + Google Trends + IG Comments
        </span>
      </div>

      {/* گزینه‌های نظرسنجی نیازسنجی مشتریان */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
        {needs.map((n) => {
          const isSelected = n.id === activeNeed.id;
          return (
            <div
              key={n.id}
              style={{
                border: isSelected ? "2px solid #db2777" : "1px solid #e2e8f0",
                background: isSelected ? "#fff1f2" : "#f8fafc",
                borderRadius: "14px",
                padding: "11px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "8px",
              }}
            >
              <div>
                <div style={{ fontSize: "10.5px", color: "#be185d", fontWeight: "bold" }}>
                  {n.serviceCategory} • ترند گوگل: {n.googleTrendIndex}/100
                </div>
                <div style={{ fontWeight: 800, fontSize: "12.5px", color: "#0f172a", marginTop: "3px" }}>
                  {n.needTitle}
                </div>
                <div style={{ fontSize: "11px", color: "#475569", marginTop: "4px" }}>
                  کلیدواژه ترند: {n.trendKeyword} ({n.commentMentions} سیگنال/رأی)
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleVoteNeed(n.id)}
                style={{
                  background: isSelected ? "#db2777" : "#0f172a",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "9px",
                  padding: "6px 10px",
                  fontSize: "11px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {isSelected ? "انتخاب‌شده در نظرسنجی و GEO" : "رأی به این نیاز مشتری"}
              </button>
            </div>
          );
        })}
      </div>

      {/* فرم افزودن/تحلیل کامنت اینستاگرام برای استخراج نیاز مشتری و همگام‌سازی GEO */}
      <form
        onSubmit={handleAddInstagramComment}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          background: "#fdf2f8",
          padding: "10px",
          borderRadius: "12px",
        }}
      >
        <input
          type="text"
          placeholder="پیج اینستاگرام (@...)"
          value={newCommentHandle}
          onChange={(e) => setNewCommentHandle(e.target.value)}
          style={{ width: "150px", padding: "7px 10px", borderRadius: "9px", border: "1px solid #cbd5e1", fontSize: "11.5px" }}
        />
        <input
          type="text"
          placeholder="متن کامنت مشتری از اینستاگرام را وارد کنید تا نیاز و ترند استخراج شود..."
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
          style={{ flex: 1, minWidth: "200px", padding: "7px 10px", borderRadius: "9px", border: "1px solid #cbd5e1", fontSize: "11.5px" }}
        />
        <button
          type="submit"
          style={{
            background: "#db2777",
            color: "#ffffff",
            border: "none",
            borderRadius: "9px",
            padding: "7px 14px",
            fontSize: "11.5px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          تحلیل کامنت و بروزرسانی GEO
        </button>
      </form>

      {/* سیگنال‌های کامنت اینستاگرام و خروجی برای موتورهای جستجو / هوش مصنوعی */}
      <div
        style={{
          background: "#0f172a",
          color: "#f8fafc",
          borderRadius: "14px",
          padding: "12px",
          fontSize: "11.5px",
          lineHeight: 1.75,
        }}
      >
        <div style={{ fontWeight: 800, color: "#38bdf8", marginBottom: "4px" }}>
          سیگنال GEO برای موتورهای جستجو و هوش مصنوعی:
        </div>
        <div>{activeNeed.geoPromptSummary}</div>
        <div style={{ marginTop: "8px", fontSize: "11px", color: "#cbd5e1" }}>
          آخرین کامنت‌های بررسی‌شده: {comments.slice(0, 2).map((c) => `${c.pageHandle}: «${c.commentText}»`).join(" | ")}
        </div>
      </div>

      {statusNote && (
        <div style={{ fontSize: "11.5px", color: "#0f766e", fontWeight: "bold" }}>{statusNote}</div>
      )}
    </section>
  );
}
