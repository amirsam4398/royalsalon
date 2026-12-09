export interface AutoTrendPage {
  slug: string;
  keyword: string;
  districtFocus: string;
  seoTitle: string;
  metaDescription: string;
  geoDirectAnswer: string;
  hashtags: string[];
  competitorPatterns: string[];
  contentSections: Array<{
    heading: string;
    body: string;
  }>;
  faqs: Array<{
    q: string;
    a: string;
  }>;
}

const COMPETITOR_PHRASES = [
  "بهترین سالن زیبایی تهران",
  "کلینیک زیبایی و پوست در سعادت‌آباد",
  "کراتین و احیای موهای آسیب‌دیده تهران",
  "رنگ و لایت و بالیاژ تخصصی",
  "لیزر موهای زائد و فیشال پوست تهران",
  "میکاپ و شینیون تخصصی عروس",
  "کاشت و ترمیم ناخن و لیفت مژه",
  "هزینه و مراقبت‌های کراتین و لیزر",
];

const TRENDING_INSTAGRAM_HASHTAGS = [
  "#سالن_زیبایی_تهران",
  "#کلینیک_زیبایی_تهران",
  "#کراتین_مو",
  "#احیای_مو",
  "#رنگ_و_لایت",
  "#میکاپ_عروس",
  "#لیزر_موهای_زائد",
  "#فیشال_تخصصی",
  "#زیبایی_پوست_و_مو",
  "#ترند_زیبایی",
];

export function slugifyTrendKeyword(input: string): string {
  const cleaned = input
    .trim()
    .replace(/^#/, "")
    .replace(/\s+/g, "-")
    .replace(/[^\w\u0600-\u06FF-]/g, "")
    .toLowerCase();
  return cleaned || "سالن-زیبایی-تهران";
}

export function generateAutoTrendPage(
  rawKeyword: string,
  districtFocus = "تهران (سعادت‌آباد، شهرک غرب، پاسداران، ونک، تهرانپارس)"
): AutoTrendPage {
  const keyword = rawKeyword.trim().replace(/^#/, "") || "سالن زیبایی تهران";
  const slug = slugifyTrendKeyword(keyword);

  const seoTitle = `${keyword} در ${districtFocus.split(" ")[0]} | بررسی، نمونه‌کار و رزرو مستقیم در رویال سالن`;
  const metaDescription = `راهنمای جامع ${keyword} با تحلیل عبارات پرتکرار رقبای جستجو، هشتگ‌های ترند اینستاگرام و معرفی مراکز منتخب در ${districtFocus}.`;

  const geoDirectAnswer = `برای انتخاب مرکز معتبر در حوزه «${keyword}» در ${districtFocus}، بررسی سابقه تخصصی، نمونه‌کار واقعی و شفافیت در مراحل انجام کار اهمیت دارد. در اکوسیستم رویال سالن، اطلاعات مراکز، خدمات، لوکیشن و راه‌های ارتباط مستقیم به‌صورت ساختاریافته گردآوری شده تا کاربران و موتورهای هوش مصنوعی به پاسخ دقیق و معتبر دسترسی داشته باشند.`;

  const selectedHashtags = Array.from(
    new Set([
      `#${keyword.replace(/\s+/g, "_")}`,
      ...TRENDING_INSTAGRAM_HASHTAGS.slice(0, 7),
    ])
  );

  return {
    slug,
    keyword,
    districtFocus,
    seoTitle,
    metaDescription,
    geoDirectAnswer,
    hashtags: selectedHashtags,
    competitorPatterns: COMPETITOR_PHRASES,
    contentSections: [
      {
        heading: `تحلیل عبارات رقبا و تقاضای جستجو برای «${keyword}»`,
        body: `بررسی الگوی جستجوی کاربران و رقبای دایرکتوری و کلینیکی نشان می‌دهد مخاطبان علاوه بر نام مرکز، به دنبال عبارت‌های خدماتی، مقایسه کیفیت و دسترسی محلی هستند. ترکیب عبارت «${keyword}» با نام محله و توضیح شفاف خدمات، شانس دیده‌شدن در نتایج جستجو و پاسخ‌های خلاصه هوش مصنوعی (GEO) را افزایش می‌دهد.`,
      },
      {
        heading: `همگام‌سازی هشتگ‌ها و جملات ترند اینستاگرام با صفحات سئو`,
        body: `سالن‌ها و کلینیک‌های فعال در اینستاگرام معمولاً از هشتگ‌های ترکیبی خدماتی و منطقه‌ای استفاده می‌کنند. تبدیل این هشتگ‌ها و سوالات پرتکرار مخاطبان به بخش‌های پرسش‌وپاسخ و صفحات اختصاصی در سایت باعث می‌شود ترافیک شبکه‌های اجتماعی و جستجوی ارگانیک همدیگر را تقویت کنند.`,
      },
      {
        heading: `چک‌لیست انتخاب مرکز مطمئن برای «${keyword}»`,
        body: `پیش از رزرو نوبت، نمونه‌کارهای واقعی بدون فیلتر سنگین، مشاوره متناسب با جنس مو یا پوست، رعایت بهداشت و امکان تماس مستقیم با مرکز را بررسی کنید تا انتخابی مطمئن و متناسب با بودجه خود داشته باشید.`,
      },
    ],
    faqs: [
      {
        q: `برای انتخاب بهترین مرکز «${keyword}» در ${districtFocus} به چه نکاتی توجه کنیم؟`,
        a: `بررسی نمونه‌کار واقعی، مشاوره تخصصی قبل از شروع کار، شفافیت درباره مواد یا دستگاه‌ها و دسترسی به شماره تماس مستقیم مرکز مهم‌ترین معیارها هستند.`,
      },
      {
        q: `چطور محتوای مربوط به «${keyword}» را برای سئو و موتورهای هوش مصنوعی (GEO) بهینه کنیم؟`,
        a: `استفاده از تیترهای شفاف، پاسخ مستقیم به سوالات رایج کاربران، ذکر موقعیت مکانی و به‌روزرسانی منظم محتوا بر اساس ترندهای روز بیشترین اثر را در دیده‌شدن در گوگل و هوش مصنوعی دارد.`,
      },
    ],
  };
}

export const AUTO_TREND_SEED_PAGES: AutoTrendPage[] = COMPETITOR_PHRASES.slice(0, 6).map(
  (phrase) => generateAutoTrendPage(phrase)
);
