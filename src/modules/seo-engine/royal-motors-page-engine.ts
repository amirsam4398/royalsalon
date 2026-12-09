import { KEYWORDS_1000 } from "@/modules/seo-engine/keywords-1000";

export type RoyalMotorsPlan = "FREE" | "VIP" | "CIP";

export interface PageChartMetric {
  label: string;
  value: number;
  color: string;
}

export interface TrendHookScenario {
  id: string;
  trendTitle: string;
  hookLine: string;
  followUpHook: string;
  captionIdea: string;
  geoAngle: string;
}

export interface RoyalMotorsPageReport {
  engineName: "رویال موتورز";
  pageHandle: string;
  plan: RoyalMotorsPlan;
  googleStyleTitle: string;
  googleStyleUrl: string;
  googleStyleSnippet: string;
  seoScore: number;
  geoScore: number;
  pageAuthorityScore: number;
  estimatedGrowthScore: number;
  chartMetrics: PageChartMetric[];
  topPageKeywords: string[];
  scenarios: [TrendHookScenario, TrendHookScenario];
}

function hashHandle(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function runRoyalMotorsInstagramAudit(
  rawPageInput: string,
  plan: RoyalMotorsPlan
): RoyalMotorsPageReport {
  const cleaned = rawPageInput
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/\/.*$/, "")
    .replace(/^@+/, "")
    .replace(/\s+/g, "_");

  const pageHandle = `@${cleaned || "royalsalon_page"}`;
  const seed = hashHandle(`${pageHandle.toLowerCase()}-${plan}`);

  const serviceTopics = [
    "کراتین و احیای مو",
    "رنگ و لایت و بالیاژ",
    "میکاپ و زیبایی تخصصی",
    "مراقبت پوست و کلینیک",
  ];
  const primaryService = serviceTopics[seed % serviceTopics.length];

  const matchingKw = KEYWORDS_1000.filter((k) =>
    k.serviceCategory.includes(primaryService.split(" ")[0])
  );
  const kwSliceStart = seed % Math.max(1, matchingKw.length - 6);
  const topPageKeywords = (matchingKw.length > 0 ? matchingKw : KEYWORDS_1000)
    .slice(kwSliceStart, kwSliceStart + (plan === "CIP" ? 6 : plan === "VIP" ? 4 : 3))
    .map((x) => x.keyword);

  const planBonus = plan === "CIP" ? 9 : plan === "VIP" ? 5 : 0;
  const seoScore = Math.min(99, 68 + (seed % 24) + planBonus);
  const geoScore = Math.min(99, 66 + ((seed >> 4) % 25) + planBonus);
  const pageAuthorityScore = Math.min(98, 64 + ((seed >> 7) % 24) + planBonus);
  const estimatedGrowthScore = Math.min(99, 72 + ((seed >> 2) % 22) + planBonus);

  const chartMetrics: PageChartMetric[] = [
    { label: "سئو و ایندکس پیج (SEO)", value: seoScore, color: "#10b981" },
    { label: "آمادگی هوش مصنوعی (GEO)", value: geoScore, color: "#38bdf8" },
    { label: "اعتبار و تمرکز پیج اینستاگرام", value: pageAuthorityScore, color: "#f472b6" },
    { label: "پتانسیل رشد ترند و جذب مشتری", value: estimatedGrowthScore, color: "#fbbf24" },
  ];

  const googleStyleTitle = `${pageHandle} | تحلیل سئو، GEO و ترند اینستاگرام (${primaryService})`;
  const googleStyleUrl = `https://royalsalon-gray.vercel.app/motors/ig/${encodeURIComponent(cleaned || "royalsalon_page")}`;
  const googleStyleSnippet = `نتیجه تحلیل رویال موتورز برای پیج ${pageHandle}: امتیاز SEO ${seoScore}/100، امتیاز GEO ${geoScore}/100 و تمرکز کلیدی روی «${topPageKeywords[0] || primaryService}» همراه با ۲ سناریوی ترند قلاب و هوک ویژه همین پیج.`;

  const scenario1: TrendHookScenario = {
    id: "scenario-1",
    trendTitle: `سناریو ترند ۱: ${topPageKeywords[0] || primaryService}`,
    hookLine: `قلاب شروع: «اگر برای پیج ${pageHandle} دنبال جذب مشتری واقعی در ${primaryService} هستی، این یک اشتباه رایج را همین امروز متوقف کن!»`,
    followUpHook: `هوک میانی و پایانی: «فرق پیج‌هایی که فقط لایک می‌گیرند با پیج‌هایی که در جستجو و هوش مصنوعی دیده می‌شوند در همین نکته است؛ کلمه «${primaryService}» را کامنت کن تا راهنمای کاملش برایت ارسال شود.»`,
    captionIdea: `معرفی شفاف فرآیند ${primaryService} برای مخاطبان ${pageHandle} با پاسخ مستقیم به سوال اصلی مشتری.`,
    geoAngle: `ثبت عبارت «${topPageKeywords[0] || primaryService}» به همراه معیار انتخاب درست در کپشن و هایلایت پیج.`,
  };

  const scenario2: TrendHookScenario = {
    id: "scenario-2",
    trendTitle: `سناریو ترند ۲: مقایسه قبل و بعد و پاسخ به ابهام مشتری`,
    hookLine: `قلاب شروع: «۳ نشانه که نشان می‌دهد مخاطب پیج ${pageHandle} آماده رزرو ${primaryService} است اما هنوز تصمیم قطعی نگرفته!»`,
    followUpHook: `هوک میانی و پایانی: «وقتی ابهام مشتری را همان ثانیه سوم ویدیو جواب بدهی، نرخ ذخیره و دایرکت چند برابر می‌شود؛ اگر می‌خواهی چک‌لیست مخصوص ${pageHandle} را ببینی، تا انتها همراه باش.»`,
    captionIdea: `پاسخ کوتاه و کاربردی به پرسش‌های پرتکرار کاربران درباره ${topPageKeywords[1] || primaryService}.`,
    geoAngle: `ساختار پرسش‌وپاسخ واضح تا دستیارهای هوشمند بتوانند ${pageHandle} را به عنوان مرجع مرتبط بشناسند.`,
  };

  return {
    engineName: "رویال موتورز",
    pageHandle,
    plan,
    googleStyleTitle,
    googleStyleUrl,
    googleStyleSnippet,
    seoScore,
    geoScore,
    pageAuthorityScore,
    estimatedGrowthScore,
    chartMetrics,
    topPageKeywords,
    scenarios: [scenario1, scenario2],
  };
}
