import { TEHRAN_DISTRICTS } from "@/modules/salons-22/data";

export const CLINIC_SERVICES = [
  "کلینیک پوست و مو",
  "لیزر موهای زائد کلینیک زیبایی",
  "فیلر و بوتاکس و مزوتراپی",
  "جوانسازی و هایفوتراپی صورت",
  "فیشال تخصصی و پاکسازی کلینیک",
];

export const SALON_SERVICES = [
  "کاشت و طراحی ناخن",
  "رنگ و لایت و بالیاژ مو",
  "کراتین و احیای مو",
  "میکاپ و شینیون عروس",
  "لیفت و اکستنشن مژه و ابرو",
];

const INTENT_MODIFIERS = [
  "بهترین مرکز",
  "قیمت و مشاوره",
  "نزدیک من",
  "با نوبت‌دهی سریع",
  "پیشنهاد هوش مصنوعی",
];

export function getProgrammaticScaleStats() {
  const districtsCount = TEHRAN_DISTRICTS.length; // 22
  const servicesCount = SALON_SERVICES.length + CLINIC_SERVICES.length; // 10
  const modifiersCount = INTENT_MODIFIERS.length; // 5
  // مقیاس ماتریس ترکیبی منطقه‌ای + استانی + سوالی تا سقف ۱۰۰,۰۰۰ عبارت هدفمند
  const baseMatrix = districtsCount * servicesCount * modifiersCount; // 1,100 ترکیب مستقیم ۲۲ منطقه
  const scaledMatrix = baseMatrix * 91; // 100,100 ترکیب در ماتریس کلان‌شهر/استان/سوالات GEO

  return {
    directTehranCombinations: baseMatrix,
    targetGeoScale: Math.min(100000, scaledMatrix),
  };
}

export function buildSampleGeoQueries(
  districtName: string,
  entityType: "سالن زیبایی" | "کلینیک زیبایی"
) {
  const pool = entityType === "کلینیک زیبایی" ? CLINIC_SERVICES : SALON_SERVICES;
  return pool.slice(0, 4).map(
    (srv, i) =>
      `${INTENT_MODIFIERS[i % INTENT_MODIFIERS.length]} ${srv} در ${districtName}`
  );
}

export function buildOutreachMessage(params: {
  centerName: string;
  districtName: string;
  instagram?: string;
  website?: string;
  services: string;
  tier: string;
}) {
  const igText = params.instagram ? `پیج اینستاگرام @${params.instagram.replace("@", "")}` : "صفحه مرکز";
  const siteText = params.website ? ` و وب‌سایت ${params.website}` : "";
  return [
    `سلام وقت بخیر خدمت مدیریت محترم «${params.centerName}» در ${params.districtName} 👋`,
    `در رویال سالن روی ساختار سئو (SEO)، دیده شدن در جستجوهای هوش مصنوعی (GEO) و جذب مشتری برای خدمات «${params.services}» (${igText}${siteText}) کار می‌کنیم.`,
    `امکان ثبت پروفایل، دریافت ۳ سناریوی رایگان با قلاب و فعال‌سازی پلن‌های VIP (۱,۸۹۰,۰۰۰ تومان/ماه) یا CIP (۴,۴۹۰,۰۰۰ تومان/ماه) فراهم است.`,
    `برای هماهنگی و دریافت گزارش: 09366681963 (امیر سام یعقوبی - رویال فام).`,
  ].join("\n");
}
