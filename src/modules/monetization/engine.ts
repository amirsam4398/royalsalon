import { PlanTier, StoredLeadRecord } from "@/modules/db/store";

export interface PlanConfig {
  tier: PlanTier;
  title: string;
  priceToman: number;
  priceFormatted: string;
  visibilityBoost: string;
  features: string[];
}

export const MONETIZATION_PLANS: Record<PlanTier, PlanConfig> = {
  عمومی: {
    tier: "عمومی",
    title: "پلن عمومی (ورود رایگان / پایه)",
    priceToman: 0,
    priceFormatted: "رایگان",
    visibilityBoost: "نمایش استاندارد در لیست منطقه",
    features: [
      "ثبت نام، آدرس و شماره تماس در دایرکتوری",
      "نمایش در فیلتر منطقه و خدمات",
      "امکان ارتقا به VIP یا CIP در هر لحظه",
    ],
  },
  VIP: {
    tier: "VIP",
    title: "پلن VIP (رشد و جذب مشتری منطقه‌ای)",
    priceToman: 1890000,
    priceFormatted: "۱,۸۹۰,۰۰۰ تومان",
    visibilityBoost: "اولویت نمایش بالا + بج VIP + لینک اینستاگرام و سایت",
    features: [
      "قرارگیری در اولویت بالای نتایج منطقه و شعاع",
      "نمایش مستقیم پیج اینستاگرام، وب‌سایت و خدمات کلیدی",
      "گزارش کلیک و لید + پیام آماده جذب مشتری در بله و واتساپ",
    ],
  },
  CIP: {
    tier: "CIP",
    title: "پلن CIP (سلطه کامل سئو، GEO و برندینگ منطقه‌ای)",
    priceToman: 4490000,
    priceFormatted: "۴,۴۹۰,۰۰۰ تومان",
    visibilityBoost: "بالاترین جایگاه + بهینه‌سازی اختصاصی سئو و هوش مصنوعی (GEO)",
    features: [
      "صدرنشینی در لیست، نقشه و پیشنهادهای ویژه منطقه",
      "تولید ساختار سئو و GEO اختصاصی برای جستجوی گوگل و هوش مصنوعی",
      "مدیریت لید، پیگیری سفارش و خروجی گزارش اختصاصی",
    ],
  },
};

export function buildOutreachPitch(params: {
  centerName: string;
  districtName: string;
  plan: PlanTier;
  phone?: string;
}): string {
  const cfg = MONETIZATION_PLANS[params.plan];
  const contactLine = params.phone ? `شماره تماس: ${params.phone}\n` : "";
  return (
    `سلام و وقت بخیر خدمت مدیریت «${params.centerName}» در ${params.districtName} 🌸\n` +
    `در سامانه «رویال سالن» امکان دیده‌شدن هدفمند شما در جستجوهای محلی، نقشه شعاعی و سئو/هوش مصنوعی فعال است.\n` +
    `پیشنهاد ویژه برای رشد سریع‌تر جذب مشتری: ${cfg.title} (${cfg.priceFormatted}).\n` +
    `${contactLine}` +
    `برای فعال‌سازی سریع یا دریافت گزارش وضعیت منطقه‌ای خود همین‌جا پیام دهید.`
  );
}

export function calculateRevenueSummary(params: {
  leads: StoredLeadRecord[];
  clicksByTarget: Record<string, number>;
}) {
  const totalClicks = Object.values(params.clicksByTarget).reduce(
    (sum, n) => sum + (Number(n) || 0),
    0
  );
  const potentialRevenueToman = params.leads.reduce(
    (sum, item) => sum + (Number(item.amountToman) || 0),
    0
  );
  const confirmedRevenueToman = params.leads
    .filter((item) => item.status === "تایید شده")
    .reduce((sum, item) => sum + (Number(item.amountToman) || 0), 0);

  const conversionRatePercent =
    totalClicks > 0
      ? Number(((params.leads.length / totalClicks) * 100).toFixed(1))
      : params.leads.length > 0
      ? 100
      : 0;

  return {
    totalLeads: params.leads.length,
    totalClicks,
    potentialRevenueToman,
    confirmedRevenueToman,
    conversionRatePercent,
  };
}
