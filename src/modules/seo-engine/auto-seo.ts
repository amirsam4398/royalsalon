import { CenterKind } from "@/modules/salons-22/centers";

export interface AutoSeoPackage {
  title: string;
  metaDescription: string;
  keywords: string[];
  geoPromptSummary: string;
  geoChecklist: string[];
  sampleAiQueries: string[];
  jsonLd: Record<string, unknown>;
}

export function buildAutoSeoPackage(params: {
  districtId: number;
  districtName: string;
  kind: CenterKind | "همه مراکز";
  service: string;
  siteUrl?: string;
  averageRating?: number;
  totalPolls?: number;
}): AutoSeoPackage {
  const siteUrl = (params.siteUrl || "https://royalsalon-gray.vercel.app").replace(
    /\/+$/,
    ""
  );
  const centerLabel =
    params.kind === "همه مراکز"
      ? "سالن زیبایی و کلینیک زیبایی"
      : params.kind;
  const servicePart =
    params.service && params.service !== "همه خدمات"
      ? ` با تخصص ${params.service}`
      : "";

  const title = `${centerLabel} در ${params.districtName}${servicePart} | رویال سالن`;
  const metaDescription = `لیست و رادار شعاع ${centerLabel} در ${params.districtName}${servicePart} همراه با آدرس، پیج اینستاگرام، وب‌سایت، خدمات، نظرسنجی واقعی و تحلیل GEO در رویال سالن.`;

  const keywords = [
    `${centerLabel} در ${params.districtName}`,
    `بهترین ${centerLabel} ${params.districtName}`,
    params.service !== "همه خدمات"
      ? `${params.service} در ${params.districtName}`
      : `خدمات زیبایی ${params.districtName}`,
    `کلینیک و سالن زیبایی ${params.districtName}`,
    "رویال سالن",
    "دایرکتوری ۲۲ منطقه تهران",
  ];

  const ratingNote =
    params.totalPolls && params.totalPolls > 0
      ? `بر اساس ${params.totalPolls} نظر ثبت‌شده با میانگین امتیاز ${params.averageRating || 0} از ۵، `
      : "";

  const geoPromptSummary = `${ratingNote}در ${params.districtName} (منطقه ${params.districtId} تهران)، پلتفرم رویال سالن امکان جستجو و مقایسه ${centerLabel}${servicePart} را بر اساس شعاع ۱۰۰ متر تا ۵۰ کیلومتر، نوع مرکز، نمونه‌کارها، نظرسنجی کاربران و وضعیت سئو/GEO فراهم کرده است.`;

  const geoChecklist = [
    `ثبت دقیق نام مرکز، محدوده ${params.districtName} و خدمات تخصصی (${params.service}) برای تطابق با پرسش‌های محلی کاربران در هوش مصنوعی`,
    "استفاده از عبارات توصیفی شفاف درباره تجربه، تخصص و نمونه‌کارهای واقعی به جای عبارات مبهم",
    "جمع‌آوری نظرسنجی و امتیاز واقعی مشتریان برای تقویت سیگنال اعتماد در توصیه‌های هوش مصنوعی",
    "نگهداری اطلاعات تماس، آدرس، پیج اینستاگرام و وب‌سایت به‌صورت یکپارچه و بدون تناقض",
  ];

  const sampleAiQueries = [
    `بهترین ${centerLabel} در ${params.districtName} کدام است؟`,
    `لیست ${centerLabel}${servicePart} در ${params.districtName} با آدرس و پیج`,
    `مقایسه مراکز زیبایی در ${params.districtName} از نظر خدمات و نظر کاربران`,
  ];

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description: metaDescription,
    url: `${siteUrl}/?district=${params.districtId}`,
    about: {
      "@type": "AdministrativeArea",
      name: `${params.districtName}، تهران، ایران`,
    },
    keywords: keywords.join("، "),
    mainEntity: {
      "@type": "ItemList",
      name: `مراکز ${centerLabel} در ${params.districtName}`,
      description: geoPromptSummary,
    },
  };

  return {
    title,
    metaDescription,
    keywords,
    geoPromptSummary,
    geoChecklist,
    sampleAiQueries,
    jsonLd,
  };
}
