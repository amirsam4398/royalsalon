"use client";

import React, { useEffect, useState } from "react";
import { EXPANDED_SALONS_AND_CLINICS } from "@/modules/salons-22/centers";

interface PortfolioCard {
  id: string;
  centerName: string;
  kind: "سالن زیبایی" | "کلینیک زیبایی";
  tier: "CIP" | "VIP" | "عمومی";
  stars: number;
  title: string;
  imageUrl: string;
}

export default function RoyalEcosystemPanel() {
  const initialCards: PortfolioCard[] = [
    {
      id: "betisa-cip-1",
      centerName: "سالن زیبایی بتی سا (Betisa) - سعادت‌آباد",
      kind: "سالن زیبایی",
      tier: "CIP",
      stars: 5,
      title: "رنگ، لایت و کراتین VIP (سئو و GEO 24/7 فعال)",
      imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
    },
    ...EXPANDED_SALONS_AND_CLINICS.map((item) => ({
      id: item.id,
      centerName: item.name,
      kind: item.kind,
      tier: item.tier,
      stars: item.stars,
      title: item.sampleTitle,
      imageUrl: item.sampleImage,
    })),
  ];

  const [cards, setCards] = useState<PortfolioCard[]>(initialCards);
  const [filterKind, setFilterKind] = useState<"همه" | "سالن زیبایی" | "کلینیک زیبایی">("همه");
  const [filterTier, setFilterTier] = useState<"همه" | "CIP" | "VIP" | "عمومی">("همه");

  // فرم ثبت نمونه کار جدید شبیه بهترینو
  const [newCenter, setNewCenter] = useState("");
  const [newKind, setNewKind] = useState<"سالن زیبایی" | "کلینیک زیبایی">("سالن زیبایی");
  const [newTier, setNewTier] = useState<"CIP" | "VIP" | "عمومی">("VIP");
  const [newTitle, setNewTitle] = useState("");
  const [newImage, setNewImage] = useState("");
  const [sampleMsg, setSampleMsg] = useState("");

  // رزرواسیون
  const [resCenter, setResCenter] = useState("سالن زیبایی بتی سا (Betisa) - سعادت‌آباد");
  const [resName, setResName] = useState("");
  const [resPhone, setResPhone] = useState("");
  const [resService, setResService] = useState("رزرو خدمات تخصصی");
  const [resMsg, setResMsg] = useState("");

  // دیتابیس قفل‌شده مدیر (PQC)
  const [passcode, setPasscode] = useState("");
  const [adminData, setAdminData] = useState<{
    securityLayer: string;
    totalReferredCustomers: number;
    referralsByCenter: Record<string, number>;
    hash: string;
  } | null>(null);
  const [adminError, setAdminError] = useState("");

  useEffect(() => {
    fetch("/api/monetization")
      .then((r) => r.json())
      .catch(() => null);
  }, []);

  const visibleCards = cards.filter((c) => {
    const okKind = filterKind === "همه" || c.kind === filterKind;
    const okTier = filterTier === "همه" || c.tier === filterTier;
    return okKind && okTier;
  });

  const clinicsCount = cards.filter((c) => c.kind === "کلینیک زیبایی").length;
  const salonsCount = cards.filter((c) => c.kind === "سالن زیبایی").length;

  return (
    <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "18px" }}>
      {/* کارت شاخص بتی سا ۵ ستاره CIP + سئو و GEO 24/7 + آمار سالن‌ها و کلینیک‌ها */}
      <section
        style={{
          background: "linear-gradient(135deg, #4c0519 0%, #9d174d 100%)",
          color: "#ffffff",
          borderRadius: "20px",
          padding: "16px",
          boxShadow: "0 12px 28px rgba(76, 5, 25, 0.25)",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
          <div style={{ fontWeight: 900, fontSize: "15px" }}>
            👑 سالن زیبایی بتی سا — CIP ★★★★★ (سعادت‌آباد)
          </div>
          <span style={{ background: "#fde047", color: "#422006", padding: "3px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: "bold" }}>
            سئو و GEO 24/7 فعال
          </span>
        </div>
        <div style={{ fontSize: "12px", color: "#fce7f3", marginTop: "8px", lineHeight: 1.7 }}>
          ثابت در جایگاه اول CIP • تعداد سالن‌های لیست‌شده: <strong>{salonsCount}</strong> • تعداد کلینیک‌های زیبایی: <strong>{clinicsCount}</strong>
        </div>
      </section>

      {/* گالری نمونه کار در کنار سالن‌ها و کلینیک‌ها + ثبت نمونه کار */}
      <section
        style={{
          background: "#ffffff",
          border: "1px solid #fbcfe8",
          borderRadius: "20px",
          padding: "16px",
          boxShadow: "0 8px 20px rgba(15, 23, 42, 0.05)",
        }}
      >
        <div style={{ fontWeight: 800, fontSize: "14.5px", color: "#831843", marginBottom: "6px" }}>
          🖼️ ویترین نمونه کار سالن‌ها و کلینیک‌های زیبایی + ثبت گالری عکس
        </div>
        <div style={{ fontSize: "11.5px", color: "#475569", marginBottom: "10px" }}>
          هر سالن یا کلینیک می‌تواند نمونه کار خودش را اضافه کند تا در کنار معرفی مرکز دیده شود
        </div>

        {/* فیلتر نوع و سطح */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "12px" }}>
          {(["همه", "سالن زیبایی", "کلینیک زیبایی"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilterKind(k)}
              style={{
                padding: "5px 11px",
                borderRadius: "999px",
                border: "1px solid #f472b6",
                background: filterKind === k ? "#db2777" : "#fdf2f8",
                color: filterKind === k ? "#ffffff" : "#831843",
                fontSize: "11px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              {k}
            </button>
          ))}
          {(["همه", "CIP", "VIP", "عمومی"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterTier(t)}
              style={{
                padding: "5px 11px",
                borderRadius: "999px",
                border: "1px solid #cbd5e1",
                background: filterTier === t ? "#0f172a" : "#f8fafc",
                color: filterTier === t ? "#ffffff" : "#334155",
                fontSize: "11px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              دسته {t}
            </button>
          ))}
        </div>

        {/* فرم ثبت نمونه کار جدید */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "8px", marginBottom: "8px" }}>
          <input
            type="text"
            placeholder="نام سالن یا کلینیک"
            value={newCenter}
            onChange={(e) => setNewCenter(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <select
            value={newKind}
            onChange={(e) => setNewKind(e.target.value as "سالن زیبایی" | "کلینیک زیبایی")}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          >
            <option value="سالن زیبایی">سالن زیبایی</option>
            <option value="کلینیک زیبایی">کلینیک زیبایی</option>
          </select>
          <select
            value={newTier}
            onChange={(e) => setNewTier(e.target.value as "CIP" | "VIP" | "عمومی")}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          >
            <option value="CIP">پلن CIP (۵ ستاره)</option>
            <option value="VIP">پلن VIP (۴ ستاره)</option>
            <option value="عمومی">عمومی</option>
          </select>
          <input
            type="text"
            placeholder="عنوان نمونه کار (مثلاً بالیاژ، لیزر)"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="لینک عکس نمونه کار"
            value={newImage}
            onChange={(e) => setNewImage(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
        </div>

        <button
          type="button"
          className="btn-pink"
          style={{ padding: "8px 14px", fontSize: "12px" }}
          onClick={async () => {
            const centerVal = newCenter.trim() || "سالن زیبایی جدید";
            const titleVal = newTitle.trim() || "نمونه کار تخصصی";
            const imgVal =
              newImage.trim() ||
              "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80";

            const card: PortfolioCard = {
              id: `card-${Date.now()}`,
              centerName: centerVal,
              kind: newKind,
              tier: newTier,
              stars: newTier === "CIP" ? 5 : newTier === "VIP" ? 4 : 3,
              title: titleVal,
              imageUrl: imgVal,
            };

            setCards((prev) => [card, ...prev]);
            setNewCenter("");
            setNewTitle("");
            setNewImage("");
            setSampleMsg("نمونه کار با موفقیت به گالری کنار مراکز اضافه شد.");

            await fetch("/api/monetization", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                action: "add_portfolio",
                centerName: centerVal,
                title: titleVal,
                category: newKind,
                imageUrl: imgVal,
              }),
            }).catch(() => null);
          }}
        >
          ثبت نمونه کار در گالری
        </button>

        {sampleMsg && (
          <div style={{ marginTop: "6px", fontSize: "11.5px", color: "#0f766e", fontWeight: "bold" }}>
            {sampleMsg}
          </div>
        )}

        {/* کارت‌های نمونه کار کنار سالن‌ها و کلینیک‌ها */}
        <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
          {visibleCards.map((c) => (
            <div
              key={c.id}
              style={{
                border: c.tier === "CIP" ? "2px solid #db2777" : "1px solid #e2e8f0",
                borderRadius: "14px",
                overflow: "hidden",
                background: "#fffafa",
              }}
            >
              <img
                src={c.imageUrl}
                alt={c.title}
                style={{ width: "100%", height: "130px", objectFit: "cover", display: "block" }}
              />
              <div style={{ padding: "10px", fontSize: "11.5px" }}>
                <div style={{ fontWeight: "bold", color: "#1e293b" }}>{c.centerName}</div>
                <div style={{ color: "#be185d", fontSize: "10.5px", marginTop: "2px" }}>
                  {c.kind} • سطح {c.tier} • {"★".repeat(c.stars)}
                </div>
                <div style={{ color: "#475569", marginTop: "4px" }}>{c.title}</div>
                <button
                  type="button"
                  onClick={() => setResCenter(c.centerName)}
                  style={{
                    marginTop: "8px",
                    width: "100%",
                    background: "#db2777",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "8px",
                    padding: "6px",
                    fontSize: "11px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  رزرو وقت این مرکز
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* سیستم رزرواسیون مشتری */}
      <section
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "20px",
          padding: "16px",
        }}
      >
        <div style={{ fontWeight: 800, fontSize: "14px", color: "#0f172a", marginBottom: "8px" }}>
          📅 رزرواسیون مستقیم مشتری از سایت
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "8px", marginBottom: "8px" }}>
          <input
            type="text"
            placeholder="نام مرکز"
            value={resCenter}
            onChange={(e) => setResCenter(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="نام مشتری"
            value={resName}
            onChange={(e) => setResName(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="شماره تماس مشتری"
            value={resPhone}
            onChange={(e) => setResPhone(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="خدمت درخواستی"
            value={resService}
            onChange={(e) => setResService(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
        </div>
        <button
          type="button"
          className="btn-pink"
          style={{ padding: "8px 14px", fontSize: "12px" }}
          onClick={async () => {
            const res = await fetch("/api/monetization", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                action: "create_reservation",
                centerName: resCenter,
                customerName: resName,
                customerPhone: resPhone,
                service: resService,
              }),
            });
            const data = await res.json();
            if (data && data.ok) {
              setResMsg("رزرو ثبت شد و در دیتابیس ارجاع مدیر ذخیره گردید.");
              setResName("");
              setResPhone("");
            } else {
              setResMsg(data?.error || "نام و شماره تماس را وارد کنید.");
            }
          }}
        >
          ثبت رزرو
        </button>
        {resMsg && (
          <div style={{ marginTop: "6px", fontSize: "11.5px", color: "#0f766e", fontWeight: "bold" }}>
            {resMsg}
          </div>
        )}
      </section>

      {/* پنل قفل‌شده مدیر با امنیت PQC */}
      <section
        style={{
          background: "#0f172a",
          color: "#f8fafc",
          borderRadius: "20px",
          padding: "16px",
        }}
      >
        <div style={{ fontWeight: 800, fontSize: "13.5px", color: "#38bdf8", marginBottom: "8px" }}>
          🔐 دیتابیس قفل‌شده مدیر (امنیت ترکیبی PQC)
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <input
            type="password"
            placeholder="کلید مدیر"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            style={{ flex: 1, minWidth: "180px", padding: "8px 10px", borderRadius: "10px", border: "1px solid #475569", background: "#1e293b", color: "#ffffff", fontSize: "12px" }}
          />
          <button
            type="button"
            className="btn-pink"
            style={{ padding: "8px 14px", fontSize: "12px" }}
            onClick={async () => {
              setAdminError("");
              const res = await fetch("/api/monetization", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "admin_unlock", passcode }),
              });
              const data = await res.json();
              if (data && data.ok) {
                setAdminData({
                  securityLayer: data.securityLayer,
                  totalReferredCustomers: data.adminStats.totalReferredCustomers,
                  referralsByCenter: data.adminStats.referralsByCenter,
                  hash: data.encryptedVault.integrityHash,
                });
              } else {
                setAdminError(data?.error || "کلید اشتباه است");
              }
            }}
          >
            باز کردن دیتابیس مدیر
          </button>
        </div>
        {adminError && <div style={{ color: "#fda4af", fontSize: "11.5px", marginTop: "6px" }}>{adminError}</div>}
        {adminData && (
          <div style={{ marginTop: "10px", background: "#1e293b", padding: "10px", borderRadius: "10px", fontSize: "11.5px" }}>
            <div>کل مشتریان ارجاع‌شده: <strong>{adminData.totalReferredCustomers}</strong></div>
            <div style={{ marginTop: "4px" }}>
              {Object.entries(adminData.referralsByCenter).map(([name, cnt]) => (
                <div key={name}>• {name}: <strong>{cnt}</strong> مشتری</div>
              ))}
            </div>
            <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "6px", wordBreak: "break-all" }}>
              Hash: {adminData.hash}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
