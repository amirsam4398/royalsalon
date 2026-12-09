"use client";

import React, { useMemo, useState } from "react";
import { RICH_DIRECTORY_ENTRIES, DirectoryCenter, CenterKind } from "@/modules/salons-22/centers";
import TrendDemandDistributedSection from "./TrendDemandDistributedSection";

interface BookingItem {
  id: string;
  centerName: string;
  centerPhone: string;
  customerName: string;
  customerPhone: string;
  serviceName: string;
  dateTime: string;
}

const ADMIN_NOTIFY_PHONE = "989366681963";

const COMPETITORS_AND_TRENDS = [
  "مقایسه و برتری نسبت به دایرکتوری‌های مشابه مثل بهترین‌ها و سیما وب",
  "پوشش عبارت‌های پرتکرار گوگل ترند: رنگ و لایت مو تهران، کلینیک لیزر تهران، کراتین و احیا، فیشال پوست",
  "هشتگ‌های هدف اینستاگرام: #سالن_زیبایی_تهران #کلینیک_زیبایی #رنگ_لایت #کراتین_مو #لیزر_تهران",
  "موتور محتوا و GEO با تارگت ۱۰۰,۰۰۰ کلمه کلیدواژه‌ای و منطقه‌ای برای دیده‌شدن در موتورهای جستجو و هوش مصنوعی",
];

export default function RoyalEcosystemPanel() {
  const [centers, setCenters] = useState<DirectoryCenter[]>(RICH_DIRECTORY_ENTRIES);
  const [kindFilter, setKindFilter] = useState<"همه" | CenterKind>("همه");
  const [districtFilter, setDistrictFilter] = useState<string>("همه");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 12;

  // فرم ثبت مرکز با گالری تا ۳ عکس اختصاصی
  const [ownerName, setOwnerName] = useState("");
  const [centerKind, setCenterKind] = useState<CenterKind>("سالن زیبایی");
  const [districtLabel, setDistrictLabel] = useState("منطقه ۲ (سعادت‌آباد، شهرک غرب)");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [instagram, setInstagram] = useState("@");
  const [servicesText, setServicesText] = useState("رنگ و مش، کراتین، میکاپ");
  const [img1, setImg1] = useState("");
  const [img2, setImg2] = useState("");
  const [img3, setImg3] = useState("");
  const [lastSubmittedInfo, setLastSubmittedInfo] = useState<{
    name: string;
    phone: string;
    whatsappUrl: string;
    baleUrl: string;
  } | null>(null);
  const [submitError, setSubmitError] = useState("");

  // بخش رزرو آنلاین کاملاً فعال با تلفن اختصاصی هر مرکز
  const [selectedCenterId, setSelectedCenterId] = useState<string>(RICH_DIRECTORY_ENTRIES[0].id);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [serviceChoice, setServiceChoice] = useState("رنگ و لایت تخصصی");
  const [dateTime, setDateTime] = useState("فردا ساعت ۱۶:۰۰");
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [bookingMsg, setBookingMsg] = useState("");

  const salonTotal = useMemo(
    () => centers.filter((c) => (c.kind ?? c.category ?? "سالن زیبایی") === "سالن زیبایی").length,
    [centers]
  );
  const clinicTotal = useMemo(
    () => centers.filter((c) => (c.kind ?? c.category ?? "سالن زیبایی") === "کلینیک زیبایی").length,
    [centers]
  );

  const avgSeo = useMemo(() => {
    const sum = centers.reduce((acc: number, e: DirectoryCenter) => acc + (e.seoScore ?? 85), 0);
    return Math.round(sum / Math.max(1, centers.length));
  }, [centers]);

  const avgGeo = useMemo(() => {
    const sum = centers.reduce((acc: number, e: DirectoryCenter) => acc + (e.geoScore ?? 84), 0);
    return Math.round(sum / Math.max(1, centers.length));
  }, [centers]);

  const districtOptions = useMemo(() => {
    const set = new Set<string>();
    centers.forEach((c) => set.add((c.districtName ?? "تهران")));
    return ["همه", ...Array.from(set)];
  }, [centers]);

  const filteredCenters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return centers
      .filter((c) => {
        const okKind = kindFilter === "همه" || (c.kind ?? c.category ?? "سالن زیبایی") === kindFilter;
        const okDist = districtFilter === "همه" || (c.districtName ?? "تهران") === districtFilter;
        const okQ =
          !q ||
          c.name.toLowerCase().includes(q) ||
          (c.address ?? "تهران").toLowerCase().includes(q) ||
          (c.instagram ?? "@royalsalon_page").toLowerCase().includes(q) ||
          (c.phone ?? "02100000000").toLowerCase().includes(q) ||
          (c.services ?? []).some((s: string) => s.toLowerCase().includes(q));
        return okKind && okDist && okQ;
      })
      .sort((a, b) => {
        if (a.isBetisaFlagship) return -1;
        if (b.isBetisaFlagship) return 1;
        return (b.votes ?? 0) - (a.votes ?? 0);
      });
  }, [centers, kindFilter, districtFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredCenters.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedCenters = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredCenters.slice(start, start + pageSize);
  }, [filteredCenters, safePage]);

  const pageNumbers = useMemo(() => {
    const maxButtons = Math.min(totalPages, 8);
    return Array.from({ length: maxButtons }, (_, idx) => idx + 1);
  }, [totalPages]);

  const richSchema = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "رویال سالن — دایرکتوری ۲۲۰ سالن زیبایی و کلینیک‌های زیبایی و موتور GEO",
      description:
        "پوشش سالن‌های زیبایی و کلینیک‌های زیبایی، مقایسه با رقبا و بهینه‌سازی سئو و GEO بر اساس ترندها و هشتگ‌ها",
      numberOfItems: filteredCenters.length,
      itemListElement: pagedCenters.map((c, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": (c.kind ?? c.category ?? "سالن زیبایی") === "کلینیک زیبایی" ? "MedicalClinic" : "BeautySalon",
          name: c.name,
          telephone: (c.phone ?? "02100000000"),
          address: {
            "@type": "PostalAddress",
            streetAddress: (c.address ?? "تهران"),
            addressLocality: (c.districtName ?? "تهران"),
            addressRegion: "تهران",
            addressCountry: "IR",
          },
          sameAs: `https://instagram.com/${((c.instagram ?? "@royalsalon_page") ?? "@royalsalon_page").replace(/^@/, "")}`,
        },
      })),
    };
  }, [filteredCenters.length, pagedCenters]);

  const handleRegisterCenter = (e: React.FormEvent) => {
    e.preventDefault();
    const gallery = [img1.trim(), img2.trim(), img3.trim()].filter(Boolean).slice(0, 3);

    if (!ownerName.trim() || !phone.trim() || gallery.length === 0) {
      setSubmitError("لطفاً نام مرکز، تلفن اختصاصی مرکز و حداقل یک لینک عکس نمونه کار (تا ۳ عکس) را وارد کنید.");
      return;
    }

    const cleanHandle = instagram.trim().startsWith("@")
      ? instagram.trim()
      : `@${instagram.trim().replace(/^@/, "") || "salon_page"}`;

    const created: DirectoryCenter = {
      id: `custom-${Date.now()}`,
      name: ownerName.trim(),
      kind: centerKind,
      district: 2,
      districtName: districtLabel,
      address: address.trim() || `${districtLabel}، تهران`,
      lat: 35.7824,
      lng: 51.3752,
      phone: phone.trim(),
      instagram: cleanHandle,
      accommodationType: "پولی",
      plan: "VIP",
      stars: 5,
      votes: 1,
      seoScore: 95,
      geoScore: 94,
      services: servicesText
        .split("،")
        .join(",")
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean),
      sampleTitle: `گالری اختصاصی ${ownerName.trim()}`,
      sampleImage: gallery[0],
      galleryImages: gallery,
      verified: true,
      tier: "VIP",
    };

    setCenters((prev) => [created, ...prev]);
    setSelectedCenterId(created.id);
    setPage(1);
    setSubmitError("");

    const notifyText = encodeURIComponent(
      `ثبت آگهی جدید در رویال سالن:\nمرکز: ${created.name} (${created.kind})\nمنطقه: ${created.districtName}\nآدرس: ${created.address}\nتلفن مرکز: ${created.phone}\nاینستاگرام: ${created.instagram}\nتعداد عکس گالری: ${gallery.length}\nعکس‌ها: ${gallery.join(" | ")}`
    );

    setLastSubmittedInfo({
      name: created.name,
      phone: created.phone ?? "02100000000",
      whatsappUrl: `https://wa.me/${ADMIN_NOTIFY_PHONE}?text=${notifyText}`,
      baleUrl: `https://ble.ir/09366681963?text=${notifyText}`,
    });

    setOwnerName("");
    setAddress("");
    setPhone("");
    setImg1("");
    setImg2("");
    setImg3("");
  };

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const target = centers.find((c) => c.id === selectedCenterId) || centers[0];
    if (!customerName.trim() || !customerPhone.trim()) {
      setBookingMsg("نام و شماره موبایل رزروکننده را وارد کنید.");
      return;
    }

    const newBooking: BookingItem = {
      id: `bk-${Date.now()}`,
      centerName: target.name,
      centerPhone: target.phone ?? "02100000000",
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      serviceName: serviceChoice,
      dateTime,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setCustomerName("");
    setCustomerPhone("");
    setBookingMsg(`رزرو شما در «${target.name}» با شماره تماس مستقیم مرکز (${target.phone}) ثبت شد.`);
  };

  return (
    <div style={{ marginTop: "18px", display: "flex", flexDirection: "column", gap: "18px" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(richSchema) }}
      />

      <TrendDemandDistributedSection placement="top" />

      {/* نوار آمار ۲۲۰ سالن + کلینیک‌ها و شاخص SEO/GEO */}
      <div
        style={{
          background: "#0f172a",
          color: "#f8fafc",
          borderRadius: "18px",
          padding: "14px 16px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "10px",
          fontSize: "12px",
        }}
      >
        <div>
          <strong>{salonTotal}</strong> سالن زیبایی + <strong>{clinicTotal}</strong> کلینیک زیبایی
        </div>
        <div>
          میانگین SEO: <strong>{avgSeo}</strong> | میانگین GEO: <strong>{avgGeo}</strong> | تارگت محتوا: <strong>۱۰۰,۰۰۰ کلمه</strong>
        </div>
        <div>
          صفحه <strong>{safePage}</strong> از <strong>{totalPages}</strong>
        </div>
      </div>

      {/* فرم ثبت مرکز + گالری تا ۳ عکس اختصاصی + اطلاع‌رسانی واتساپ/بله با تلفن هر مرکز */}
      <form id="register-center-form"
        onSubmit={handleRegisterCenter}
        style={{
          background: "#ffffff",
          border: "1px solid #f472b6",
          borderRadius: "20px",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <div style={{ fontWeight: 900, fontSize: "14.5px", color: "#831843" }}>
          ثبت سالن یا کلینیک با گالری تا ۳ عکس نمونه کار و نوتیفیکیشن واتساپ / بله
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "8px" }}>
          <input
            type="text"
            placeholder="نام سالن یا کلینیک *"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <select
            value={centerKind}
            onChange={(e) => setCenterKind(e.target.value as CenterKind)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          >
            <option value="سالن زیبایی">سالن زیبایی</option>
            <option value="کلینیک زیبایی">کلینیک زیبایی</option>
          </select>
          <select
            value={districtLabel}
            onChange={(e) => setDistrictLabel(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          >
            {districtOptions
              .filter((d) => d !== "همه")
              .map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
          </select>
          <input
            type="text"
            placeholder="آدرس و لوکیشن دقیق"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="شماره تلفن اختصاصی مرکز *"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="آیدی پیج اینستاگرام (@...)"
            value={instagram}
            onChange={(e) => setInstagram(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="خدمات تخصصی"
            value={servicesText}
            onChange={(e) => setServicesText(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="url"
            placeholder="لینک عکس نمونه کار ۱ *"
            value={img1}
            onChange={(e) => setImg1(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #db2777", fontSize: "12px" }}
          />
          <input
            type="url"
            placeholder="لینک عکس نمونه کار ۲ (اختیاری)"
            value={img2}
            onChange={(e) => setImg2(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="url"
            placeholder="لینک عکس نمونه کار ۳ (اختیاری)"
            value={img3}
            onChange={(e) => setImg3(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            background: "#db2777",
            color: "#ffffff",
            border: "none",
            borderRadius: "12px",
            padding: "10px 16px",
            fontWeight: 800,
            fontSize: "12.5px",
            cursor: "pointer",
            alignSelf: "flex-start",
          }}
        >
          ثبت مرکز با گالری عکس و ساخت نوتیفیکیشن واتساپ / بله
        </button>

        {submitError && (
          <div style={{ fontSize: "12px", color: "#b91c1c", fontWeight: "bold" }}>{submitError}</div>
        )}

        {lastSubmittedInfo && (
          <div
            style={{
              background: "#fdf2f8",
              border: "1px solid #f472b6",
              borderRadius: "14px",
              padding: "12px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
              fontSize: "12px",
            }}
          >
            <div>
              مرکز <strong>{lastSubmittedInfo.name}</strong> با تلفن <strong>{lastSubmittedInfo.phone}</strong> ثبت شد:
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <a
                href={lastSubmittedInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#16a34a",
                  color: "#ffffff",
                  padding: "7px 12px",
                  borderRadius: "9px",
                  textDecoration: "none",
                  fontWeight: "bold",
                }}
              >
                واتساپ (09366681963)
              </a>
              <a
                href={lastSubmittedInfo.baleUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#0284c7",
                  color: "#ffffff",
                  padding: "7px 12px",
                  borderRadius: "9px",
                  textDecoration: "none",
                  fontWeight: "bold",
                }}
              >
                بله (09366681963)
              </a>
            </div>
          </div>
        )}
      </form>

      <TrendDemandDistributedSection placement="booking" />

      {/* بخش رزرو آنلاین کاملاً فعال با تلفن اختصاصی هر مرکز */}
      <form id="direct-booking-form"
        onSubmit={handleCreateBooking}
        style={{
          background: "#ffffff",
          border: "1px solid #cbd5e1",
          borderRadius: "20px",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <div style={{ fontWeight: 900, fontSize: "14.5px", color: "#0f172a" }}>
          رزرو آنلاین نوبت (متصل به شماره تماس مستقیم هر سالن یا کلینیک)
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "8px" }}>
          <select
            value={selectedCenterId}
            onChange={(e) => setSelectedCenterId(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          >
            {centers.slice(0, 80).map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} — تلفن: {(c.phone ?? "02100000000")}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="نام و نام خانوادگی مشتری *"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="شماره تماس مشتری *"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="نوع خدمت"
            value={serviceChoice}
            onChange={(e) => setServiceChoice(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <input
            type="text"
            placeholder="زمان پیشنهادی"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            style={{ padding: "9px 11px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            background: "#0f172a",
            color: "#ffffff",
            border: "none",
            borderRadius: "12px",
            padding: "9px 16px",
            fontWeight: 800,
            fontSize: "12px",
            cursor: "pointer",
            alignSelf: "flex-start",
          }}
        >
          ثبت رزرو نوبت
        </button>

        {bookingMsg && (
          <div style={{ fontSize: "12px", color: "#0f766e", fontWeight: "bold" }}>{bookingMsg}</div>
        )}

        {bookings.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "4px" }}>
            {bookings.map((b) => (
              <div
                key={b.id}
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  padding: "8px 10px",
                  fontSize: "11.5px",
                }}
              >
                رزرو <strong>{b.customerName}</strong> ({b.customerPhone}) در <strong>{b.centerName}</strong> — تلفن مرکز: <strong>{b.centerPhone}</strong> ({b.serviceName} • {b.dateTime})
              </div>
            ))}
          </div>
        )}
      </form>

      {/* لیست سالن‌ها و کلینیک‌ها با گالری تا ۳ عکس + صفحه‌بندی شماره ۱، ۲، ۳ در پایین */}
      <section
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "20px",
          padding: "16px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
          <input
            type="text"
            placeholder="جستجو نام، آدرس، پیج، خدمت یا تلفن..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            style={{ flex: 1, minWidth: "180px", padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          />
          <select
            value={districtFilter}
            onChange={(e) => {
              setDistrictFilter(e.target.value);
              setPage(1);
            }}
            style={{ padding: "8px 10px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "12px" }}
          >
            {districtOptions.map((d) => (
              <option key={d} value={d}>
                {d === "همه" ? "همه مناطق" : d}
              </option>
            ))}
          </select>
          {(["همه", "سالن زیبایی", "کلینیک زیبایی"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setKindFilter(k);
                setPage(1);
              }}
              style={{
                padding: "7px 12px",
                borderRadius: "10px",
                border: "1px solid #db2777",
                background: kindFilter === k ? "#db2777" : "#fdf2f8",
                color: kindFilter === k ? "#ffffff" : "#831843",
                fontWeight: "bold",
                fontSize: "11.5px",
                cursor: "pointer",
              }}
            >
              {k}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(275px, 1fr))", gap: "12px" }}>
          {pagedCenters.map((c) => {
            const cleanHandle = ((c.instagram ?? "@royalsalon_page") ?? "@royalsalon_page").replace(/^@/, "");
            const mapLink = `https://maps.google.com/?q=${c.lat},${c.lng}`;
            const gallery = (c.galleryImages && c.galleryImages.length > 0
              ? c.galleryImages
              : [c.sampleImage || "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"]
            ).slice(0, 3);

            return (
              <div
                key={c.id}
                style={{
                  border: c.isBetisaFlagship ? "2px solid #db2777" : "1px solid #e2e8f0",
                  background: c.isBetisaFlagship ? "#fff1f2" : "#ffffff",
                  borderRadius: "16px",
                  padding: "12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10.5px", fontWeight: "bold", color: "#be185d" }}>
                  <span>{(c.kind ?? c.category ?? "سالن زیبایی")} • {c.plan || "VIP"}</span>
                  <span>{"★".repeat(c.stars ?? 4)} ({c.votes ?? 50})</span>
                </div>

                <div style={{ fontWeight: 800, fontSize: "13.5px", color: "#0f172a" }}>{c.name}</div>
                <div style={{ fontSize: "11px", color: "#334155" }}>آدرس: {(c.address ?? "تهران")}</div>
                <div style={{ fontSize: "11px", color: "#0f766e", fontWeight: "bold" }}>
                  تلفن مرکز: <a href={`tel:${(c.phone ?? "02100000000")}`} style={{ color: "inherit" }}>{(c.phone ?? "02100000000")}</a>
                </div>

                <div style={{ display: "flex", gap: "10px", fontSize: "11px" }}>
                  <a
                    href={`https://instagram.com/${cleanHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#db2777", fontWeight: "bold" }}
                  >
                    پیج: @{cleanHandle}
                  </a>
                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#0284c7", fontWeight: "bold" }}
                  >
                    لوکیشن ({c.lat}, {c.lng})
                  </a>
                </div>

                {/* گالری تا ۳ عکس برای هر سالن و کلینیک */}
                <div style={{ display: "grid", gridTemplateColumns: `repeat(${gallery.length}, 1fr)`, gap: "4px", marginTop: "4px" }}>
                  {gallery.map((photoUrl: string, idx: number) => (
                    <img
                      key={`${c.id}-img-${idx}`}
                      src={photoUrl}
                      alt={`${c.name} تصویر ${idx + 1}`}
                      style={{ width: "100%", height: "78px", objectFit: "cover", borderRadius: "8px" }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* صفحه‌بندی شماره‌دار صفحه ۱، ۲، ۳... در پایین */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "6px",
            marginTop: "16px",
            fontSize: "12px",
          }}
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #cbd5e1", cursor: "pointer" }}
          >
            قبلی
          </button>

          {pageNumbers.map((num) => (
            <button
              key={`page-${num}`}
              type="button"
              onClick={() => setPage(num)}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: "1px solid #db2777",
                background: safePage === num ? "#db2777" : "#ffffff",
                color: safePage === num ? "#ffffff" : "#831843",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              صفحه {num}
            </button>
          ))}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #cbd5e1", cursor: "pointer" }}
          >
            بعدی
          </button>
        </div>
      </section>

      {/* بخش سئو/GEO در برابر رقبا و ترندها/هشتگ‌ها */}
      <section
        style={{
          background: "#0f172a",
          color: "#f8fafc",
          borderRadius: "20px",
          padding: "16px",
          fontSize: "12px",
          lineHeight: 1.8,
        }}
      >
        <div style={{ fontWeight: 900, fontSize: "14px", color: "#38bdf8", marginBottom: "8px" }}>
          موتور سئو، GEO، رقبا و ترند/هشتگ (تارگت ۱۰۰,۰۰۰ کلمه محتوا و کلیدواژه)
        </div>
        <ul style={{ margin: 0, paddingRight: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
          {COMPETITORS_AND_TRENDS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <TrendDemandDistributedSection placement="geo" />
    </div>
  );
}
