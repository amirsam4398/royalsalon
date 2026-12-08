import { ALL_220_SALONS, TEHRAN_DISTRICTS } from "@/modules/salons-22/data";
import { DISTRICT_COORDS } from "@/modules/salons-22/coords";
import { SalonItem } from "@/modules/salons-22/types";

export type CenterKind = "سالن زیبایی" | "کلینیک زیبایی";

export interface DirectoryCenter extends SalonItem {
  kind: CenterKind;
}

interface ClinicBlueprint {
  suffix: string;
  services: string[];
  experience: string;
  instagramPrefix: string;
  hasWebsite: boolean;
  verified: boolean;
}

const CLINIC_BLUEPRINTS: ClinicBlueprint[] = [
  {
    suffix: "کلینیک پوست، مو و لیزر",
    services: ["لیزر موهای زائد", "فیشال تخصصی", "مزوتراپی"],
    experience: "۸ سال سابقه",
    instagramPrefix: "clinic_skin_laser",
    hasWebsite: true,
    verified: true,
  },
  {
    suffix: "مرکز زیبایی و جوانسازی",
    services: ["فیلر و بوتاکس", "هایفوتراپی", "پاکسازی پوست"],
    experience: "۶ سال سابقه",
    instagramPrefix: "rejuvenation_center",
    hasWebsite: false,
    verified: true,
  },
];

export const ALL_DIRECTORY_CENTERS: DirectoryCenter[] = (() => {
  const baseSalons: DirectoryCenter[] = ALL_220_SALONS.map((s) => ({
    ...s,
    kind: "سالن زیبایی",
  }));

  const generatedClinics: DirectoryCenter[] = [];

  for (const d of TEHRAN_DISTRICTS) {
    const coord = DISTRICT_COORDS[d.id] || { lat: 35.7219, lng: 51.3347 };
    CLINIC_BLUEPRINTS.forEach((bp, idx) => {
      const latOffset =
        (idx === 0 ? 0.0045 : -0.0048) + ((d.id % 3) - 1) * 0.0012;
      const lngOffset =
        (idx === 0 ? -0.0052 : 0.0049) + (d.id % 2 === 0 ? 0.0014 : -0.0014);
      const slug = `d${d.id}-c${idx + 1}`;

      generatedClinics.push({
        id: `clinic-${slug}`,
        name: `${bp.suffix} ${d.name}`,
        district: d.id,
        districtName: d.name,
        address: `${d.name}، بلوار و خیابان اصلی، پلاک ${110 + d.id * 7 + idx * 12}`,
        phone: "09366681963",
        instagram: `${bp.instagramPrefix}_${d.id}`,
        website: bp.hasWebsite
          ? `https://royalsalon.vercel.app/clinic/${slug}`
          : "",
        services: bp.services,
        experience: bp.experience,
        verified: bp.verified,
        lat: Number((coord.lat + latOffset).toFixed(5)),
        lng: Number((coord.lng + lngOffset).toFixed(5)),
        kind: "کلینیک زیبایی",
      });
    });
  }

  return [...baseSalons, ...generatedClinics];
})();

export const EXPANDED_SALONS_AND_CLINICS = [
  {
    id: "clinic-t1",
    name: "کلینیک زیبایی و لیزر پرنیان (فرمانیه)",
    kind: "کلینیک زیبایی" as const,
    district: 1,
    districtName: "منطقه ۱ (تجریش، نیاوران، زعفرانیه)",
    address: "فرمانیه، بلوار اندرزگو، پلاک ۵۴",
    phone: "09366681963",
    instagram: "@parnian_clinic_t1",
    website: "https://royalsalon-gray.vercel.app",
    services: ["لیزر موهای زائد", "تزریق ژل و فیلر", "فیشال و جوانسازی"],
    lat: 35.8012,
    lng: 51.4521,
    verified: true,
    tier: "CIP" as const,
    stars: 5,
    sampleTitle: "جوانسازی و لیزر تخصصی پوست",
    sampleImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
  },
  {
    id: "clinic-t2",
    name: "کلینیک تخصصی پوست و زیبایی روژان (سعادت‌آباد)",
    kind: "کلینیک زیبایی" as const,
    district: 2,
    districtName: "منطقه ۲ (سعادت‌آباد، شهرک غرب)",
    address: "سعادت‌آباد، سرو غربی، پلاک ۷۸",
    phone: "09366681963",
    instagram: "@rozhan_clinic_t2",
    website: "https://royalsalon-gray.vercel.app",
    services: ["هایفوتراپی", "مزوتراپی", "بوتاکس و زاویه‌سازی"],
    lat: 35.7785,
    lng: 51.3712,
    verified: true,
    tier: "VIP" as const,
    stars: 4,
    sampleTitle: "پروتکل جوانسازی و کلاژن‌سازی",
    sampleImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",
  },
  {
    id: "salon-t3",
    name: "سالن زیبایی و رنگ و مش نگارین (جردن)",
    kind: "سالن زیبایی" as const,
    district: 3,
    districtName: "منطقه ۳ (ونک، جردن، پاسداران)",
    address: "جردن، خیابان ناهید شرقی، پلاک ۲۱",
    phone: "09366681963",
    instagram: "@negarin_salon_t3",
    website: "https://royalsalon-gray.vercel.app",
    services: ["بالیاژ و آمبره", "کراتین و احیا", "میکاپ تخصصی"],
    lat: 35.7682,
    lng: 51.4155,
    verified: true,
    tier: "CIP" as const,
    stars: 5,
    sampleTitle: "بالیاژ لایت و احیای مو بدون آسیب",
    sampleImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
  },
  {
    id: "clinic-t5",
    name: "کلینیک پوست، مو و زیبایی آرامش (پونک)",
    kind: "کلینیک زیبایی" as const,
    district: 5,
    districtName: "منطقه ۵ (پونک، صادقیه، جنت‌آباد)",
    address: "پونک، بلوار عدل، پلاک ۳۶",
    phone: "09366681963",
    instagram: "@aramesh_clinic_t5",
    website: "https://royalsalon-gray.vercel.app",
    services: ["لیزر مو", "فیشال کلینیکال", "مزونیدلینگ"],
    lat: 35.7631,
    lng: 51.3354,
    verified: true,
    tier: "VIP" as const,
    stars: 4,
    sampleTitle: "پاکسازی عمقی و آبرسانی پوست",
    sampleImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&q=80",
  },
  {
    id: "salon-t8",
    name: "سالن زیبایی و عروس‌سرای ماهور (نارمک)",
    kind: "سالن زیبایی" as const,
    district: 8,
    districtName: "منطقه ۸ (نارمک، هفت‌حوض)",
    address: "نارمک، میدان هفت‌حوض، خیابان جانبازان، پلاک ۱۴",
    phone: "09366681963",
    instagram: "@mahoor_salon_t8",
    website: "https://royalsalon-gray.vercel.app",
    services: ["میکاپ و شینیون عروس", "کاشت ناخن", "لیفت مژه و ابرو"],
    lat: 35.7348,
    lng: 51.4945,
    verified: true,
    tier: "عمومی" as const,
    stars: 4,
    sampleTitle: "میکاپ و شینیون مدرن",
    sampleImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
  },
  {
    id: "clinic-t10",
    name: "کلینیک زیبایی و لیزر پارسیان (نواب / آزادی)",
    kind: "کلینیک زیبایی" as const,
    district: 10,
    districtName: "منطقه ۱۰ (بریانک، کمیل، نواب)",
    address: "خیابان کمیل، پلاک ۸۸",
    phone: "09366681963",
    instagram: "@parsian_clinic_t10",
    website: "https://royalsalon-gray.vercel.app",
    services: ["لیزر موهای زائد", "فیشال پوست", "تزریق ژل"],
    lat: 35.6915,
    lng: 51.3742,
    verified: true,
    tier: "عمومی" as const,
    stars: 3,
    sampleTitle: "لیزر مو و مراقبت پوست",
    sampleImage: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
  }
];
