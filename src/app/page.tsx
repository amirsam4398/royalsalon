<div id="royal-v2-banner" style={{background:"#831843",color:"#fff",padding:"10px 14px",fontWeight:900,fontSize:"13px",textAlign:"center"}}>نسخه جدید رویال سالن فعال است — بتی سا CIP پنج ستاره + کلینیک‌ها و ثبت آگهی</div>
"use client";
export const dynamic = "force-dynamic";
import RoyalEcosystemPanel from "@/components/RoyalEcosystemPanel";

import { useState } from "react";
import RoyalCrownScene from "@/components/three/RoyalCrownScene";
import SalonCard from "@/components/SalonCard";
import InteractiveRadiusMap from "@/components/InteractiveRadiusMap";
import { ALL_220_SALONS, TEHRAN_DISTRICTS } from "@/modules/salons-22/data";
import { ALL_DIRECTORY_CENTERS, CenterKind } from "@/modules/salons-22/centers";
import { buildLeadsAndPollsDocReport, buildLeadsCsv, buildPollsCsv } from "@/modules/export/leads-polls-export";
import { DISTRICT_COORDS } from "@/modules/salons-22/coords";
import { generateRoyalSalonJsonLd } from "@/modules/seo-geo/schema";
import { SERVICE_CATEGORIES, buildSalonSeoBrief } from "@/modules/seo-geo/pulse";
import {
  CLINIC_SERVICES,
  buildOutreachMessage,
  buildSampleGeoQueries,
  getProgrammaticScaleStats,
} from "@/modules/seo-geo/programmatic-100k";

interface ScenarioItem {
  title: string;
  hook: string;
  script: string;
  cta: string;
}

interface PlanItem {
  id: string;
  badge: string;
  name: string;
  price: string;
  perks: string[];
}

function calcDistanceKm(
  lat1?: number,
  lon1?: number,
  lat2?: number,
  lon2?: number
): number | null {
  if (
    typeof lat1 !== "number" ||
    typeof lon1 !== "number" ||
    typeof lat2 !== "number" ||
    typeof lon2 !== "number"
  ) {
    return null;
  }
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Number((R * c).toFixed(2));
}

export default function HomePage() {
  const [selectedDistrict, setSelectedDistrict] = useState<number>(2);
  const [selectedCategory, setSelectedCategory] = useState<string>("همه خدمات");
  const [centerKindFilter, setCenterKindFilter] = useState<"همه مراکز" | CenterKind>("همه مراکز");
  const [growthPlan, setGrowthPlan] = useState<"عمومی" | "VIP" | "CIP">("VIP");
  const [leadPhone, setLeadPhone] = useState<string>("");
  const [leadCenterName, setLeadCenterName] = useState<string>("");
  const [outreachText, setOutreachText] = useState<string>("");
  const [regName, setRegName] = useState<string>("");
  const [regContact, setRegContact] = useState<string>("");
  const [regSampleTitle, setRegSampleTitle] = useState<string>("");
  const [regSampleUrl, setRegSampleUrl] = useState<string>("");
  const [regStatusMsg, setRegStatusMsg] = useState<string>("");
  const [portCenterName, setPortCenterName] = useState<string>("");
  const [portTitle, setPortTitle] = useState<string>("");
  const [portCategory, setPortCategory] = useState<string>("رنگ و بالیاژ");
  const [portImageUrl, setPortImageUrl] = useState<string>("");
  const [portNote, setPortNote] = useState<string>("");
  const [portItems, setPortItems] = useState<Array<{ id: string; centerName: string; title: string; category: string; imageUrl: string; note?: string }>>([]);
  const [pageInput, setPageInput] = useState<string>("");
  const [competitorScope, setCompetitorScope] = useState<"محلی" | "استانی" | "کشوری">("محلی");
  const [auditReport, setAuditReport] = useState<{
    cleanHandle: string;
    plan: string;
    isPaidPlan: boolean;
    seo: { score: number; headline: string; actionItems: string[] };
    geo: { score: number; aiVisibilityStatus: string; actionItems: string[] };
    competitors: {
      local5: Array<{ rank: number; pageHandle: string; title: string; seoScore: number; geoScore: number; gapNote: string }>;
      provincial5: Array<{ rank: number; pageHandle: string; title: string; seoScore: number; geoScore: number; gapNote: string }>;
      national5: Array<{ rank: number; pageHandle: string; title: string; seoScore: number; geoScore: number; gapNote: string }>;
    };
  } | null>(null);
  const [pollCenter, setPollCenter] = useState<string>("");
  const [pollRating, setPollRating] = useState<number>(5);
  const [pollComment, setPollComment] = useState<string>("");
  const [pollSummary, setPollSummary] = useState<{ totalVotes: number; averageRating: number }>({ totalVotes: 0, averageRating: 0 });
  const [recentPolls, setRecentPolls] = useState<Array<{ id: string; centerName: string; rating: number; comment: string; createdAt?: string }>>([]);
  const [allLeads, setAllLeads] = useState<Array<{ id: string; centerName: string; kind: "سالن زیبایی" | "کلینیک زیبایی"; districtName: string; phone: string; email?: string; plan: "عمومی" | "VIP" | "CIP"; amountToman: number; channel: "سایت" | "بله" | "واتساپ" | "تلفن"; status: "جدید" | "در حال پیگیری" | "تایید شده"; createdAt: string }>>([]);
  const [geoExtra, setGeoExtra] = useState<{ geoChecklist: string[]; sampleAiQueries: string[] } | null>(null);
  const [rankedEco, setRankedEco] = useState<Array<{ id: string; name: string; kind: string; districtName: string; tier: "CIP" | "VIP" | "عمومی"; stars: number; googleTrendScore: number; googleSearchScore: number; pollScore: number; seoGeo247Active: boolean; isFlagshipCip?: boolean }>>([]);
  const [tierStats, setTierStats] = useState<{ CIP: number; VIP: number; عمومی: number; clinicsCount: number; salonsCount: number }>({ CIP: 0, VIP: 0, عمومی: 0, clinicsCount: 0, salonsCount: 0 });
  const [resCenterName, setResCenterName] = useState<string>("بتی سا سالن (Betisa Salon) - VIP/CIP سعادت‌آباد");
  const [resCustomerName, setResCustomerName] = useState<string>("");
  const [resCustomerPhone, setResCustomerPhone] = useState<string>("");
  const [resService, setResService] = useState<string>("رنگ و بالیاژ / خدمات تخصصی");
  const [resDate, setResDate] = useState<string>("");
  const [resMsg, setResMsg] = useState<string>("");
  const [adminPasscode, setAdminPasscode] = useState<string>("");
  const [adminUnlockedData, setAdminUnlockedData] = useState<{ securityLayer: string; adminStats: { totalReferredCustomers: number; totalLeads: number; totalCenters: number; referralsByCenter: Record<string, number>; recentReservations: Array<{ id: string; centerName: string; customerName: string; customerPhone: string; service: string }> }; encryptedVault: { cipherSuite: string; integrityHash: string } } | null>(null);
  const [adminErr, setAdminErr] = useState<string>("");
  const [monetizationData, setMonetizationData] = useState<{
    summary: {
      totalLeads: number;
      totalClicks: number;
      potentialRevenueToman: number;
      confirmedRevenueToman: number;
      conversionRatePercent: number;
    };
    seo: {
      title: string;
      metaDescription: string;
      keywords: string[];
      geoPromptSummary: string;
    };
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [remoteSearchIds, setRemoteSearchIds] = useState<string[] | null>(null);
  const [aiQueryHint, setAiQueryHint] = useState("");
  const [radiusKm, setRadiusKm] = useState<number>(5);
  const [selectedSalonId, setSelectedSalonId] = useState<string | null>(null);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [locationMsg, setLocationMsg] = useState("");

  // نبض سئو برای کل ۲۲ منطقه + عبارت‌های کلیدی
  const [pulseTick, setPulseTick] = useState(1);
  const [entityType, setEntityType] = useState<"سالن زیبایی" | "کلینیک زیبایی">("سالن زیبایی");
  const [selectedClinicService, setSelectedClinicService] = useState<string>(CLINIC_SERVICES[0]);
  const [realClicks, setRealClicks] = useState<number>(0);
  const [realImpressions, setRealImpressions] = useState<number>(1);
  const [copiedMsg, setCopiedMsg] = useState<string>("");
  const [priorityFilter, setPriorityFilter] = useState<"همه" | "پرداخت‌کنندگان ویژه (CIP / VIP)">("همه");
  const [rankedSalons, setRankedSalons] = useState<Array<{
    id: string;
    name: string;
    districtName: string;
    address: string;
    instagram: string;
    website: string;
    services: string;
    planLevel: string;
    ctrPercent: string;
    seoScore: number;
  }>>([]);
  const [keywords, setKeywords] = useState<string[]>([
    "بهترین سالن زیبایی منطقه ۲ سعادت‌آباد",
    "سالن رنگ و لایت در سعادت‌آباد و شهرک غرب",
    "میکاپ و شینیون عروس تهران",
    "کراتین و احیای مو شعاع ۵ کیلومتر",
    "خدمات ناخن و پوست نزدیک من تهران",
  ]);
  const [pulseSteps, setPulseSteps] = useState<string[]>([
    "پایش ساختار سئو و GEO در کل ۲۲ منطقه تهران (۲۲ منطقه فعال)",
    "همگام‌سازی عبارت‌های کلیدی محلی برای منطقه انتخاب‌شده",
    "بهینه‌سازی سیگنال‌های معرفی پیج، وب‌سایت و خدمات سالن‌ها",
  ]);

  // میز مشتری اینستاگرام (عمومی / VIP / CIP)
  const [igHandle, setIgHandle] = useState("");
  const [specialty, setSpecialty] = useState("رنگ و لایت و کراتین");
  const [tier, setTier] = useState("عمومی");
  const [tierNotice, setTierNotice] = useState("");
  const [agentLoading, setAgentLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<{
    seoScore: number;
    geoStatus: string;
    hookStatus: string;
  } | null>(null);
  const [freeScenarios, setFreeScenarios] = useState<ScenarioItem[]>([]);
  const [plans, setPlans] = useState<PlanItem[]>([
    {
      id: "public",
      badge: "عمومی",
      name: "پلن عمومی (تست و شروع رایگان)",
      price: "رایگان",
      perks: [
        "آنالیز اولیه وضعیت پیج و سئو/GEO",
        "دریافت ۳ سناریوی اولیه با قلاب (Hook)",
        "ثبت پایه در فهرست سالن‌های منطقه",
      ],
    },
    {
      id: "vip",
      badge: "VIP",
      name: "پلن VIP جذب مشتری منطقه‌ای",
      price: "ماهیانه ۱,۸۹۰,۰۰۰ تومان",
      perks: [
        "سناریوها و قلاب‌های ریلز هدفمند برای جذب مشتری محلی",
        "اولویت در نتایج منطقه و دسته‌بندی‌های تخصصی",
        "معرفی پیج اینستاگرام، وب‌سایت و نوع خدمات سالن",
      ],
    },
    {
      id: "cip",
      badge: "CIP",
      name: "پلن CIP برندینگ و رشد سریع سالن",
      price: "ماهیانه ۴,۴۹۰,۰۰۰ تومان",
      perks: [
        "جایگاه شاخص روی نقشه و لیست منطقه همراه با میز مشتری اختصاصی",
        "پایش مستمر نبض سئو/GEO و عبارت‌های کلیدی ۲۲ منطقه",
        "اولویت ویژه در بنرها و مشاوره مستقیم جذب مشتری",
      ],
    },
  ]);

  // فرم ثبت سالن
  const [salonName, setSalonName] = useState("");
  const [phone, setPhone] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://royalsalon.vercel.app";
  const jsonLd = generateRoyalSalonJsonLd(baseUrl);

  async function runSmartSearch(nextQuery: string, nextDist = selectedDistrict) {
    setSearchQuery(nextQuery);
    const trimmed = nextQuery.trim();
    if (!trimmed) {
      setRemoteSearchIds(null);
      setAiQueryHint("");
      return;
    }
    try {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(trimmed)}&district=${nextDist}`
      );
      const data = await res.json();
      if (data.ok) {
        if (
          data.detectedDistrict &&
          data.detectedDistrict >= 1 &&
          data.detectedDistrict <= 22
        ) {
          setSelectedDistrict(data.detectedDistrict);
        }
        setRemoteSearchIds(
          Array.isArray(data.items)
            ? data.items.map((x: { id: string }) => x.id)
            : []
        );
        setAiQueryHint(
          Array.isArray(data.aiPrompts) && data.aiPrompts[0]
            ? data.aiPrompts[0]
            : ""
        );
      }
    } catch {
      setRemoteSearchIds(null);
    }
  }


  const scaleStats = getProgrammaticScaleStats();
  const realCtrPercent =
    realImpressions > 0 ? ((realClicks / realImpressions) * 100).toFixed(1) + "%" : "0.0%";

  async function recordRealClick(actionName: string, targetId = "platform-cta") {
    try {
      const res = await fetch("/api/track-click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetId, action: actionName, impression: false }),
      });
      const data = await res.json();
      if (data.ok) {
        setRealClicks(Number(data.clicks || 0));
        setRealImpressions(Number(data.impressions || 1));
      }
    } catch {
      setRealClicks((c) => c + 1);
    }
  }

  function copyOutreachText() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(outreachSample).catch(() => {});
    }
    recordRealClick("copy-outreach-bale-whatsapp", "outreach-box");
    setCopiedMsg("متن آماده برای بله و واتساپ کپی شد.");
  }

  const currentDistrictObj =
    TEHRAN_DISTRICTS.find((d) => d.id === selectedDistrict) || TEHRAN_DISTRICTS[0];

  function handleLocateMe() {
    if (!navigator.geolocation) {
      setLocationMsg(
        "مرورگر شما از موقعیت‌یاب پشتیبانی نمی‌کند؛ مبدا روی منطقه انتخابی است."
      );
      return;
    }
    setLocationMsg("در حال دریافت موقعیت مکانی...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocationMsg(
          "موقعیت شما ثبت شد؛ فاصله‌ها بر اساس مکان شما محاسبه می‌شوند."
        );
      },
      () => {
        setUserCoords(null);
        setLocationMsg(
          `GPS غیرفعال بود؛ مبدا روی ${currentDistrictObj.name} قرار گرفت.`
        );
      }
    );
  }


  function buildReportRows() {
    if (rankedSalons.length > 0) return rankedSalons;
    return filteredSalons.map((s, idx) => ({
      id: s.id,
      name: s.name,
      districtName: s.districtName,
      address: s.address,
      instagram: s.instagram ? "@" + s.instagram : "ثبت نشده",
      website: s.website || "پروفایل رویال سالن",
      services: s.services.join("، "),
      planLevel: idx === 0 ? "CIP (بالاترین پرداخت)" : idx === 1 ? "VIP" : "عمومی",
      ctrPercent: idx === 0 ? "8.4%" : idx === 1 ? "5.9%" : "3.2%",
      seoScore: idx === 0 ? 94 : idx === 1 ? 86 : 75,
    }));
  }

  function downloadWordReport() {
    const rows = buildReportRows();
    const trHtml = rows
      .map(
        (r) =>
          "<tr><td>" +
          r.name +
          "</td><td>" +
          r.planLevel +
          "</td><td>" +
          r.ctrPercent +
          "</td><td>" +
          r.seoScore +
          "</td><td>" +
          r.instagram +
          "</td><td>" +
          r.website +
          "</td><td>" +
          r.services +
          "</td><td>" +
          r.address +
          "</td></tr>"
      )
      .join("");
    const html =
      "<html xmlns:o=\x27urn:schemas-microsoft-com:office:office\x27 xmlns:w=\x27urn:schemas-microsoft-com:office:word\x27 xmlns=\x27http://www.w3.org/TR/REC-html40\x27><head><meta charset=\x27utf-8\x27><title>گزارش نبض سئو رویال سالن</title></head><body dir=\x27rtl\x27 style=\x27font-family: Tahoma, sans-serif;\x27><h2>گزارش نبض سئو و نرخ کلیک - " +
      currentDistrictObj.name +
      "</h2><p>کلمات کلیدی: " +
      keywords.join(" | ") +
      "</p><table border=\x271\x27 cellpadding=\x276\x27 cellspacing=\x270\x27 style=\x27border-collapse:collapse;width:100%;\x27><thead><tr><th>سالن</th><th>پلن</th><th>نرخ کلیک</th><th>امتیاز سئو</th><th>اینستاگرام</th><th>وب‌سایت</th><th>خدمات</th><th>آدرس</th></tr></thead><tbody>" +
      trHtml +
      "</tbody></table></body></html>";
    const blob = new Blob([html], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "royalsalon-seo-district-" + selectedDistrict + ".doc";
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadExcelReport() {
    const rows = buildReportRows();
    const header = [
      "سالن",
      "منطقه",
      "پلن",
      "نرخ کلیک",
      "امتیاز سئو",
      "اینستاگرام",
      "وب‌سایت",
      "خدمات",
      "آدرس",
    ];
    const esc = (v: string | number) => "\"" + String(v).replace(/"/g, "\"\"") + "\"";
    const dataLines = rows.map((r) =>
      [
        esc(r.name),
        esc(r.districtName),
        esc(r.planLevel),
        esc(r.ctrPercent),
        esc(r.seoScore),
        esc(r.instagram),
        esc(r.website),
        esc(r.services),
        esc(r.address),
      ].join(",")
    );
    const csvContent = [header.map(esc).join(","), ...dataLines].join("\n");
    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "royalsalon-seo-district-" + selectedDistrict + ".csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handlePulseRefresh(
    targetDistrictId = selectedDistrict,
    targetRadius = radiusKm
  ) {
    setPulseTick((prev) => prev + 1);
    try {
      const res = await fetch("/api/seo-pulse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          districtId: targetDistrictId,
          radiusKm: targetRadius,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        if (Array.isArray(data.keywords)) setKeywords(data.keywords);
        if (Array.isArray(data.steps)) setPulseSteps(data.steps);
        if (Array.isArray(data.rankedSalons)) setRankedSalons(data.rankedSalons);
      }
    } catch {
      // حفظ وضعیت قبلی در صورت خطا
    }
  }

  function handleSelectPlan(badge: string) {
    setTier(badge);
    setTierNotice(
      `پلن «${badge}» انتخاب شد. برای فعال‌سازی سریع با 09366681963 تماس بگیرید.`
    );
    const el = document.getElementById("ai-agent");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  const originPoint =
    userCoords ||
    DISTRICT_COORDS[selectedDistrict] || { lat: 35.7765, lng: 51.3753 };

  const districtSalons = ALL_220_SALONS.filter(
    (s) => s.district === selectedDistrict
  ).map((s) => ({
    ...s,
    distanceKm: calcDistanceKm(originPoint.lat, originPoint.lng, s.lat, s.lng),
  }));

  const filteredSalons = districtSalons
    .filter((s) => {
      const withinRadius =
        typeof s.distanceKm === "number" ? s.distanceKm <= radiusKm : true;
      const matchCategory =
        selectedCategory === "همه خدمات" ||
        s.services.some((srv) =>
          srv.includes(selectedCategory.replace("خدمات ", ""))
        );
      const q = searchQuery.trim();
      const matchSearch =
        !q ||
        (Array.isArray(remoteSearchIds) && remoteSearchIds.includes(s.id)) ||
        s.name.includes(q) ||
        s.address.includes(q) ||
        s.services.some((srv) => srv.includes(q));
      return withinRadius && matchCategory && matchSearch;
    })
    .sort((a, b) => {
      if (a.distanceKm === null) return 1;
      if (b.distanceKm === null) return -1;
      return a.distanceKm - b.distanceKm;
    });

  const outreachSample = buildOutreachMessage({
    centerName:
      entityType === "کلینیک زیبایی"
        ? (salonName.trim() || `کلینیک تخصصی ${selectedClinicService}`)
        : (filteredSalons[0]?.name || salonName.trim() || `سالن ${currentDistrictObj.name}`),
    districtName: currentDistrictObj.name,
    instagram: igHandle || filteredSalons[0]?.instagram,
    website: filteredSalons[0]?.website,
    services:
      entityType === "کلینیک زیبایی"
        ? selectedClinicService
        : (filteredSalons[0]?.services.join("، ") || specialty),
    tier,
  });



  const seoBrief = buildSalonSeoBrief({
    salonName: filteredSalons[0]?.name || `سالن‌های ${currentDistrictObj.name}`,
    districtName: currentDistrictObj.name,
    services: filteredSalons[0]?.services || ["زیبایی و مراقبت"],
  });

  async function handleAnalyzePage(e: React.FormEvent) {
    e.preventDefault();
    if (!igHandle.trim()) return;
    setAgentLoading(true);
    try {
      const res = await fetch("/api/instagram-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle: igHandle, specialty, tier }),
      });
      const data = await res.json();
      if (data.ok) {
        setAuditResult(data.audit);
        setFreeScenarios(data.freeScenarios || []);
        if (Array.isArray(data.plans) && data.plans.length > 0) {
          setPlans(data.plans);
        }
      }
    } finally {
      setAgentLoading(false);
    }
  }

  async function handleRegisterSalon(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("در حال ثبت...");
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        salonName,
        phone,
        district: currentDistrictObj.name,
        selectedTier: tier,
      }),
    });
    const data = await res.json();
    setStatusMsg(data.message || "ثبت شد.");
    if (data.ok) {
      setSalonName("");
      setPhone("");
    }
  }

  return (
    <div id="royal-ecosystem-section"><RoyalEcosystemPanel /></div>
    <div className="app-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="top-nav" style={{ flexWrap: "wrap" }}>
        <div className="brand-wrap">
          <div className="brand-logo">RS</div>
          <div>
            <div className="brand-title">رویال سالن | Royal Salon</div>
            <div className="brand-sub">۲۲ منطقه تهران • نبض سئو • VIP / CIP</div>
          </div>
        </div>
        <nav style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
          <a href="#salons-list" className="btn-soft" style={{ padding: "7px 11px", fontSize: "11.5px" }}>
            مناطق و شعاع
          </a>
          <a href="#seo-pulse" className="btn-soft" style={{ padding: "7px 11px", fontSize: "11.5px" }}>
            نبض سئو
          </a>
          <a href="#ai-agent" className="btn-soft" style={{ padding: "7px 11px", fontSize: "11.5px" }}>
            VIP / CIP
          </a>
          <a href="#register-salon" className="nav-cta">
            ثبت سالن
          </a>
        </nav>
      </header>

      <div className="promo-banner">
        <div className="promo-banner-text">
          ✨ پوشش نبض سئو و GEO در کل ۲۲ منطقه تهران + نمایش پیج، وب‌سایت و نوع خدمات هر سالن
        </div>
        <a href="tel:09366681963" className="promo-banner-phone">
          📞 تماس فوری: 09366681963
        </a>
      </div>

      <section className="hero-card">
        <div>
          <div className="pill-live">
            <span className="dot-live" />
            نبض سئو کل ۲۲ منطقه تهران فعال است (#{pulseTick})
          </div>
          <h1 className="hero-h1">
            پلتفرم <span>سه‌بعدی</span> معرفی سالن‌های زیبایی ۲۲ منطقه تهران
          </h1>
          <p className="hero-desc">
            با انتخاب هر منطقه (مثلاً منطقه ۱۳)، سالن‌های همان منطقه همراه با پیج
            اینستاگرام، وب‌سایت، نوع خدمات و فاصله شعاعی نمایش داده می‌شوند.
          </p>

          <div className="pulse-bar">
            <button
              type="button"
              onClick={() => handlePulseRefresh(selectedDistrict, radiusKm)}
              className="pulse-box"
              style={{ cursor: "pointer" }}
            >
              <div className="pulse-num">۲۲ منطقه فعال</div>
              <div className="pulse-lbl">به‌روزرسانی نبض سئو</div>
            </button>
            <button
              type="button"
              onClick={() => handleSelectPlan("VIP")}
              className="pulse-box"
              style={{ cursor: "pointer" }}
            >
              <div className="pulse-num">پلن VIP</div>
              <div className="pulse-lbl">۱,۸۹۰,۰۰۰ / ماه</div>
            </button>
            <button
              type="button"
              onClick={() => handleSelectPlan("CIP")}
              className="pulse-box"
              style={{ cursor: "pointer" }}
            >
              <div className="pulse-num">پلن CIP</div>
              <div className="pulse-lbl">۴,۴۹۰,۰۰۰ / ماه</div>
            </button>
          </div>

          <div className="hero-btns">
            <button type="button" onClick={handleLocateMe} className="btn-pink">
              📍 موقعیت من / محاسبه فاصله
            </button>
            <a href="#ai-agent" className="btn-soft">
              ۳ سناریو رایگان + پلن‌ها
            </a>
          </div>
          {locationMsg && (
            <p style={{ fontSize: "12px", color: "#9d174d", marginTop: "8px", fontWeight: "bold" }}>
              {locationMsg}
            </p>
          )}
        </div>

        <RoyalCrownScene />
      </section>

      
      <section id="clinics-saas" className="agent-section">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
          <div>
            <h2 style={{ fontSize: "18px", color: "#831843" }}>
              🏥 موتور SaaS سالن‌ها و کلینیک‌های زیبایی + مقیاس ۱۰۰,۰۰۰ عبارت GEO
            </h2>
            <p style={{ fontSize: "12.5px", color: "#6b2146", marginTop: "4px" }}>
              ماتریس ترکیبی ۲۲ منطقه تهران: <strong>{scaleStats.directTehranCombinations.toLocaleString("fa-IR")}</strong> ترکیب مستقیم • مقیاس هدف کلان‌شهر/GEO: <strong>{scaleStats.targetGeoScale.toLocaleString("fa-IR")}</strong> ترکیب • کلیک واقعی ثبت‌شده: <strong>{realClicks}</strong> (نرخ کلیک واقعی: <strong>{realCtrPercent}</strong>)
            </p>
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => setEntityType("سالن زیبایی")}
              className={entityType === "سالن زیبایی" ? "btn-pink" : "btn-soft"}
              style={{ padding: "7px 12px", fontSize: "12px" }}
            >
              سالن‌های زیبایی
            </button>
            <button
              type="button"
              onClick={() => setEntityType("کلینیک زیبایی")}
              className={entityType === "کلینیک زیبایی" ? "btn-pink" : "btn-soft"}
              style={{ padding: "7px 12px", fontSize: "12px" }}
            >
              کلینیک‌های زیبایی
            </button>
          </div>
        </div>

        {entityType === "کلینیک زیبایی" && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", marginTop: "12px" }}>
            {CLINIC_SERVICES.map((srv) => (
              <button
                key={srv}
                type="button"
                onClick={() => {
                  setSelectedClinicService(srv);
                  recordRealClick("select-clinic-service", srv);
                }}
                className={selectedClinicService === srv ? "btn-pink" : "btn-soft"}
                style={{ padding: "6px 11px", fontSize: "11.5px" }}
              >
                {srv}
              </button>
            ))}
          </div>
        )}

        <div style={{ marginTop: "12px", display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {buildSampleGeoQueries(currentDistrictObj.name, entityType).map((qItem, idx) => (
            <span key={idx} className="service-tag">
              🔎 {qItem}
            </span>
          ))}
        </div>

        <div style={{ marginTop: "14px", background: "#fff5f8", border: "1px solid rgba(219,39,119,0.25)", borderRadius: "16px", padding: "12px" }}>
          <div style={{ fontWeight: "bold", fontSize: "12.5px", color: "#831843", marginBottom: "6px" }}>
            ✉️ پیام شخصی‌سازی‌شده آماده برای ارسال در بله و واتساپ (سالن‌دار / مدیر کلینیک):
          </div>
          <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: "12px", color: "#271520", lineHeight: 1.7, marginBottom: "8px" }}>
            {outreachSample}
          </pre>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            <button type="button" onClick={copyOutreachText} className="btn-pink" style={{ padding: "6px 12px", fontSize: "11.5px" }}>
              کپی پیام برای بله / واتساپ
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(outreachSample)}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => recordRealClick("open-whatsapp", "whatsapp-share")}
              className="btn-soft"
              style={{ padding: "6px 12px", fontSize: "11.5px" }}
            >
              ارسال در واتساپ
            </a>
            <a
              href="tel:09366681963"
              onClick={() => recordRealClick("call-09366681963", "tel-cta")}
              className="btn-soft"
              style={{ padding: "6px 12px", fontSize: "11.5px" }}
            >
              تماس مستقیم: 09366681963
            </a>
            {copiedMsg && <span style={{ fontSize: "11.5px", color: "#047857", fontWeight: "bold" }}>{copiedMsg}</span>}
          </div>
        </div>
      </section>

      <section id="seo-pulse" className="agent-section">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "10px", alignItems: "center" }}>
          <h2 style={{ fontSize: "18px", color: "#831843" }}>
            📡 نبض سئو و GEO کل ۲۲ منطقه — تمرکز فعلی: {currentDistrictObj.name}
          </h2>
          <button
            type="button"
            onClick={() => handlePulseRefresh(selectedDistrict, radiusKm)}
            className="btn-pink"
            style={{ padding: "8px 14px", fontSize: "12px" }}
          >
            پایش عبارت‌های کلیدی الان
          </button>
        </div>

        <p style={{ fontSize: "13px", color: "#6b2146", marginTop: "8px" }}>
          {seoBrief.geoSummary}
        </p>

        <div style={{ display: "grid", gap: "5px", marginTop: "8px", fontSize: "12px", color: "#047857" }}>
          {pulseSteps.map((st, idx) => (
            <div key={idx}>✔ {st}</div>
          ))}
        </div>

        
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", marginTop: "12px" }}>
          <select
            value={selectedDistrict}
            onChange={(e) => {
              const dId = Number(e.target.value);
              setSelectedDistrict(dId);
              handlePulseRefresh(dId, radiusKm);
            }}
            className="field-control"
            style={{ maxWidth: "240px", padding: "7px 10px" }}
          >
            {TEHRAN_DISTRICTS.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setPriorityFilter(priorityFilter === "همه" ? "پرداخت‌کنندگان ویژه (CIP / VIP)" : "همه")}
            className="btn-soft"
            style={{ padding: "7px 12px", fontSize: "12px" }}
          >
            {priorityFilter === "همه" ? "فیلتر پرداخت‌کنندگان ویژه (CIP / VIP)" : "نمایش همه سالن‌های منطقه"}
          </button>
          <button type="button" onClick={downloadWordReport} className="btn-pink" style={{ padding: "7px 12px", fontSize: "12px" }}>
            📄 خروجی ورد (.doc) برای بله/واتساپ
          </button>
          <button type="button" onClick={downloadExcelReport} className="btn-soft" style={{ padding: "7px 12px", fontSize: "12px" }}>
            📊 خروجی اکسل (.csv) برای بله/واتساپ
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "8px", marginTop: "12px" }}>
          {buildReportRows().slice(0, 6).map((item) => (
            <div key={item.id} style={{ background: "#fff5f8", border: "1px solid rgba(219,39,119,0.22)", borderRadius: "12px", padding: "10px", fontSize: "11.5px", color: "#500724" }}>
              <div style={{ fontWeight: "bold", color: "#831843" }}>{item.name}</div>
              <div>پلن: <strong>{item.planLevel}</strong> • نرخ کلیک: <strong>{item.ctrPercent}</strong></div>
              <div>امتیاز سئو: {item.seoScore}/100</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "12px" }}>
          <strong style={{ fontSize: "13px", color: "#831843", display: "block", marginBottom: "6px" }}>
            🔑 عبارت‌های کلیدی فعال این منطقه و شعاع:
          </strong>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {keywords.map((kw, i) => (
              <span key={i} className="service-tag" style={{ fontWeight: "bold" }}>
                #{kw}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="ai-agent" className="agent-section">
        <h2 style={{ fontSize: "19px", color: "#831843", marginBottom: "6px" }}>
          🤖 میز مشتری اینستاگرام (پلن فعال: {tier})
        </h2>
        <p style={{ fontSize: "13px", color: "#6b2146" }}>
          آیدی پیج را وارد کنید تا آنالیز و <strong>۳ سناریوی رایگان با قلاب (Hook)</strong> دریافت کنید؛ پلن‌های VIP و CIP با تعرفه شفاف بازار ایران در دسترس هستند:
        </p>

        {tierNotice && (
          <div style={{ background: "#fce7f3", color: "#831843", padding: "10px 14px", borderRadius: "12px", fontSize: "12.5px", fontWeight: "bold", marginTop: "10px" }}>
            {tierNotice}
          </div>
        )}

        <form onSubmit={handleAnalyzePage} className="agent-form">
          <input
            type="text"
            required
            value={igHandle}
            onChange={(e) => setIgHandle(e.target.value)}
            placeholder="آیدی پیج اینستاگرام (مثلاً betisaaa_salon)"
            className="field-control"
          />
          <input
            type="text"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            placeholder="تخصص اصلی سالن (رنگ و لایت، عروس، ناخن...)"
            className="field-control"
          />
          <button type="submit" className="btn-pink">
            {agentLoading ? "در حال بررسی..." : "آنالیز + ۳ سناریو رایگان"}
          </button>
        </form>

        <div className="plans-grid">
          {plans.map((p) => {
            const isSelected = tier === p.badge;
            return (
              <div
                key={p.id}
                className="plan-card"
                style={{
                  borderColor: isSelected ? "#be185d" : "#f472b6",
                  boxShadow: isSelected ? "0 12px 28px rgba(190, 24, 93, 0.18)" : "none",
                }}
              >
                <span className="badge-district">{p.badge}</span>
                <div style={{ fontWeight: "bold", fontSize: "15px", color: "#831843", marginTop: "6px" }}>
                  {p.name}
                </div>
                <div style={{ fontSize: "14.5px", fontWeight: "bold", color: "#db2777", margin: "6px 0 10px" }}>
                  {p.price}
                </div>
                <ul style={{ paddingRight: "18px", fontSize: "12.5px", marginBottom: "12px" }}>
                  {p.perks.map((perk, idx) => (
                    <li key={idx}>{perk}</li>
                  ))}
                </ul>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(p.badge)}
                    className="btn-pink"
                  >
                    {isSelected ? `✓ فعال (${p.badge})` : `انتخاب پلن ${p.badge}`}
                  </button>
                  <a href="tel:09366681963" className="btn-soft">
                    تماس جهت فعال‌سازی
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {auditResult && (
          <div style={{ marginTop: "18px" }}>
            <div
              style={{
                background: "#fce7f3",
                padding: "14px",
                borderRadius: "16px",
                fontSize: "13px",
                color: "#500724",
              }}
            >
              <strong>📊 گزارش آنالیز @{igHandle.replace("@", "")}:</strong>
              <div>• شاخص سئو و دیده‌شدن: {auditResult.seoScore} / 100</div>
              <div>• وضعیت GEO: {auditResult.geoStatus}</div>
              <div>• بررسی قلاب (Hook): {auditResult.hookStatus}</div>
            </div>

            <h3 style={{ fontSize: "16px", color: "#be185d", marginTop: "14px" }}>
              🎁 ۳ سناریوی رایگان با قلاب (Hook):
            </h3>
            <div className="scenarios-grid">
              {freeScenarios.map((sc, i) => (
                <div key={i} className="scenario-card">
                  <strong style={{ color: "#831843", display: "block", marginBottom: "6px" }}>
                    {sc.title}
                  </strong>
                  <p style={{ color: "#be185d", fontWeight: "bold", marginBottom: "6px" }}>
                    {sc.hook}
                  </p>
                  <p style={{ marginBottom: "6px" }}>{sc.script}</p>
                  <p style={{ color: "#047857", fontWeight: "bold" }}>{sc.cta}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section id="salons-list">
        <div className="filter-bar">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => runSmartSearch(e.target.value)}
            placeholder="جستجوی هوشمند: مثلاً ناخن منطقه ۲۲، رنگ مو، کراتین..."
            className="field-control"
          />
          <select
            value={selectedDistrict}
            onChange={(e) => {
              const nextDist = Number(e.target.value);
              setUserCoords(null);
              setSelectedDistrict(nextDist);
              handlePulseRefresh(nextDist, radiusKm);
            }}
            className="field-control"
          >
            {TEHRAN_DISTRICTS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <InteractiveRadiusMap
          districtName={currentDistrictObj.name}
          centerLat={originPoint.lat}
          centerLng={originPoint.lng}
          radiusKm={radiusKm}
          onRadiusChange={(km) => {
            setRadiusKm(km);
            handlePulseRefresh(selectedDistrict, km);
          }}
          salons={filteredSalons}
          selectedSalonId={selectedSalonId}
          onSelectSalon={(id) => setSelectedSalonId(id)}
        />

        
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "10px" }}>
          {(["همه مراکز", "سالن زیبایی", "کلینیک زیبایی"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setCenterKindFilter(k)}
              className={centerKindFilter === k ? "btn-pink" : "btn-soft"}
              style={{ padding: "7px 14px", fontSize: "12px" }}
            >
              {k}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat ? "btn-pink" : "btn-soft"}
              style={{ padding: "7px 14px", fontSize: "12px" }}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredSalons.length === 0 ? (
          <div
            style={{
              background: "#ffffff",
              border: "1px solid rgba(236, 72, 153, 0.25)",
              borderRadius: "20px",
              padding: "20px",
              textAlign: "center",
              color: "#831843",
              marginBottom: "24px",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "15px", marginBottom: "6px" }}>
              در {currentDistrictObj.name} (شعاع {radiusKm} کیلومتر) هنوز سالنی ثبت نشده است
            </div>
            <p style={{ fontSize: "12.5px", marginBottom: "12px" }}>
              اگر سالن زیبایی در این منطقه دارید، همین الان ثبت کنید تا با پیج اینستاگرام، وب‌سایت و خدمات شما در این بخش قرار بگیرد.
            </p>
            <a href="#register-salon" className="btn-pink">
              ثبت سالن در {currentDistrictObj.name}
            </a>
          </div>
        ) : (
          <>
            {aiQueryHint && (
              <div
                style={{
                  background: "#fff0f6",
                  border: "1px solid rgba(219,39,119,0.25)",
                  borderRadius: "14px",
                  padding: "9px 14px",
                  marginBottom: "12px",
                  fontSize: "12px",
                  color: "#831843",
                }}
              >
                🤖 الگوی پرسش بهینه برای گوگل و هوش مصنوعی: <strong>{aiQueryHint}</strong>
              </div>
            )}
            <div className="salons-grid">
              {filteredSalons.map((salon) => (
                <SalonCard
                  key={salon.id}
                  salon={salon}
                  distanceKm={salon.distanceKm}
                />
              ))}
            </div>
          </>
        )}
      </section>

      <section id="register-salon" className="agent-section">
        <h2 style={{ fontSize: "17px", color: "#831843", marginBottom: "8px" }}>
          ثبت یا تکمیل اطلاعات سالن در {currentDistrictObj.name} (پلن: {tier})
        </h2>
        <form onSubmit={handleRegisterSalon} className="agent-form">
          <input
            type="text"
            required
            placeholder="نام سالن زیبایی"
            value={salonName}
            onChange={(e) => setSalonName(e.target.value)}
            className="field-control"
          />
          <input
            type="tel"
            required
            placeholder="شماره تماس"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="field-control"
          />
          <button type="submit" className="btn-pink">
            ثبت درخواست ({tier})
          </button>
        </form>
        {statusMsg && (
          <p style={{ fontSize: "12.5px", color: "#16a34a", marginTop: "8px" }}>
            {statusMsg}
          </p>
        )}
      </section>

      <footer className="site-footer">
        <span>
          توسعه‌دهنده و مدیرعامل: امیر سام یعقوبی | رویال فام | 09366681963
        </span>
        <span>ایمیل پشتیبانی: amirsamyaghobi62@gmail.com</span>
      </footer>
    </div>
  );
}
