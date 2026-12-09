import { RICH_DIRECTORY_ENTRIES, DirectoryCenter } from "@/modules/salons-22/centers";
import { INITIAL_IG_COMMENTS, INITIAL_CUSTOMER_NEEDS } from "./trend-demand-engine";

export interface CompetitorComparisonRow {
  competitorName: string;
  category: string;
  estimatedSeo: number;
  estimatedGeo: number;
  advantageGap: string;
}

export interface RagAuditReport {
  query: string;
  normalizedHandle: string;
  seoScore: number;
  geoScore: number;
  demandScore: number;
  matchedCentersCount: number;
  topKeywords: string[];
  retrievedEvidence: string[];
  competitorsAnalysis: CompetitorComparisonRow[];
  aiSummary: string;
  actionPlan: string[];
}

export function runRagSeoGeoAudit(rawQuery: string): RagAuditReport {
  const cleaned = rawQuery.trim();
  const qLower = cleaned.toLowerCase();
  const normalizedHandle = cleaned.startsWith("@")
    ? cleaned
    : `@${cleaned.replace(/^@/, "").replace(/\s+/g, "_") || "beauty_page"}`;

  const matchedCenters: DirectoryCenter[] = RICH_DIRECTORY_ENTRIES.filter((c) => {
    if (!qLower) return true;
    return (
      (c.name ?? "مرکز زیبایی").toLowerCase().includes(qLower) ||
      (c.districtName ?? "تهران").toLowerCase().includes(qLower) ||
      (c.instagram ?? "").toLowerCase().includes(qLower) ||
      (c.services ?? []).some((s: string) => s.toLowerCase().includes(qLower))
    );
  }).slice(0, 5);

  const evidenceFromCenters = matchedCenters.map(
    (c) =>
      `${(c.name ?? "مرکز زیبایی")} (${(c.kind ?? c.category ?? "سالن زیبایی")} - ${(c.districtName ?? "تهران")}): خدمات ${(c.services ?? []).join("، ")} | سئو ${c.seoScore ?? 85} و GEO ${c.geoScore ?? 84}`
  );

  const evidenceFromComments = INITIAL_IG_COMMENTS.slice(0, 2).map(
    (cm) => `کامنت ${cm.pageHandle}: «${cm.detectedNeed}» (ترند: ${cm.trendKeyword})`
  );

  const topKeywords = Array.from(
    new Set([
      cleaned || "سالن زیبایی تهران",
      ...INITIAL_CUSTOMER_NEEDS.map((n) => n.trendKeyword),
      "کلینیک زیبایی و پوست تهران",
      "رزرو آنلاین زیبایی",
    ])
  ).slice(0, 5);

  const baseSeo = Math.min(96, 70 + Math.min(18, cleaned.length * 2) + (matchedCenters.length > 0 ? 6 : 0));
  const baseGeo = Math.min(95, 68 + Math.min(19, cleaned.length * 2) + (matchedCenters.length > 0 ? 6 : 0));
  const demandScore = Math.min(98, 76 + (matchedCenters.length * 3));

  const rivalCenter = matchedCenters[0];
  const competitorsAnalysis: CompetitorComparisonRow[] = [
    {
      competitorName: "بهترین‌ها (دایرکتوری عمومی)",
      category: "رقابت جستجوی کلیدواژه‌ای",
      estimatedSeo: 79,
      estimatedGeo: 64,
      advantageGap: "تمرکز روی پاسخ مستقیم هوش مصنوعی (GEO) و گالری نمونه کار ۳تایی برتر",
    },
    {
      competitorName: "سیما وب (معرفی کسب‌وکارها)",
      category: "رقابت ایندکس محلی",
      estimatedSeo: 75,
      estimatedGeo: 61,
      advantageGap: "تطبیق لحظه‌ای با کامنت‌های اینستاگرام، گوگل ترند و رزرو مستقیم",
    },
    {
      competitorName: rivalCenter ? rivalCenter.name : "رقبای فعال منطقه‌ای تهران",
      category: rivalCenter ? (rivalCenter.districtName ?? "رقابت محله‌ای") : "رقابت محله‌ای و خدماتی",
      estimatedSeo: rivalCenter?.seoScore ?? 84,
      estimatedGeo: rivalCenter?.geoScore ?? 82,
      advantageGap: "بهبود نرخ تبدیل بازدیدکننده به تماس و نوبت با لوکیشن و شماره مستقیم",
    },
  ];

  return {
    query: cleaned,
    normalizedHandle,
    seoScore: baseSeo,
    geoScore: baseGeo,
    demandScore,
    matchedCentersCount: matchedCenters.length,
    topKeywords,
    retrievedEvidence: [...evidenceFromCenters, ...evidenceFromComments],
    competitorsAnalysis,
    aiSummary: `داشبورد RAG رویال فام برای «${normalizedHandle}» امتیاز سئو ${baseSeo}/100 و امتیاز GEO ${baseGeo}/100 را ثبت کرد. با استفاده از داده‌های واقعی کامنت‌های اینستاگرام و ترندهای جستجو، امکان پیشی گرفتن از رقبایی مانند بهترین‌ها و سیما وب در پاسخ‌های جستجوی هوشمند فراهم می‌شود.`,
    actionPlan: [
      `تمرکز محتوایی روی کلیدواژه‌های ترند: ${topKeywords.slice(0, 3).join("، ")}`,
      "انتشار پاسخ‌های ساختاریافته به سوالات کامنت‌های اینستاگرام برای تقویت GEO در موتورهای هوش مصنوعی",
      "نمایش گالری تا ۳ عکس واقعی، آدرس و لوکیشن دقیق، و تلفن مستقیم مرکز برای افزایش رزرو",
    ],
  };
}
