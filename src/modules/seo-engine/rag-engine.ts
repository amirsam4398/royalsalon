import { RICH_DIRECTORY_ENTRIES, DirectoryCenter } from "@/modules/salons-22/centers";
import { INITIAL_IG_COMMENTS, INITIAL_CUSTOMER_NEEDS } from "./trend-demand-engine";

export interface RagAuditReport {
  query: string;
  normalizedHandle: string;
  seoScore: number;
  geoScore: number;
  matchedCentersCount: number;
  topKeywords: string[];
  retrievedEvidence: string[];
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
      c.name.toLowerCase().includes(qLower) ||
      c.districtName.toLowerCase().includes(qLower) ||
      c.instagram.toLowerCase().includes(qLower) ||
      c.services.some((s: string) => s.toLowerCase().includes(qLower))
    );
  }).slice(0, 5);

  const evidenceFromCenters = matchedCenters.map(
    (c) =>
      `${c.name} (${c.kind} - ${c.districtName}): خدمات ${c.services.join("، ")} | امتیاز سئو ${c.seoScore ?? 85} و GEO ${c.geoScore ?? 84}`
  );

  const evidenceFromComments = INITIAL_IG_COMMENTS.slice(0, 2).map(
    (cm) => `سیگنال کامنت ${cm.pageHandle}: «${cm.detectedNeed}» (ترند: ${cm.trendKeyword})`
  );

  const topKeywords = Array.from(
    new Set([
      cleaned || "سالن زیبایی تهران",
      ...INITIAL_CUSTOMER_NEEDS.map((n) => n.trendKeyword),
      "کلینیک زیبایی و پوست تهران",
      "رزرو آنلاین زیبایی",
    ])
  ).slice(0, 5);

  const baseSeo = Math.min(96, 68 + Math.min(20, cleaned.length * 2) + (matchedCenters.length > 0 ? 6 : 0));
  const baseGeo = Math.min(95, 65 + Math.min(22, cleaned.length * 2) + (matchedCenters.length > 0 ? 6 : 0));

  return {
    query: cleaned,
    normalizedHandle,
    seoScore: baseSeo,
    geoScore: baseGeo,
    matchedCentersCount: matchedCenters.length,
    topKeywords,
    retrievedEvidence: [...evidenceFromCenters, ...evidenceFromComments],
    aiSummary: `بر اساس بازیابی دانش RAG از دیتای رویال سالن، کامنت‌های اینستاگرام و ترندهای جستجو، پیج/عبارت «${normalizedHandle}» پتانسیل بالایی برای جذب مشتری محلی در تهران دارد؛ به شرطی که صفحات خدمات، پاسخ به سوالات پرتکرار مشتریان و داده‌های ساختاریافته GEO به‌صورت پیوسته به‌روز شوند.`,
    actionPlan: [
      `بهینه‌سازی عنوان و توضیحات متا برای کلیدواژه‌های ترند: ${topKeywords.slice(0, 3).join("، ")}`,
      "افزودن پرسش‌وپاسخ تخصصی (FAQ Schema) بر اساس کامنت‌های پرتکرار مشتریان برای دیده‌شدن در پاسخ‌های هوش مصنوعی",
      "ثبت گالری تا ۳ عکس واقعی، لوکیشن دقیق و شماره تماس مستقیم در دایرکتوری برای تبدیل بازدیدکننده به نوبت رزرو",
    ],
  };
}
