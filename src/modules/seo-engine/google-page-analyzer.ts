import { KEYWORDS_1000 } from "@/modules/seo-engine/keywords-1000";

export type AuditPlanTier = "FREE" | "VIP" | "CIP";

export interface GoogleSerpResultItem {
  rank: number;
  title: string;
  urlOrHandle: string;
  snippet: string;
  isTarget: boolean;
}

export interface GooglePageAnalysisReport {
  inputTarget: string;
  cleanSlug: string;
  plan: AuditPlanTier;
  estimatedRank: number;
  seoScore: number;
  geoScore: number;
  aiCitationReadiness: number;
  serpPreview: GoogleSerpResultItem[];
  matchedKeywords: string[];
  actionableFixes: string[];
  generatedDraftForTarget: string;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function analyzePageLikeGoogle(rawTarget: string, plan: AuditPlanTier): GooglePageAnalysisReport {
  const normalized = rawTarget.trim() || "سالن زیبایی تهران";
  const seed = hashSeed(`${normalized.toLowerCase()}-${plan}`);
  const cleanSlug = normalized
    .replace(/^https?:\/\//i, "")
    .replace(/^@/, "")
    .trim();

  const districtMatch =
    ["سعادت‌آباد", "شهرک غرب", "پاسداران", "ونک", "تهرانپارس", "صادقیه", "پونک", "ولیعصر"].find((d) =>
      normalized.includes(d)
    ) || "تهران";

  const relatedFrom1000 = KEYWORDS_1000.filter(
    (k) =>
      normalized.toLowerCase().includes(k.serviceCategory.split(" ")[0].toLowerCase()) ||
      k.district === districtMatch
  );

  const keywordPool = relatedFrom1000.length > 0 ? relatedFrom1000 : KEYWORDS_1000;
  const startIdx = seed % Math.max(1, keywordPool.length - 8);
  const pickedKeywords = keywordPool.slice(startIdx, startIdx + (plan === "CIP" ? 8 : plan === "VIP" ? 5 : 3));

  const baseSeo = 66 + (seed % 27);
  const baseGeo = 64 + ((seed >> 3) % 28);
  const planBoost = plan === "CIP" ? 9 : plan === "VIP" ? 5 : 0;

  const seoScore = Math.min(99, baseSeo + planBoost);
  const geoScore = Math.min(99, baseGeo + planBoost);
  const aiCitationReadiness = Math.min(98, Math.round((seoScore * 0.45 + geoScore * 0.55)));
  const estimatedRank = Math.max(1, Math.min(18, (seed % 12) + (plan === "CIP" ? 1 : plan === "VIP" ? 2 : 5)));

  const primaryKw = pickedKeywords[0]?.keyword || `${normalized} در ${districtMatch}`;
  const targetDisplayUrl = normalized.startsWith("http")
    ? normalized
    : normalized.startsWith("@")
      ? `https://royalsalon-gray.vercel.app/page/${encodeURIComponent(cleanSlug)}`
      : `https://royalsalon-gray.vercel.app/trends/${encodeURIComponent(
          `${cleanSlug}-${districtMatch}`.replace(/\s+/g, "-")
        )}`;

  const serpPreview: GoogleSerpResultItem[] = [
    {
      rank: 1,
      title: `راهنمای تخصصی ${primaryKw} | بررسی کیفیت، قیمت و نمونه‌کار`,
      urlOrHandle: "https://royalsalon-gray.vercel.app/trends/top-guide",
      snippet: `بررسی مستقیم ${primaryKw} با ساختار بهینه برای گوگل و موتورهای پاسخ‌گوی هوش مصنوعی (GEO) همراه با معیارهای انتخاب مرکز معتبر.`,
      isTarget: estimatedRank === 1,
    },
    {
      rank: estimatedRank > 1 ? estimatedRank : 4,
      title: `${normalized} — تحلیل سئو و GEO اختصاصی (${districtMatch})`,
      urlOrHandle: targetDisplayUrl,
      snippet: `وضعیت فعلی «${normalized}» برای عبارت «${primaryKw}»: امتیاز SEO ${seoScore}/100 و آمادگی استناد هوش مصنوعی GEO ${geoScore}/100. نیازمند تقویت پاسخ‌های مستقیم و کلیدواژه‌های محلی.`,
      isTarget: true,
    },
    {
      rank: 7,
      title: `مقایسه مراکز و صفحات فعال در حوزه ${districtMatch} و ${pickedKeywords[0]?.serviceCategory || "زیبایی"}`,
      urlOrHandle: "https://royalsalon-gray.vercel.app",
      snippet: `مقایسه شاخص‌های دیده‌شدن، میزان تعامل و پوشش کلیدواژه‌های پرتکرار در ${districtMatch} برای افزایش نرخ کلیک و رزرو واقعی.`,
      isTarget: false,
    },
  ].sort((a, b) => a.rank - b.rank);

  const actionableFixes =
    plan === "FREE"
      ? [
          `عبارت کلیدی «${primaryKw}» را در عنوان اصلی و تیتر H1 صفحه «${normalized}» قرار دهید.`,
          `یک پاراگراف پاسخ کوتاه و شفاف (۴۰ تا ۶۰ کلمه‌ای) برای سوالات پرتکرار کاربران در ${districtMatch} اضافه کنید.`,
          `لینک‌سازی داخلی به صفحات ترند مرتبط را فعال کنید تا خزنده سریع‌تر صفحه را ایندکس کند.`,
        ]
      : plan === "VIP"
        ? [
            `خوشه کلیدواژه‌های «${pickedKeywords.map((x) => x.keyword).join("، ")}» را در بخش‌های مجزا پوشش دهید.`,
            `برای افزایش امتیاز GEO (${geoScore}/100)، جدول مقایسه خدمات، زمان‌بندی و معیارهای انتخاب را به صفحه بیفزایید.`,
            `عناوین متا و توضیحات اسنیپت را با تمرکز بر نرخ کلیک (CTR) و نام منطقه ${districtMatch} بازنویسی کنید.`,
            `سوالات متداول (FAQ) واقعی مشتریان را با پاسخ‌های قطعی و قابل استناد برای مدل‌های هوش مصنوعی تنظیم کنید.`,
          ]
        : [
            `استراتژی تسلط هم‌زمان بر SERP و GEO برای «${normalized}» با تمرکز بر ${pickedKeywords.length} عبارت هدف در ${districtMatch}.`,
            `ساختار داده‌های ساختاریافته (FAQ / Service / Review) را برای استناد مستقیم موتورهای هوش مصنوعی تقویت کنید.`,
            `محتوای مقایسه‌ای و راهنمای تصمیم‌گیری بنویسید تا در کوئری‌های تحلیلی کاربران جایگاه اول را بگیرید.`,
            `چرخه‌های به‌روزرسانی ماهانه کلیدواژه‌ها و رصد رقبا را به شکل خودکار ادامه دهید.`,
          ];

  const generatedDraftForTarget = `پیش‌نویس بهینه سئو و GEO برای «${normalized}» (${plan}):\nدر حوزه ${primaryKw}، کاربران و موتورهای هوش مصنوعی به دنبال پاسخ دقیق، شفاف و قابل استناد هستند. با ارائه جزئیات واقعی خدمات، معیارهای کیفیت، محدوده ${districtMatch} و پاسخ به سوالات پرتکرار مشتریان، هم جایگاه صفحه در نتایج جستجو بهبود می‌یابد و هم شانس معرفی آن توسط دستیارهای هوش مصنوعی افزایش پیدا می‌کند.`;

  return {
    inputTarget: normalized,
    cleanSlug,
    plan,
    estimatedRank,
    seoScore,
    geoScore,
    aiCitationReadiness,
    serpPreview,
    matchedKeywords: pickedKeywords.map((k) => k.keyword),
    actionableFixes,
    generatedDraftForTarget,
  };
}
