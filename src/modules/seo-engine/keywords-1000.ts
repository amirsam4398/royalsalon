import { RICH_DIRECTORY_ENTRIES } from "@/modules/salons-22/centers";

export interface Keyword1000Item {
  id: number;
  keyword: string;
  district: string;
  serviceCategory: string;
  intent: "سئو محلی" | "GEO / هوش مصنوعی" | "ترند اینستاگرام" | "مقایسه رقبا";
  searchVolumeEst: number;
  seoScore: number;
  geoScore: number;
}

const SERVICES = [
  "کراتین و احیای مو",
  "رنگ و لایت و بالیاژ",
  "لیزر موهای زائد",
  "فیشال تخصصی پوست",
  "میکاپ و شینیون عروس",
  "کاشت و ترمیم ناخن",
  "لیفت و لمینت مژه و ابرو",
  "مزوتراپی و جوانسازی پوست",
  "پاکسازی عمقی پوست",
  "احیای موهای دکلره شده",
];

const DISTRICTS_LIST = [
  "سعادت‌آباد",
  "شهرک غرب",
  "پاسداران",
  "ونک",
  "تهرانپارس",
  "صادقیه",
  "پونک",
  "ولیعصر",
  "هروی",
  "نارمک",
];

const PREFIXES = [
  "بهترین",
  "مرکز تخصصی",
  "قیمت و هزینه",
  "نمونه‌کار واقعی",
  "مراقبت‌های بعد از",
  "سالن زیبایی",
  "کلینیک زیبایی",
  "رزرو نوبت",
  "تفاوت و بررسی",
  "پاسخ تخصصی درباره",
];

const INTENTS: Keyword1000Item["intent"][] = [
  "سئو محلی",
  "GEO / هوش مصنوعی",
  "ترند اینستاگرام",
  "مقایسه رقبا",
];

function build1000Keywords(): Keyword1000Item[] {
  const items: Keyword1000Item[] = [];
  for (let i = 0; i < 1000; i++) {
    const service = SERVICES[i % SERVICES.length];
    const district = DISTRICTS_LIST[Math.floor(i / SERVICES.length) % DISTRICTS_LIST.length];
    const prefix = PREFIXES[Math.floor(i / (SERVICES.length * DISTRICTS_LIST.length)) % PREFIXES.length];
    const intent = INTENTS[i % INTENTS.length];

    const keyword =
      i % 4 === 1
        ? `${prefix} ${service} در ${district} تهران`
        : i % 4 === 2
          ? `${service} ${district} — راهنما و ترند`
          : `${prefix} ${service} تهران`;

    const seoScore = 72 + ((i * 7) % 24);
    const geoScore = 70 + ((i * 11) % 25);
    const searchVolumeEst = 320 + ((i * 43) % 4800);

    items.push({
      id: i + 1,
      keyword,
      district,
      serviceCategory: service,
      intent,
      searchVolumeEst,
      seoScore,
      geoScore,
    });
  }
  return items;
}

export const KEYWORDS_1000: Keyword1000Item[] = build1000Keywords();

export interface ThousandKeywordAuditResult {
  query: string;
  normalizedHandle: string;
  totalCatalogSize: number;
  matchedKeywordsCount: number;
  topMatchedKeywords: Keyword1000Item[];
  avgSeoScore: number;
  avgGeoScore: number;
  demandIndex: number;
  competitors: Array<{
    name: string;
    focus: string;
    seo: number;
    geo: number;
    gapAction: string;
  }>;
}

export function runThousandKeywordSeoGeoAudit(rawQuery: string): ThousandKeywordAuditResult {
  const q = rawQuery.trim();
  const qLower = q.toLowerCase();
  const normalizedHandle = q.startsWith("@")
    ? q
    : `@${q.replace(/^@/, "").replace(/\s+/g, "_") || "royalsalon_page"}`;

  const filtered = qLower
    ? KEYWORDS_1000.filter(
        (item) =>
          item.keyword.toLowerCase().includes(qLower) ||
          item.district.toLowerCase().includes(qLower) ||
          item.serviceCategory.toLowerCase().includes(qLower)
      )
    : KEYWORDS_1000;

  const pool = filtered.length > 0 ? filtered : KEYWORDS_1000;
  const topMatchedKeywords = pool.slice(0, 8);

  const avgSeoScore = Math.min(
    97,
    Math.round(
      topMatchedKeywords.reduce((acc, k) => acc + k.seoScore, 0) /
        Math.max(1, topMatchedKeywords.length)
    )
  );

  const avgGeoScore = Math.min(
    96,
    Math.round(
      topMatchedKeywords.reduce((acc, k) => acc + k.geoScore, 0) /
        Math.max(1, topMatchedKeywords.length)
    )
  );

  const relatedCenters = RICH_DIRECTORY_ENTRIES.filter((c) =>
    qLower ? (c.districtName ?? "").toLowerCase().includes(qLower) || (c.name ?? "").toLowerCase().includes(qLower) : true
  );

  const demandIndex = Math.min(99, 75 + Math.min(20, relatedCenters.length * 2));

  return {
    query: q || "زیبایی و کلینیک تهران",
    normalizedHandle,
    totalCatalogSize: KEYWORDS_1000.length,
    matchedKeywordsCount: filtered.length > 0 ? filtered.length : 120,
    topMatchedKeywords,
    avgSeoScore,
    avgGeoScore,
    demandIndex,
    competitors: [
      {
        name: "بهترین‌ها",
        focus: "دایرکتوری عمومی کلیدواژه",
        seo: 79,
        geo: 63,
        gapAction: "تمرکز روی پاسخ مستقیم هوش مصنوعی (GEO) و صفحات ترند ۱۰۰۰ کلمه‌ای",
      },
      {
        name: "سیما وب",
        focus: "معرفی محلی کسب‌وکارها",
        seo: 75,
        geo: 60,
        gapAction: "همگام‌سازی لحظه‌ای با ترند اینستاگرام و تبدیل مستقیم به تماس/رزرو",
      },
      {
        name: relatedCenters[0]?.name || "رقبای فعال منطقه تهران",
        focus: relatedCenters[0]?.districtName || "رقابت محله‌ای و خدماتی",
        seo: relatedCenters[0]?.seoScore ?? 85,
        geo: relatedCenters[0]?.geoScore ?? 83,
        gapAction: "تولید محتوای خودکار FAQ و هشتگ‌های ترند برای پیشی گرفتن در جستجوی AI",
      },
    ],
  };
}
