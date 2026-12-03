import { SAMPLE_SALONS } from "@/modules/salons-22/data";

export function generateRoyalSalonJsonLd(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "رویال سالن | پلتفرم هوشمند سئو، GEO و معرفی سالن‌های زیبایی تهران",
        description:
          "مرجع تخصصی رشد پیج اینستاگرام، سئو وب‌سایت و معرفی برترین سالن‌های زیبایی در ۲۲ منطقه تهران",
        inLanguage: "fa-IR",
      },
      {
        "@type": "ItemList",
        name: "فهرست سالن‌های زیبایی منتخب ۲۲ منطقه تهران",
        numberOfItems: SAMPLE_SALONS.length,
        itemListElement: SAMPLE_SALONS.map((salon, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "BeautySalon",
            name: salon.name,
            address: {
              "@type": "PostalAddress",
              addressLocality: "تهران",
              addressRegion: salon.districtName,
              streetAddress: salon.address,
              addressCountry: "IR",
            },
            telephone: salon.phone,
            sameAs: [`https://instagram.com/${salon.instagram}`],
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "رویال سالن چگونه باعث افزایش مشتری سالن‌های زیبایی می‌شود؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "رویال سالن با بهینه‌سازی هم‌زمان پیج اینستاگرام، سئوی محلی (Local SEO) و ساختار GEO برای موتورهای هوش مصنوعی، سالن‌های زیبایی را در جستجوهای هر ۲۲ منطقه تهران در رتبه اول دیده‌شدن قرار می‌دهد.",
            },
          },
        ],
      },
    ],
  };
}
