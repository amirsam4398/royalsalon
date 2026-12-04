export const SERVICE_CATEGORIES = [
  "همه خدمات",
  "عروس سرا",
  "رنگ و لایت",
  "کراتین و احیا",
  "خدمات ناخن",
  "فیشیال و پوست",
  "میکاپ و شینیون",
  "مژه و ابرو",
] as const;

export function buildSalonSeoBrief(params: {
  salonName: string;
  districtName: string;
  services: string[];
}) {
  const srvText = params.services.join("، ");
  return {
    geoSummary: `تحلیل GEO برای ${params.salonName} در ${params.districtName}: تمرکز بر عبارت‌های جستجوی محلی، خدمات ${srvText} و ساختار پاسخ‌گویی شفاف برای موتورهای هوش مصنوعی.`,
    seoChecklist: [
      "تطابق نام سالن و محدوده محله در عنوان و توضیحات",
      "نمایش شفاف آدرس، راه ارتباطی و خدمات تخصصی",
      "به‌روزرسانی منظم محتوای آموزشی و نمونه‌کارها",
    ],
  };
}
