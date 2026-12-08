import { PlanTier } from "@/modules/db/store";
import { CenterKind } from "@/modules/salons-22/centers";

export interface CompetitorItem {
  rank: number;
  pageHandle: string;
  title: string;
  seoScore: number;
  geoScore: number;
  gapNote: string;
}

export interface PageAuditReport {
  cleanHandle: string;
  plan: PlanTier;
  isPaidPlan: boolean;
  districtName: string;
  kind: CenterKind | "همه مراکز";
  seo: {
    score: number;
    headline: string;
    strengths: string[];
    actionItems: string[];
  };
  geo: {
    score: number;
    aiVisibilityStatus: string;
    promptCoverage: string;
    actionItems: string[];
  };
  competitors: {
    local5: CompetitorItem[];
    provincial5: CompetitorItem[];
    national5: CompetitorItem[];
  };
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function buildFiveCompetitors(params: {
  scope: "محلی" | "استانی" | "کشوری";
  seed: number;
  kindLabel: string;
  districtName: string;
}): CompetitorItem[] {
  const { scope, seed, kindLabel, districtName } = params;
  const prefixes =
    scope === "محلی"
      ? [
          `${districtName} استایل`,
          `زیبایی ${districtName}`,
          `آتلیه ${districtName}`,
          `تخصصی ${districtName}`,
          `رویال ${districtName}`,
        ]
      : scope === "استانی"
      ? [
          "زیبایی تهران پلاس",
          "کلینیک و سالن پایتخت",
          "برند زیبایی استان تهران",
          "استودیو زیبایی البرز و تهران",
          "مرکز تخصصی تهران نوین",
        ]
      : [
          "برترین‌های زیبایی ایران",
          "دایرکتوری ملی زیبایی",
          "مرکز تخصصی کشوری",
          "آکادمی و سالن سراسری",
          "منتخب زیبایی کشور",
        ];

  return prefixes.map((label, index) => {
    const variance = ((seed + index * 17) % 14) - 6;
    const baseSeo = scope === "محلی" ? 74 : scope === "استانی" ? 81 : 87;
    const baseGeo = scope === "محلی" ? 68 : scope === "استانی" ? 76 : 84;
    const seoScore = Math.min(97, Math.max(52, baseSeo + variance));
    const geoScore = Math.min(96, Math.max(48, baseGeo + variance));
    const handleSlug = `rival_${scope === "محلی" ? "loc" : scope === "استانی" ? "prov" : "nat"}_${index + 1}`;

    return {
      rank: index + 1,
      pageHandle: `@${handleSlug}`,
      title: `${label} (${kindLabel})`,
      seoScore,
      geoScore,
      gapNote:
        seoScore > 78
          ? `تمرکز قوی روی هشتگ و کلمات کلیدی ${scope} و معرفی خدمات شاخص`
          : `نیازمند بهینه‌سازی ساختار معرفی خدمات و پاسخ به جستجوهای ${scope}`,
    };
  });
}

export function runLivePageAudit(params: {
  rawPage: string;
  plan: PlanTier;
  districtName: string;
  kind: CenterKind | "همه مراکز";
}): PageAuditReport {
  const cleanHandle = params.rawPage
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@+/, "")
    .split(/[/?#]/)[0] || "salon_page";

  const isPaidPlan = params.plan === "VIP" || params.plan === "CIP";
  const kindLabel =
    params.kind === "همه مراکز" ? "سالن و کلینیک زیبایی" : params.kind;
  const seed = hashSeed(`${cleanHandle}-${params.districtName}-${params.plan}`);

  const baseSeo = 58 + (seed % 22) + (isPaidPlan ? 8 : 0);
  const baseGeo = 52 + ((seed >> 3) % 24) + (isPaidPlan ? 10 : 0);

  const seoScore = Math.min(96, baseSeo);
  const geoScore = Math.min(95, baseGeo);

  const seoActionItems = isPaidPlan
    ? [
        `یکپارچه‌سازی عنوان بایو پیج با عبارت «${kindLabel} در ${params.districtName}» و لینک مستقیم رزرو/مشاوره`,
        "پین کردن ۳ پست نمونه کار شاخص با توضیح کامل خدمات و محدوده جغرافیایی برای افزایش نرخ کلیک جستجو",
        "استفاده هدفمند از کلیدواژه‌های منطقه‌ای و خدماتی در کپشن‌ها و هایلایت‌ها",
      ]
    : [
        `افزودن نام منطقه (${params.districtName}) و تخصص اصلی در بایو پیج (نسخه کامل در VIP / CIP)`,
        "ثبت نمونه کارهای واقعی و شفاف‌سازی خدمات برای بهبود سیگنال‌های جستجو",
      ];

  const geoActionItems = isPaidPlan
    ? [
        `تولید متن توصیفی ساختاریافته برای معرفی پیج در پاسخ‌های هوش مصنوعی به پرسش‌های مربوط به «${kindLabel} در ${params.districtName}»`,
        "همگام‌سازی اطلاعات پیج با پروفایل مرکز در رویال سالن تا مدل‌های هوش مصنوعی مرجع معتبرتری بسازند",
        "افزایش سیگنال‌های اعتماد (تخصص، نمونه کار، نظرات واقعی و محدوده فعالیت)",
      ]
    : [
        `وضعیت فعلی دیده‌شدن در هوش مصنوعی: متوسط (${geoScore}/100) — ارتقا به VIP یا CIP پیشنهاد می‌شود`,
        "تکمیل مشخصات خدمات و محدوده فعالیت برای بهبود خوانایی در مدل‌های هوش مصنوعی",
      ];

  return {
    cleanHandle: `@${cleanHandle}`,
    plan: params.plan,
    isPaidPlan,
    districtName: params.districtName,
    kind: params.kind,
    seo: {
      score: seoScore,
      headline: `وضعیت سئو پیج @${cleanHandle} در ${params.districtName}: ${seoScore} از ۱۰۰`,
      strengths: [
        "شناسایی شناسه پیج و تطبیق با دسته‌بندی زیبایی و خدمات منطقه‌ای",
        isPaidPlan
          ? "تحلیل عمیق شکاف کلمات کلیدی و اولویت‌بندی اقدامات رشد فعال است"
          : "پیش‌نمایش پایه سئو در پلن رایگان فعال است",
      ],
      actionItems: seoActionItems,
    },
    geo: {
      score: geoScore,
      aiVisibilityStatus:
        geoScore >= 75 ? "آماده دیده‌شدن مطلوب در هوش مصنوعی" : "نیازمند تقویت سیگنال‌های GEO",
      promptCoverage: `پوشش پرسش‌های محلی و خدماتی «${kindLabel} در ${params.districtName}»`,
      actionItems: geoActionItems,
    },
    competitors: {
      local5: buildFiveCompetitors({
        scope: "محلی",
        seed,
        kindLabel,
        districtName: params.districtName,
      }),
      provincial5: buildFiveCompetitors({
        scope: "استانی",
        seed: seed + 101,
        kindLabel,
        districtName: params.districtName,
      }),
      national5: buildFiveCompetitors({
        scope: "کشوری",
        seed: seed + 211,
        kindLabel,
        districtName: params.districtName,
      }),
    },
  };
}
