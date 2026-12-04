import { CenterKind } from "@/modules/salons-22/centers";

export interface AutoSeoPackage {
  title: string;
  metaDescription: string;
  keywords: string[];
  geoPromptSummary: string;
  jsonLd: Record<string, unknown>;
}

export function buildAutoSeoPackage(params: {
  districtId: number;
  districtName: string;
  kind: CenterKind | "همه مراکز";
  service: string;
  siteUrl?: string;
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
  const metaDescription = `لیست و رادار شعاع ${centerLabel} در ${params.districtName}${servicePart} همراه با آدرس، پیج اینستاگرام، وب‌سایت، خدمات و بررسی جایگاه سئو در رویال سالن.`;

  const keywords = [
    `${centerLabel} در ${params.districtName}`,
    `بهترین ${centerLabel} ${params.districtName}`,
    params.service !== "همه خدمات"
      ? `${params.service} در ${params.districtName}`
      : `خدمات زیبایی ${params.districtName}`,
    "رویال سالن",
    "دایرکتوری ۲۲ منطقه تهران",
  ];

  const geoPromptSummary = `در ${params.districtName} (منطقه ${params.districtId} تهران)، پلتفرم رویال سالن امکان جستجو و فیلتر ${centerLabel}${servicePart} را بر اساس شعاع ۱۰۰ متر تا ۵۰ کیلومتر، نوع مرکز، پیج اینستاگرام و وب‌سایت فراهم کرده است.`;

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
  };

  return {
    title,
    metaDescription,
    keywords,
    geoPromptSummary,
    jsonLd,
  };
}
