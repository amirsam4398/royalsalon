"use client";

import React, { useMemo, useState } from "react";
import TrendDemandDistributedSection from "./TrendDemandDistributedSection";
import { RICH_DIRECTORY_ENTRIES, DirectoryCenter } from "@/modules/salons-22/centers";

export default function RoyalEcosystemPanel() {
  const [entries, setEntries] = useState<DirectoryCenter[]>(RICH_DIRECTORY_ENTRIES);
  const [kindFilter, setKindFilter] = useState<"همه" | "سالن زیبایی" | "کلینیک زیبایی">("همه");
  const [tierFilter, setTierFilter] = useState<"همه" | "CIP" | "VIP" | "عمومی">("همه");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // فرم ثبت آگهی کامل + نمونه کار (مثل بهترین‌ها و بهتر از آن)
  const [adName, setAdName] = useState("");
  const [adKind, setAdKind] = useState<"سالن زیبایی" | "کلینیک زیبایی">("سالن زیبایی");
  const [adTier, setAdTier] = useState<"CIP" | "VIP" | "عمومی">("VIP");
  const [adDistrict, setAdDistrict] = useState("منطقه ۲ (سعادت‌آباد، شهرک غرب)");
  const [adAddress, setAdAddress] = useState("");
  const [adPhone, setAdPhone] = useState("");
  const [adInstagram, setAdInstagram] = useState("");
  const [adServices, setAdServices] = useState("رنگ و مش، کراتین، میکاپ");
  const [adSampleTitle, setAdSampleTitle] = useState("");
  const [adSampleImage, setAdSampleImage] = useState("");
  const [adStatus, setAdStatus] = useState("");

  // رزرو وقت مستقیم
  const [resCenter, setResCenter] = useState(RICH_DIRECTORY_ENTRIES[0].name);
  const [resCustomer, setResCustomer] = useState("");
  const [resPhone, setResPhone] = useState("");
  const [resService, setResService] = useState("مشاوره و رزرو خدمات");
  const [resStatus, setResStatus] = useState("");

  // پنل مدیر PQC
  const [adminKey, setAdminKey] = useState("");
  const [adminReport, setAdminReport] = useState<{
    totalReferredCustomers: number;
    referralsByCenter: Record<string, number>;
    securityLayer: string;
    hash: string;
  } | null>(null);
  const [adminError, setAdminError] = useState("");

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = entries.filter((item) => {
      const okKind = kindFilter === "همه" || item.kind === kindFilter;
      const okTier = tierFilter === "همه" || item?.tier === tierFilter;
      const okSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.districtName.toLowerCase().includes(q) ||
        item.services.some((s: string) => s.toLowerCase().includes(q));
      return okKind && okTier && okSearch;
    });

    // بتی سا CIP پنج ستاره همیشه در جایگاه اول
    return list.sort((a, b) => {
      if (a?.seoGeo247) return -1;
      if (b?.seoGeo247) return 1;
      const rank = { CIP: 3, VIP: 2, عمومی: 1 };
      return rank[b?.tier] - rank[a?.tier] || b?.seoScore ?? 0 - a?.seoScore ?? 0;
    });
  }, [entries, kindFilter, tierFilter, searchQuery]);

  const totalSalons = entries.filter((e) => e.kind === "سالن زیبایی").length;
  const totalClinics = entries.filter((e) => e.kind === "کلینیک زیبایی").length;
  const avgSeo = Math.round(
    entries.reduce((acc, e) => acc + e?.seoScore ?? 0, 0) / Math.max(1, entries.length)
  );
  const avgGeo = Math.round(
    entries.reduce((acc, e) => acc + e?.geoScore ?? 0, 0) / Math.max(1, entries.length)
  );

  return (
    <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "18px" }}>
      {/* نبض سئو فنی و GEO + جایگاه CIP پنج ستاره بتی سا */}
      <section
        style={{
          background: "linear-gradient(135deg, #1e1b4b 0%, #831843 100%)",
          color: "#ffffff",
          borderRadius: "20px",
          padding: "16px",
          boxShadow: "0 14px 28px rgba(30, 27, 75, 0.25)",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
          <div style={{ fontWeight: 900, fontSize: "15px" }}>
            ⚡ نبض سئو فنی و GEO + پرچمدار CIP: سالن زیبایی بتی سا (★★★★★)
          </div>
          <span style={{ background: "#fde047", color: "#422006", padding: "3px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: "bold" }}>
            سئو و GEO 24/7 بتی سا فعال
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px", marginTop: "12px", fontSize: "11.5px" }}>
          <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: "12px", padding: "10px" }}>
            <div>سالن‌های زیبایی</div>
            <div style={{ fontSize: "16px", fontWeight: 900, marginTop: "2px" }}>{totalSalons} مرکز</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: "12px", padding: "10px" }}>
            <div>کلینیک‌های زیبایی</div>
            <div style={{ fontSize: "16px", fontWeight: 900, marginTop: "2px" }}>{totalClinics} کلینیک</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: "12px", padding: "10px" }}>
            <div>میانگین نبض سئو فنی</div>
            <div style={{ fontSize: "16px", fontWeight: 900, marginTop: "2px" }}>{avgSeo} / 100</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: "12px", padding: "10px" }}>
            <div>میانگین شاخص GEO</div>
            <div style={{ fontSize: "16px", fontWeight: 900, marginTop: "2px" }}>{avgGeo} / 100</div>
          </div>
        </div>
      </section>

      {/* ثبت آگهی کامل + نمونه کار (مثل بهترین‌ها و بهتر از آن) */}
      <section
        style={{
          background: "#ffffff",
          border: "1px solid #f472b6",
          borderRadius: "20px",
          padding: "16px",
          boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
        }}
      >
        <div style={{ fontWeight: 900, fontSize: "15px", color: "#831843", marginBottom: "4px" }}>
          ✨ ثبت آگهی سالن و کلینیک زیبایی + گالری نمونه کار (سبک دایرکتوری پیشرفته)
        </div>
        <div style={{ fontSize: "11.5px", color: "#475569", marginBottom: "12px" }}>
          اطلاعات مرکز، خدمات، شماره تماس، پیج و عکس نمونه کار را ثبت کنید تا بلافاصله در فهرست و کنار مراکز نمایش داده شود
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(165px, 1fr))", gap: "8px", marginBottom: "8px" }}>
          <input
            type="text"
            placeholder="نام سالن یا کلینیک *"
            value={adName}
            onChange={(e) => setAdName(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <select
            value={adKind}
            onChange={(e) => setAdKind(e.target.value as "سالن زیبایی" | "کلینیک زیبایی")}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          >
            <option value="سالن زیبایی">سالن زیبایی</option>
            <option value="کلینیک زیبایی">کلینیک زیبایی</option>
          </select>
          <select
            value={adTier}
            onChange={(e) => setAdTier(e.target.value as "CIP" | "VIP" | "عمومی")}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          >
            <option value="CIP">پلن CIP (۵ ستاره)</option>
            <option value="VIP">پلن VIP (۴ ستاره)</option>
            <option value="عمومی">پلن عمومی</option>
          </select>
          <input
            type="text"
            placeholder="منطقه (مثلاً منطقه ۲ سعادت‌آباد)"
            value={adDistrict}
            onChange={(e) => setAdDistrict(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="آدرس دقیق مرکز"
            value={adAddress}
            onChange={(e) => setAdAddress(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="شماره تماس مستقیم"
            value={adPhone}
            onChange={(e) => setAdPhone(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="آیدی اینستاگرام (@...)"
            value={adInstagram}
            onChange={(e) => setAdInstagram(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="خدمات (با کاما جدا کنید)"
            value={adServices}
            onChange={(e) => setAdServices(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="عنوان نمونه کار"
            value={adSampleTitle}
            onChange={(e) => setAdSampleTitle(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="لینک عکس نمونه کار"
            value={adSampleImage}
            onChange={(e) => setAdSampleImage(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
        </div>

        <button
          type="button"
          className="btn-pink"
          style={{ padding: "9px 16px", fontSize: "12px" }}
          onClick={async () => {
            const cleanName = adName.trim();
            if (!cleanName) {
              setAdStatus("لطفاً نام سالن یا کلینیک را وارد کنید.");
              return;
            }
            const starsVal = adTier === "CIP" ? 5 : adTier === "VIP" ? 4 : 3;
            const seoVal = adTier === "CIP" ? 94 : adTier === "VIP" ? 86 : 77;
            const geoVal = adTier === "CIP" ? 92 : adTier === "VIP" ? 84 : 74;
            const imgVal =
              adSampleImage.trim() ||
              (adKind === "کلینیک زیبایی"
                ? "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=80"
                : "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700&q=80");

            const newItem: DirectoryCenter = {
              id: `custom-${Date.now()}`,
              name: cleanName,
              kind: adKind,
              district: 2,
              districtName: adDistrict.trim() || "منطقه ۲ تهران",
              address: adAddress.trim() || "تهران، آدرس ثبت‌شده در آگهی",
              phone: adPhone.trim() || "ثبت در پنل",
              instagram: adInstagram.trim() || "@royalsalon_member",
              services: adServices
                .split("،")
                .join(",")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
              tier: adTier,
              stars: starsVal,
              seoScore: seoVal,
              geoScore: geoVal,
              sampleTitle: adSampleTitle.trim() || "نمونه کار منتخب مرکز",
              sampleImage: imgVal,
            };

            setEntries((prev) => [newItem, ...prev]);
            setAdName("");
            setAdAddress("");
            setAdPhone("");
            setAdInstagram("");
            setAdSampleTitle("");
            setAdSampleImage("");
            setAdStatus("آگهی و نمونه کار با موفقیت در فهرست و گالری ثبت شد.");

            await fetch("/api/monetization", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                action: "register_center",
                name: cleanName,
                kind: adKind,
                plan: adTier,
                districtName: newItem.districtName,
                address: newItem.address,
                phone: newItem.phone,
                instagram: newItem.instagram,
                services: newItem.services,
              }),
            }).catch(() => null);
          }}
        >
          ثبت آگهی و انتشار نمونه کار
        </button>

        {adStatus && (
          <div style={{ marginTop: "8px", fontSize: "11.5px", color: "#0f766e", fontWeight: "bold" }}>
            {adStatus}
          </div>
        )}
      </section>

      {/* فیلترها + نمایش سالن‌ها و کلینیک‌ها همراه با نمونه کار در کنار هر مرکز */}
      <section
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "20px",
          padding: "16px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "12px", alignItems: "center" }}>
          <input
            type="text"
            placeholder="جستجو بر اساس نام، منطقه یا خدمت..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ flex: 1, minWidth: "200px", padding: "8px 12px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          {(["همه", "سالن زیبایی", "کلینیک زیبایی"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKindFilter(k)}
              style={{
                padding: "6px 12px",
                borderRadius: "999px",
                border: "1px solid #f472b6",
                background: kindFilter === k ? "#db2777" : "#fdf2f8",
                color: kindFilter === k ? "#ffffff" : "#831843",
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
              onClick={() => setTierFilter(t)}
              style={{
                padding: "6px 12px",
                borderRadius: "999px",
                border: "1px solid #cbd5e1",
                background: tierFilter === t ? "#0f172a" : "#f8fafc",
                color: tierFilter === t ? "#ffffff" : "#334155",
                fontSize: "11px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "14px" }}>
          {filteredEntries.map((item) => (
            <div
              key={item.id}
              style={{
                border: item?.seoGeo247 ? "2px solid #db2777" : "1px solid #e2e8f0",
                borderRadius: "16px",
                padding: "12px",
                background: item?.seoGeo247 ? "#fff1f2" : "#ffffff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "10px",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                  <span style={{ fontSize: "10.5px", fontWeight: "bold", color: "#be185d" }}>
                    {item.kind} • {item?.tier} • {"★".repeat((item.stars ?? 4))}
                  </span>
                  <span style={{ fontSize: "10px", background: "#f1f5f9", color: "#0f172a", padding: "2px 8px", borderRadius: "999px" }}>
                    SEO {item?.seoScore ?? 0} | GEO {item?.geoScore ?? 0}
                  </span>
                </div>

                <div style={{ fontWeight: 800, fontSize: "13.5px", color: "#0f172a" }}>{item.name}</div>
                <div style={{ fontSize: "11px", color: "#475569", marginTop: "3px" }}>
                  📍 {item.districtName} — {item.address}
                </div>
                <div style={{ fontSize: "11px", color: "#334155", marginTop: "2px" }}>
                  📞 {item.phone} | 📸 {item.instagram}
                </div>

                {/* نمونه کار در کنار/درون کارت مرکز */}
                <div style={{ marginTop: "8px", borderRadius: "12px", overflow: "hidden", border: "1px solid #fbcfe8", background: "#ffffff" }}>
                  <img
                    src={item.sampleImage}
                    alt={item.sampleTitle}
                    style={{ width: "100%", height: "135px", objectFit: "cover", display: "block" }}
                  />
                  <div style={{ padding: "6px 8px", fontSize: "11px", fontWeight: "bold", color: "#831843" }}>
                    نمونه کار: {item.sampleTitle}
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "8px" }}>
                  {item.services.map((srv: string) => (
                    <span
                      key={srv}
                      style={{ fontSize: "10px", background: "#fdf2f8", color: "#9d174d", padding: "2px 7px", borderRadius: "8px" }}
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setResCenter(item.name);
                  setResStatus(`مرکز «${item.name}» برای رزرو انتخاب شد.`);
                }}
                style={{
                  width: "100%",
                  background: "#db2777",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "7px",
                  fontSize: "11.5px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                رزرو وقت از این مرکز
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* رزرواسیون مشتری و ثبت ارجاع در دیتابیس */}
      <section
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "20px",
          padding: "16px",
        }}
      >
        <div style={{ fontWeight: 800, fontSize: "14px", color: "#0f172a", marginBottom: "8px" }}>
          📅 سیستم رزرواسیون مستقیم مشتری
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "8px", marginBottom: "8px" }}>
          <input
            type="text"
            placeholder="نام سالن یا کلینیک"
            value={resCenter}
            onChange={(e) => setResCenter(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="نام مشتری"
            value={resCustomer}
            onChange={(e) => setResCustomer(e.target.value)}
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
                customerName: resCustomer,
                customerPhone: resPhone,
                service: resService,
              }),
            });
            const data = await res.json();
            if (data && data.ok) {
              setResStatus("رزرو با موفقیت ثبت شد و به عنوان مشتری ارجاع‌شده در دیتابیس مدیر ذخیره گردید.");
              setResCustomer("");
              setResPhone("");
            } else {
              setResStatus(data?.error || "نام و شماره تماس مشتری را وارد کنید.");
            }
          }}
        >
          ثبت رزرو
        </button>
        {resStatus && (
          <div style={{ marginTop: "6px", fontSize: "11.5px", color: "#0f766e", fontWeight: "bold" }}>
            {resStatus}
          </div>
        )}
      </section>

      {/* پنل قفل‌شده مدیر با امنیت ترکیبی PQC */}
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
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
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
                body: JSON.stringify({ action: "admin_unlock", passcode: adminKey }),
              });
              const data = await res.json();
              if (data && data.ok) {
                setAdminReport({
                  totalReferredCustomers: data.adminStats.totalReferredCustomers,
                  referralsByCenter: data.adminStats.referralsByCenter,
                  securityLayer: data.securityLayer,
                  hash: data.encryptedVault.integrityHash,
                });
              } else {
                setAdminError(data?.error || "کلید نامعتبر است");
              }
            }}
          >
            بازگشایی دیتابیس مدیر
          </button>
        </div>
        {adminError && <div style={{ color: "#fda4af", fontSize: "11.5px", marginTop: "6px" }}>{adminError}</div>}
        {adminReport && (
          <div style={{ marginTop: "10px", background: "#1e293b", padding: "10px", borderRadius: "10px", fontSize: "11.5px" }}>
            <div>کل مشتریان ارجاع‌شده: <strong>{adminReport.totalReferredCustomers}</strong></div>
            <div style={{ marginTop: "4px" }}>
              {Object.entries(adminReport.referralsByCenter).map(([cName, cnt]) => (
                <div key={cName}>• {cName}: <strong>{cnt}</strong> مشتری</div>
              ))}
            </div>
            <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "6px", wordBreak: "break-all" }}>
              {adminReport.securityLayer} | Hash: {adminReport.hash}
            </div>
          </div>
        )}
      </section>
      <TrendDemandDistributedSection placement="geo" />
    </div>
  );
}
