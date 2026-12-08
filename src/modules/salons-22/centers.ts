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

export interface RichDirectoryEntry {
  id: string;
  name: string;
  kind: "سالن زیبایی" | "کلینیک زیبایی";
  district: number;
  districtName: string;
  address: string;
  phone: string;
  instagram: string;
  services: string[];
  tier: "CIP" | "VIP" | "عمومی";
  stars: number;
  seoScore: number;
  geoScore: number;
  sampleTitle: string;
  sampleImage: string;
  seoGeo247?: boolean;
}

export const RICH_DIRECTORY_ENTRIES: RichDirectoryEntry[] = [
  {
    id: "betisa-cip-main",
    name: "سالن زیبایی بتی سا (Betisa Salon)",
    kind: "سالن زیبایی",
    district: 2,
    districtName: "منطقه ۲ (سعادت‌آباد، شهرک غرب)",
    address: "تهران، سعادت‌آباد، بلوار اصلی",
    phone: "09190358813",
    instagram: "@betisaaa_salon",
    services: ["رنگ و لایت تخصصی", "کراتین و احیا", "میکاپ VIP", "خدمات ناخن و مژه"],
    tier: "CIP",
    stars: 5,
    seoScore: 96,
    geoScore: 95,
    sampleTitle: "رنگ، لایت و احیای تخصصی مو — سئو و GEO 24/7",
    sampleImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700&q=80",
    seoGeo247: true,
  },
  {
    id: "cl-1",
    name: "کلینیک پوست، مو و لیزر رادیکا",
    kind: "کلینیک زیبایی",
    district: 1,
    districtName: "منطقه ۱ (تجریش، نیاوران، زعفرانیه)",
    address: "زعفرانیه، خیابان آصف، پلاک ۲۸",
    phone: "021-22401100",
    instagram: "@radika_skin_clinic",
    services: ["لیزر الکساندرایت", "تزریق ژل و فیلر", "مزوتراپی مو و صورت"],
    tier: "CIP",
    stars: 5,
    seoScore: 91,
    geoScore: 89,
    sampleTitle: "لیزر موهای زائد و جوانسازی پوست",
    sampleImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=80",
  },
  {
    id: "cl-2",
    name: "کلینیک زیبایی و جوانسازی سپیدآفرین",
    kind: "کلینیک زیبایی",
    district: 2,
    districtName: "منطقه ۲ (سعادت‌آباد، شهرک غرب)",
    address: "شهرک غرب، بلوار فرحزادی، پلاک ۶۲",
    phone: "021-88562210",
    instagram: "@sepidaferin_clinic",
    services: ["هایفوتراپی", "بوتاکس و زاویه‌سازی فک", "فیشال درمانی"],
    tier: "VIP",
    stars: 4,
    seoScore: 86,
    geoScore: 84,
    sampleTitle: "لیفت و جوانسازی غیرتهاجمی صورت",
    sampleImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=700&q=80",
  },
  {
    id: "cl-3",
    name: "کلینیک تخصصی پوست و لیزر آترینا",
    kind: "کلینیک زیبایی",
    district: 3,
    districtName: "منطقه ۳ (ونک، جردن، پاسداران)",
    address: "پاسداران، بوستان دوم، پلاک ۴۱",
    phone: "021-22583340",
    instagram: "@atrina_derma_clinic",
    services: ["لیزر موهای زائد", "مزونیدلینگ", "پاکسازی و آبرسانی"],
    tier: "CIP",
    stars: 5,
    seoScore: 90,
    geoScore: 88,
    sampleTitle: "پروتکل درمان لک و شفافیت پوست",
    sampleImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=700&q=80",
  },
  {
    id: "cl-4",
    name: "کلینیک زیبایی و لیزر شرق تهران (پارس مهر)",
    kind: "کلینیک زیبایی",
    district: 4,
    districtName: "منطقه ۴ (تهرانپارس، هروی)",
    address: "تهرانپارس، فلکه دوم، خیابان جشنواره، پلاک ۱۹",
    phone: "021-77884450",
    instagram: "@parsmehr_clinic",
    services: ["لیزر مو", "تزریق ژل لب و چانه", "فیشال تخصصی"],
    tier: "VIP",
    stars: 4,
    seoScore: 82,
    geoScore: 80,
    sampleTitle: "لیزر تخصصی و مراقبت پوست",
    sampleImage: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=80",
  },
  {
    id: "cl-5",
    name: "کلینیک پوست، مو و زیبایی نوین‌طب",
    kind: "کلینیک زیبایی",
    district: 5,
    districtName: "منطقه ۵ (پونک، صادقیه، جنت‌آباد)",
    address: "صادقیه، آیت‌الله کاشانی، پلاک ۱۱۲",
    phone: "021-44095560",
    instagram: "@novinteb_clinic",
    services: ["لیزر موهای زائد", "مزوتراپی", "بوتاکس پیشانی و چشم"],
    tier: "VIP",
    stars: 4,
    seoScore: 84,
    geoScore: 81,
    sampleTitle: "مزوتراپی و تقویت رشد مو",
    sampleImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=80",
  },
  {
    id: "cl-6",
    name: "کلینیک تخصصی زیبایی و لیزر ارغوان",
    kind: "کلینیک زیبایی",
    district: 6,
    districtName: "منطقه ۶ (ولیعصر، فاطمی، انقلاب)",
    address: "بلوار کشاورز، بین فلسطین و وصال، پلاک ۱۵۴",
    phone: "021-88976670",
    instagram: "@arghavan_skin_t6",
    services: ["لیزر مو", "فیشال کلینیکال", "تزریق فیلر"],
    tier: "عمومی",
    stars: 4,
    seoScore: 78,
    geoScore: 76,
    sampleTitle: "فیشال تخصصی و لایه‌برداری اصولی",
    sampleImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=80",
  },
  {
    id: "cl-7",
    name: "کلینیک پوست و لیزر سروش",
    kind: "کلینیک زیبایی",
    district: 7,
    districtName: "منطقه ۷ (سهروردی، شریعتی، مفتح)",
    address: "سهروردی شمالی، خیابان هویزه، پلاک ۳۳",
    phone: "021-88747780",
    instagram: "@soroush_derma_t7",
    services: ["لیزر موهای زائد", "مزوتراپی", "جوانسازی"],
    tier: "عمومی",
    stars: 3,
    seoScore: 75,
    geoScore: 74,
    sampleTitle: "خدمات تخصصی پوست و لیزر",
    sampleImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=700&q=80",
  },
  {
    id: "cl-8",
    name: "کلینیک زیبایی و لیزر آفتاب نارمک",
    kind: "کلینیک زیبایی",
    district: 8,
    districtName: "منطقه ۸ (نارمک، هفت‌حوض)",
    address: "نارمک، خیابان دردشت، پلاک ۶۷",
    phone: "021-77928890",
    instagram: "@aftab_narmak_clinic",
    services: ["لیزر مو", "تزریق ژل و بوتاکس", "فیشال"],
    tier: "VIP",
    stars: 4,
    seoScore: 81,
    geoScore: 79,
    sampleTitle: "لیزر مو و جوانسازی پوست",
    sampleImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=700&q=80",
  },
  {
    id: "sl-9",
    name: "سالن زیبایی و عروس‌سرای ترنم",
    kind: "سالن زیبایی",
    district: 2,
    districtName: "منطقه ۲ (سعادت‌آباد، شهرک غرب)",
    address: "سعادت‌آباد، میدان کاج، سرو شرقی، پلاک ۴۵",
    phone: "021-22089911",
    instagram: "@taranom_beauty_t2",
    services: ["میکاپ و شینیون عروس", "رنگ و مش", "خدمات ناخن"],
    tier: "VIP",
    stars: 4,
    seoScore: 85,
    geoScore: 83,
    sampleTitle: "میکاپ و شینیون عروس و مجلسی",
    sampleImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=80",
  },
  {
    id: "sl-10",
    name: "سالن تخصصی رنگ و کراتین دیبا",
    kind: "سالن زیبایی",
    district: 3,
    districtName: "منطقه ۳ (ونک، جردن، پاسداران)",
    address: "ونک، خیابان ملاصدرا، پلاک ۸۲",
    phone: "021-88041234",
    instagram: "@diba_hair_t3",
    services: ["بالیاژ و سامبره", "کراتین و پروتئین‌تراپی", "کوپ تخصصی"],
    tier: "CIP",
    stars: 5,
    seoScore: 89,
    geoScore: 87,
    sampleTitle: "بالیاژ تخصصی و کراتین ماندگار",
    sampleImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700&q=80",
  },
  {
    id: "sl-11",
    name: "سالن زیبایی و خدمات ناخن مه‌سیما",
    kind: "سالن زیبایی",
    district: 5,
    districtName: "منطقه ۵ (پونک، صادقیه، جنت‌آباد)",
    address: "جنت‌آباد مرکزی، مخبری، پلاک ۵۱",
    phone: "021-44456789",
    instagram: "@mahsima_nail_t5",
    services: ["کاشت و ترمیم ناخن", "پدیکور و اسپا", "لیفت و لمینت مژه"],
    tier: "عمومی",
    stars: 4,
    seoScore: 77,
    geoScore: 75,
    sampleTitle: "طراحی و کاشت ناخن ظریف",
    sampleImage: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=80",
  },
  {
    id: "sl-12",
    name: "سالن زیبایی و آرایش دائم گل‌ناز",
    kind: "سالن زیبایی",
    district: 4,
    districtName: "منطقه ۴ (تهرانپارس، هروی)",
    address: "هروی، خیابان وفامنش، پلاک ۲۷",
    phone: "021-22965432",
    instagram: "@golnaz_pmu_t4",
    services: ["میکروبلیدینگ و فیبروز ابرو", "میکاپ", "رنگ مو"],
    tier: "VIP",
    stars: 4,
    seoScore: 83,
    geoScore: 80,
    sampleTitle: "طراحی ابرو و میکاپ حرفه‌ای",
    sampleImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=700&q=80",
  }
];
