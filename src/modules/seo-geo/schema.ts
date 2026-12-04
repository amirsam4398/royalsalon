import { ALL_220_SALONS, TEHRAN_DISTRICTS } from "@/modules/salons-22/data";

export function generateRoyalSalonJsonLd(baseUrl: string) {
  const topSalons = ALL_220_SALONS.slice(0, 30).map((salon, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "BeautySalon",
      name: salon.name,
      areaServed: {
        "@type": "AdministrativeArea",
        name: salon.districtName,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: salon.address,
        addressLocality: "تهران",
        addressRegion: "استان تهران",
        addressCountry: "IR",
      },
      telephone: salon.phone || "+989366681963",
      sameAs: [
        salon.instagram ? `https://instagram.com/${salon.instagram}` : null,
        salon.website || null,
      ].filter(Boolean),
      knowsAbout: salon.services,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "رویال سالن | Royal Salon",
        url: baseUrl,
        description:
          "مرجع جامع معرفی سالن‌های زیبایی در ۲۲ منطقه تهران همراه با جستجوی شعاعی ۱۰۰ متر تا ۵۰ کیلومتر، نبض سئو و GEO و میز هوشمند مشتری.",
        telephone: "+989366681963",
        areaServed: TEHRAN_DISTRICTS.map((d) => ({
          "@type": "AdministrativeArea",
          name: d.name,
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${baseUrl}/#salons-list`,
        name: "لیست سالن‌های زیبایی ۲۲ منطقه تهران",
        numberOfItems: ALL_220_SALONS.length,
        itemListElement: topSalons,
      },
    ],
  };
}
