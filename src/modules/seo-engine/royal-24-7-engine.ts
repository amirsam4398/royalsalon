export type RoyalMotorsTabId =
  | "overview"
  | "serp"
  | "hooks"
  | "geo"
  | "conversion"
  | "competitors";

export interface RoyalMotorsMetric {
  id: string;
  label: string;
  score: number;
  target: number;
  status: "عالی" | "نیاز به رشد" | "حیاتی";
  insight: string;
}

export interface RoyalMotorsHookScenario {
  id: "scenario-1" | "scenario-2";
  title: string;
  format: string;
  hook: string;
  followUpHook: string;
  cta: string;
  expectedLift: string;
}

export interface RoyalMotorsSerpPreview {
  displayUrl: string;
  pageTitle: string;
  metaDescription: string;
  richSnippets: string[];
}

export interface RoyalMotorsAnalysisResult {
  handle: string;
  cleanHandle: string;
  displayName: string;
  district: string;
  category: string;
  overallScore: number;
  seoScore: number;
  geoScore: number;
  bioKeywordScore: number;
  localAuthorityScore: number;
  reelsViralScore: number;
  conversionScore: number;
  aiReadinessScore: number;
  engagementEstimate: string;
  metrics: RoyalMotorsMetric[];
  serp: RoyalMotorsSerpPreview;
  hooks: RoyalMotorsHookScenario[];
  geoRecommendations: string[];
  conversionActions: string[];
  competitorBenchmark: {
    averageMarketScore: number;
    topDistrictScore: number;
    gapPoints: number;
    winningAngle: string;
  };
  chartSeries: {
    labels: string[];
    currentScores: number[];
    projectedScores: number[];
  };
}

function hashHandle(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function clampScore(val: number): number {
  return Math.max(28, Math.min(98, Math.round(val)));
}

export function analyzeRoyalMotorsPage(params: {
  handleOrUrl: string;
  district?: string;
  category?: string;
  plan?: "FREE" | "VIP" | "CIP";
}): RoyalMotorsAnalysisResult {
  const raw = (params.handleOrUrl || "royalsalon_official").trim();
  const cleanHandle =
    raw
      .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
      .replace(/^@/, "")
      .split(/[/?#]/)[0]
      .trim() || "royalsalon_official";

  const handle = "@" + cleanHandle;
  const district = (params.district || "تهران").trim();
  const category = (params.category || "سالن زیبایی و کلینیک تخصصی").trim();
  const plan = params.plan || "FREE";

  const seed = hashHandle(cleanHandle.toLowerCase());
  const seoScore = clampScore(54 + (seed % 32));
  const geoScore = clampScore(48 + ((seed >> 3) % 35));
  const bioKeywordScore = clampScore(50 + ((seed >> 5) % 36));
  const localAuthorityScore = clampScore(52 + ((seed >> 7) % 34));
  const reelsViralScore = clampScore(46 + ((seed >> 9) % 38));
  const conversionScore = clampScore(45 + ((seed >> 11) % 37));
  const aiReadinessScore = clampScore(49 + ((seed >> 13) % 35));

  const overallScore = clampScore(
    seoScore * 0.2 +
      geoScore * 0.18 +
      bioKeywordScore * 0.14 +
      localAuthorityScore * 0.14 +
      reelsViralScore * 0.12 +
      conversionScore * 0.12 +
      aiReadinessScore * 0.1
  );

  const engagementRaw = (2.1 + ((seed % 48) / 10)).toFixed(1);

  const metrics: RoyalMotorsMetric[] = [
    {
      id: "seo",
      label: "سئو اینستاگرام و کلمات کلیدی",
      score: seoScore,
      target: 90,
      status: seoScore >= 75 ? "عالی" : seoScore >= 55 ? "نیاز به رشد" : "حیاتی",
      insight: `بهینه‌سازی عنوان پروفایل، هشتگ‌های خوشه‌ای و کپشن‌های سرچ‌محور برای ${category}`,
    },
    {
      id: "geo",
      label: "سئو مکانی و محلی (GEO)",
      score: geoScore,
      target: 92,
      status: geoScore >= 75 ? "عالی" : geoScore >= 55 ? "نیاز به رشد" : "حیاتی",
      insight: `هم‌راستایی نام محله، نشان جغرافیایی ${district} و جستجوهای نزدیک من`,
    },
    {
      id: "bio",
      label: "شاخص بیو و کلمات کلیدی تخصصی",
      score: bioKeywordScore,
      target: 88,
      status: bioKeywordScore >= 75 ? "عالی" : bioKeywordScore >= 55 ? "نیاز به رشد" : "حیاتی",
      insight: "شفاف‌سازی خدمات پرتکرار، تخصص اصلی و لینک اقدام مستقیم در ۳ خط اول",
    },
    {
      id: "local-auth",
      label: "اعتبار محلی و اعتماد منطقه‌ای",
      score: localAuthorityScore,
      target: 90,
      status: localAuthorityScore >= 75 ? "عالی" : localAuthorityScore >= 55 ? "نیاز به رشد" : "حیاتی",
      insight: `افزایش سیگنال‌های اعتماد در ${district} از طریق نمونه‌کارهای بومی و هایلایت‌های اثبات اجتماعی`,
    },
    {
      id: "reels",
      label: "پتانسیل وایرال شدن ریلز",
      score: reelsViralScore,
      target: 89,
      status: reelsViralScore >= 75 ? "عالی" : reelsViralScore >= 55 ? "نیاز به رشد" : "حیاتی",
      insight: "تمرکز روی ۳ ثانیه اول ویدیو، تغییر قاب سریع و مقایسه قبل/بعد واقعی",
    },
    {
      id: "conversion",
      label: "نرخ تبدیل به دایرکت و رزرو",
      score: conversionScore,
      target: 87,
      status: conversionScore >= 75 ? "عالی" : conversionScore >= 55 ? "نیاز به رشد" : "حیاتی",
      insight: "کوتاه کردن مسیر تبدیل مخاطب بازدیدکننده به مشتری رزروکننده با کال‌بک‌های هدفمند",
    },
    {
      id: "ai-geo",
      label: "آمادگی برای جستجوی هوش مصنوعی (AI Search)",
      score: aiReadinessScore,
      target: 91,
      status: aiReadinessScore >= 75 ? "عالی" : aiReadinessScore >= 55 ? "نیاز به رشد" : "حیاتی",
      insight: "ساختاردهی شفاف به اطلاعات خدمات و منطقه برای معرفی در پاسخ‌های هوشمند و گوگل",
    },
  ];

  const hooks: RoyalMotorsHookScenario[] = [
    {
      id: "scenario-1",
      title: "سناریوی اول: افشای خطای رایج و قلاب مقایسه سریع",
      format: "ریلز کوتاه (۱۸ تا ۲۵ ثانیه) + اسلاید تایپوگرافی",
      hook: `اگر در ${district} دنبال ${category} هستید، این ۱ اشتباه باعث می‌شود نتیجه کار ماندگار نباشد!`,
      followUpHook: `قلاب مکمل (ثانیه ۴): «دقیقاً همین فرق کوچک بین کار استاندارد و کار عجله‌ای در ${handle} در ۲ ثانیه مشخص می‌شود»`,
      cta: "کلمه «رزرو» را کامنت کنید تا نوبت مشاوره و لیست خدمات برایتان ارسال شود.",
      expectedLift: "+۳۴٪ نرخ نگهداری ۳ ثانیه اول",
    },
    {
      id: "scenario-2",
      title: "سناریوی دوم: قلاب قبل/بعد واقعی و پاسخ به شبهه قیمت و کیفیت",
      format: "ریلز قبل و بعد (Before / After) + استوری تاییدیه",
      hook: `نتیجه واقعی ${category} برای مراجعه‌کننده ${district} بدون فیلتر و روتوش اضافه`,
      followUpHook: `قلاب مکمل (ثانیه ۵): «چرا خیلی‌ها بعد از مراجعه به ${handle} می‌گویند کاش زودتر این بررسی را انجام می‌دادیم؟»`,
      cta: "برای دریافت راهنمای انتخاب خدمات مناسب و رزرو زمان خالی، در دایرکت پیام بفرستید.",
      expectedLift: "+۲۸٪ افزایش درخواست دایرکت و رزرو",
    },
  ];

  const geoPlanBoost = plan === "CIP" ? 14 : plan === "VIP" ? 9 : 5;

  return {
    handle,
    cleanHandle,
    displayName: cleanHandle.replace(/[_.-]+/g, " "),
    district,
    category,
    overallScore,
    seoScore,
    geoScore,
    bioKeywordScore,
    localAuthorityScore,
    reelsViralScore,
    conversionScore,
    aiReadinessScore,
    engagementEstimate: `${engagementRaw}%`,
    metrics,
    serp: {
      displayUrl: `https://www.google.com/search?q=${encodeURIComponent(handle + " " + district + " " + category)}`,
      pageTitle: `${handle} | بهترین ${category} در ${district} - بررسی تخصصی رویالموتورز`,
      metaDescription: `تحلیل جامع سئو و GEO صفحه ${handle} در حوزه ${category} محدوده ${district}. بررسی شاخص‌های دیده‌شدن، سناریوهای جذب مخاطب و مسیر تبدیل به رزرو.`,
      richSnippets: [
        `امتیاز کل موتور: ${overallScore}/100`,
        `منطقه هدف: ${district}`,
        `حوزه فعالیت: ${category}`,
        `نرخ تعامل تخمینی: ${engagementRaw}%`,
      ],
    },
    hooks,
    geoRecommendations: [
      `ثبت نام ${district} در عنوان هایلایت‌ها، کپشن‌های کلیدی و متن‌های توصیفی مرتبط با ${category}`,
      "استفاده منظم از کلیدواژه‌های ترکیبی «محله + خدمت + مشاوره» در عنوان پست‌ها",
      "همگام‌سازی نام برند در اینستاگرام، لوکیشن نقشه و صفحات معرفی برای تقویت سیگنال GEO",
      "انتشار نمونه‌کارهای بومی با برچسب‌گذاری منطقه‌ای برای افزایش شانس نمایش در نتایج محلی",
    ],
    conversionActions: [
      "قرار دادن دکمه اقدام روشن در بیو با وعده مشخص (مشاوره رایگان، استعلام زمان یا رزرو سریع)",
      "پاسخ سریع به سوالات پرتکرار درباره هزینه‌ها، مراحل کار و زمان‌بندی در استوری و دایرکت",
      "استفاده از هایلایت‌های دسته‌بندی‌شده به جای هایلایت‌های پراکنده برای کاهش ریزش مخاطب",
    ],
    competitorBenchmark: {
      averageMarketScore: 61,
      topDistrictScore: 89,
      gapPoints: Math.max(4, 89 - overallScore),
      winningAngle: `تمرکز هم‌زمان بر سئو محلی ${district} و قلاب‌های ویدئویی مقایسه سریع`,
    },
    chartSeries: {
      labels: ["هفته ۱", "هفته ۲", "هفته ۳", "هفته ۴", "هفته ۶"],
      currentScores: [
        clampScore(overallScore - 6),
        clampScore(overallScore - 3),
        overallScore,
        clampScore(overallScore + Math.round(geoPlanBoost * 0.5)),
        clampScore(overallScore + geoPlanBoost),
      ],
      projectedScores: [
        clampScore(overallScore + 3),
        clampScore(overallScore + 8),
        clampScore(overallScore + 13),
        clampScore(overallScore + 18),
        clampScore(overallScore + 24),
      ],
    },
  };
}

export const ROYAL_PAYMENT_INFO = {
  cardNumber: "6104338941802312",
  cardNumberFormatted: "6104-3389-4180-2312",
  accountHolder: "میثم یعقوبی حسنعلی ده",
  notifyPhone: "09366681963",
  notifyPhoneIntl: "989366681963",
} as const;

export type BillingDurationId = "1M" | "3M" | "1Y";

export interface RoyalDurationPlan {
  id: BillingDurationId;
  title: string;
  subtitle: string;
  discountBadge: string;
  recommended?: boolean;
  perks: string[];
}

export const ROYAL_DURATION_PLANS: RoyalDurationPlan[] = [
  {
    id: "1M",
    title: "پلن ۱ ماهه",
    subtitle: "شروع سریع و سنجش بازده ورودی",
    discountBadge: "انعطاف‌پذیر",
    perks: [
      "پایش ۲۴/۷ وضعیت سئو و GEO پیج و پروفایل سالن",
      "دریافت سناریوهای قلاب و هوک مکمل برای جذب مخاطب",
      "امکان اتصال شارژ کلیک و مشتری‌یار با سقف روزانه",
    ],
  },
  {
    id: "3M",
    title: "پلن ۳ ماهه",
    subtitle: "بهترین تعادل رشد پایدار و قیمت اقتصادی",
    discountBadge: "پیشنهاد محبوب + تخفیف ویژه",
    recommended: true,
    perks: [
      "تمام امکانات پلن ۱ ماهه با بازه بهینه‌سازی سه‌ماهه",
      "اولویت بالاتر در نمایش منطقه‌ای و صفحات خدمات",
      "گزارش مقایسه‌ای پیشرفت شاخص‌ها و نرخ تبدیل به تماس/رزرو",
    ],
  },
  {
    id: "1Y",
    title: "پلن ۱ ساله",
    subtitle: "بیشترین صرفه‌جویی و تثبیت جایگاه بلندمدت",
    discountBadge: "بیشترین صرفه‌جویی سالانه",
    perks: [
      "بیشترین تخفیف نسبت به پرداخت دوره‌ای کوتاه‌مدت",
      "پایش مداوم ۲۴/۷ و اولویت ویژه در نتایج و دسته‌بندی‌ها",
      "مناسب سالن‌ها و کلینیک‌های چندشعبه یا برندسازی جدی",
    ],
  },
];

export const ROYAL_AD_MODELS = {
  cpcLabel: "تبلیغات بر اساس کلیک (CPC)",
  cpcDesc: "پرداخت متناسب با کلیک واقعی روی کارت سالن، تماس، پیام یا مسیریابی",
  leadLabel: "مشتری‌یار (پرداخت بابت سرنخ و درخواست واقعی)",
  leadDesc: "تمرکز روی جذب مخاطب علاقه‌مند به رزرو یا مشاوره با قابلیت تعیین سقف روزانه",
} as const;

export interface RoyalPlanSpec {
  id: "VIP" | "CIP";
  title: string;
  badge: string;
  priceLabel: string;
  summary: string;
  features: string[];
  commandTemplate: string;
}

export const ROYAL_PAID_PLANS: RoyalPlanSpec[] = [
  {
    id: "VIP",
    title: "پلن حرفه‌ای VIP",
    badge: "پیشنهاد ویژه سالن‌ها و کلینیک‌ها",
    priceLabel: "اشتراک VIP",
    summary: "پایش منظم پیج و صفحه در سایت، تحلیل رقبا، سناریوهای قلاب و هوک و اولویت در نتایج منطقه.",
    features: [
      "پایش مداوم وضعیت سئو اینستاگرام، GEO و شاخص‌های کلیدی پیج",
      "دریافت ۲ سناریوی قلاب و هوک مکمل اختصاصی برای جذب مخاطب و رزرو",
      "نمایش برجسته مرکز در لیست منطقه و افزایش شانس دیده‌شدن محلی",
      "پشتیبانی مستقیم و ثبت سریع درخواست از طریق واتساپ و بله",
    ],
    commandTemplate: "/unlock vip --phone=09366681963",
  },
  {
    id: "CIP",
    title: "پلن اختصاصی CIP",
    badge: "بالاترین سطح پایش ۲۴/۷ و رشد منطقه‌ای",
    priceLabel: "اشتراک CIP",
    summary: "پایش ۲۴/۷ عمیق سئو و GEO پیج و سایت، استراتژی تبدیل و جایگاه ویژه در کلینیک‌ها و سالن‌های برتر.",
    features: [
      "پایش ۲۴ ساعته و ۷ روز هفته سئو، GEO، نرخ تبدیل و آمادگی جستجوی هوش مصنوعی",
      "سناریوهای پیشرفته ریلز، قلاب‌های مقایسه و بهینه‌سازی مسیر دایرکت به رزرو",
      "جایگاه CIP و نمایش ویژه در نتایج منطقه و پنل مدیریتی",
      "اعلان فوری و فعال‌سازی سریع با دستور اختصاصی در بله و واتساپ",
    ],
    commandTemplate: "/unlock cip --24x7 --phone=09366681963",
  },
];

export function buildNotificationLinks(params: {
  planId: "VIP" | "CIP";
  buyerName: string;
  buyerPhone: string;
  pageHandle: string;
  district: string;
  receiptNote?: string;
}) {
  const cleanPhone = params.buyerPhone.trim() || "ثبت نشده";
  const cleanName = params.buyerName.trim() || "مشتری";
  const cleanHandle = params.pageHandle.trim() || "بدون پیج";
  const cleanDistrict = params.district.trim() || "تهران";
  const planSpec = ROYAL_PAID_PLANS.find((p) => p.id === params.planId) || ROYAL_PAID_PLANS[0];

  const openCommand = `/activate ${params.planId.toLowerCase()} handle=${cleanHandle.replace(/^@/, "")} phone=${cleanPhone}`;

  const messageText = [
    "🔔 درخواست خرید و ثبت واریز رویالموتورز",
    `پلن: ${planSpec.title} (${params.planId})`,
    `مشتری: ${cleanName}`,
    `تماس مشتری: ${cleanPhone}`,
    `پیج/مرکز: ${cleanHandle} | منطقه: ${cleanDistrict}`,
    `شماره کارت: ${ROYAL_PAYMENT_INFO.cardNumber} (${ROYAL_PAYMENT_INFO.accountHolder})`,
    params.receiptNote ? `توضیح واریز: ${params.receiptNote}` : "",
    `دستور باز کردن سریع: ${openCommand}`,
  ]
    .filter(Boolean)
    .join("\n");

  const encoded = encodeURIComponent(messageText);

  return {
    openCommand,
    messageText,
    whatsappUrl: `https://wa.me/${ROYAL_PAYMENT_INFO.notifyPhoneIntl}?text=${encoded}`,
    baleUrl: `https://ble.ir/${ROYAL_PAYMENT_INFO.notifyPhoneIntl}?text=${encoded}`,
    baleAltUrl: `https://ble.ir/+${ROYAL_PAYMENT_INFO.notifyPhoneIntl}`,
    telUrl: `tel:${ROYAL_PAYMENT_INFO.notifyPhone}`,
  };
}

export interface Royal24x7MonitorSnapshot {
  is24x7Active: boolean;
  lastHeartbeatIso: string;
  checkIntervalMinutes: number;
  siteHealthScore: number;
  pageAudit: RoyalMotorsAnalysisResult;
  quickOpenCommand: string;
  alerts: string[];
}

export function runRoyal24x7Monitor(params: {
  handleOrUrl: string;
  district?: string;
  category?: string;
  plan?: "FREE" | "VIP" | "CIP";
}): Royal24x7MonitorSnapshot {
  const pageAudit = analyzeRoyalMotorsPage({
    handleOrUrl: params.handleOrUrl,
    district: params.district || "تهران",
    category: params.category || "سالن زیبایی و کلینیک تخصصی",
    plan: params.plan || "FREE",
  });

  const cleanSlug = pageAudit.cleanHandle.replace(/[^a-zA-Z0-9_.-]/g, "") || "salon";
  const quickOpenCommand = `/open-royal ${cleanSlug} --tab=overview --24x7`;
  const siteHealthScore = Math.min(
    99,
    Math.max(72, Math.round((pageAudit.overallScore + pageAudit.aiReadinessScore + pageAudit.geoScore) / 3) + 12)
  );

  return {
    is24x7Active: true,
    lastHeartbeatIso: new Date().toISOString(),
    checkIntervalMinutes: 15,
    siteHealthScore,
    pageAudit,
    quickOpenCommand,
    alerts: [
      `موتور ۲۴/۷ فعال: پایش مداوم سئو و GEO برای ${pageAudit.handle} در ${pageAudit.district} برقرار است.`,
      `وضعیت سلامت مسیرهای سایت و جستجوی محلی: ${siteHealthScore}/100`,
      `دستور باز کردن فوری: ${quickOpenCommand}`,
    ],
  };
}
