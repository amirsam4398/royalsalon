export type CenterKind = "سالن زیبایی" | "کلینیک زیبایی";

export interface DirectoryCenter {
  id: string;
  name: string;
  kind: CenterKind;
  district: number;
  districtName: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  instagram: string;
  website?: string;
  accommodationType?: "پولی" | "رایگان";
  plan?: "CIP" | "VIP" | "عمومی";
  stars?: number;
  votes?: number;
  seoScore?: number;
  geoScore?: number;
  services: string[];
  sampleTitle?: string;
  sampleImage?: string;
  galleryImages?: string[];
  verified?: boolean;
  seoGeo247?: boolean;
  tier?: string;
  isBetisaFlagship?: boolean;
}

const DISTRICTS: Array<{ num: number; label: string; lat: number; lng: number }> = [
  { num: 1, label: "منطقه ۱ (زعفرانیه، نیاوران)", lat: 35.805, lng: 51.415 },
  { num: 2, label: "منطقه ۲ (سعادت‌آباد، شهرک غرب)", lat: 35.782, lng: 51.375 },
  { num: 3, label: "منطقه ۳ (پاسداران، ونک)", lat: 35.768, lng: 51.435 },
  { num: 4, label: "منطقه ۴ (تهرانپارس، هروی)", lat: 35.752, lng: 51.515 },
  { num: 5, label: "منطقه ۵ (صادقیه، پونک)", lat: 35.758, lng: 51.335 },
  { num: 6, label: "منطقه ۶ (ولیعصر، فاطمی)", lat: 35.715, lng: 51.405 },
  { num: 7, label: "منطقه ۷ (سهروردی، شریعتی)", lat: 35.722, lng: 51.442 },
  { num: 8, label: "منطقه ۸ (نارمک)", lat: 35.735, lng: 51.505 },
  { num: 9, label: "منطقه ۹ (آزادی، مهرآباد)", lat: 35.695, lng: 51.315 },
  { num: 10, label: "منطقه ۱۰ (جیحون، هاشمی)", lat: 35.688, lng: 51.358 },
  { num: 11, label: "منطقه ۱۱ (منیریه، جمهوری)", lat: 35.682, lng: 51.395 },
  { num: 12, label: "منطقه ۱۲ (فردوسی، بهارستان)", lat: 35.688, lng: 51.425 },
];

const SALON_NAMES = [
  "سالن زیبایی ترنم", "سالن تخصصی دیبا", "سالن زیبایی مه‌سیما", "سالن زیبایی گل‌ناز",
  "سالن عروس مهتاب", "سالن زیبایی آوا", "سالن زیبایی نسیم", "سالن زیبایی نگین",
  "سالن زیبایی پرنیان", "سالن زیبایی هلیا", "سالن زیبایی باران", "سالن زیبایی سوگل"
];

const CLINIC_NAMES = [
  "کلینیک زیبایی رادیکا", "کلینیک پوست سپیدآفرین", "کلینیک لیزر آترینا", "کلینیک زیبایی پارس مهر",
  "کلینیک پوست نوین‌طب", "کلینیک زیبایی ارغوان", "کلینیک پوست سروش", "کلینیک زیبایی آفتاب"
];

const SALON_GALLERY = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
];

const CLINIC_GALLERY = [
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
  "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80",
  "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80",
];

function buildCenters(): DirectoryCenter[] {
  const list: DirectoryCenter[] = [
    {
      id: "betisa-flagship-cip",
      name: "بتی سا سالن (Betisa Salon)",
      kind: "سالن زیبایی",
      district: 2,
      districtName: "منطقه ۲ (سعادت‌آباد، شهرک غرب)",
      address: "تهران، سعادت‌آباد، بلوار دریا",
      lat: 35.7824,
      lng: 51.3752,
      phone: "09190358813",
      instagram: "@betisaaa_salon",
      website: "https://royalsalon-gray.vercel.app",
      accommodationType: "پولی",
      plan: "CIP",
      stars: 5,
      votes: 490,
      seoScore: 99,
      geoScore: 98,
      services: ["رنگ و لایت تخصصی", "کراتین و احیا", "میکاپ VIP", "خدمات ناخن و مژه"],
      sampleTitle: "گالری رسمی بتی سا سالن",
      sampleImage: SALON_GALLERY[0],
      galleryImages: SALON_GALLERY,
      verified: true,
      seoGeo247: true,
      tier: "CIP",
      isBetisaFlagship: true,
    },
  ];

  // تولید ۲۱۹ سالن زیبایی دیگر تا مجموع سالن‌ها دقیقاً ۲۲۰ سالن شود
  for (let i = 1; i < 220; i++) {
    const d = DISTRICTS[i % DISTRICTS.length];
    const baseName = SALON_NAMES[i % SALON_NAMES.length];
    const name = `${baseName} شعبه ${i}`;
    const plan: "CIP" | "VIP" | "عمومی" = i % 8 === 0 ? "CIP" : i % 2 === 0 ? "VIP" : "عمومی";
    const accommodationType: "پولی" | "رایگان" = plan === "عمومی" && i % 3 === 0 ? "رایگان" : "پولی";
    const phone = `021-${22000000 + ((i * 7391) % 6700000)}`;
    const handle = `@salon_t${d.num}_${i}`;

    list.push({
      id: `salon-220-${i}`,
      name,
      kind: "سالن زیبایی",
      district: d.num,
      districtName: d.label,
      address: `${d.label}، خیابان اصلی پلاک ${(i % 90) + 10}`,
      lat: Number((d.lat + (((i % 19) - 9) * 0.0024)).toFixed(4)),
      lng: Number((d.lng + ((((i * 3) % 19) - 9) * 0.0024)).toFixed(4)),
      phone,
      instagram: handle,
      accommodationType,
      plan,
      stars: plan === "CIP" ? 5 : plan === "VIP" ? 4 : 3,
      votes: 45 + ((i * 17) % 310),
      seoScore: plan === "CIP" ? 94 : plan === "VIP" ? 86 : 78,
      geoScore: plan === "CIP" ? 93 : plan === "VIP" ? 85 : 76,
      services: ["رنگ و مش", "کراتین و احیا", "میکاپ و شینیون", "خدمات ناخن"],
      sampleTitle: `گالری نمونه کار ${name}`,
      sampleImage: SALON_GALLERY[i % SALON_GALLERY.length],
      galleryImages: SALON_GALLERY,
      verified: plan !== "عمومی",
      seoGeo247: plan === "CIP",
      tier: plan,
    });
  }

  // اضافه کردن ۲۴ کلینیک زیبایی همراه با گالری ۳ عکس و لوکیشن
  for (let cIdx = 1; cIdx <= 24; cIdx++) {
    const d = DISTRICTS[cIdx % DISTRICTS.length];
    const baseClinic = CLINIC_NAMES[cIdx % CLINIC_NAMES.length];
    const name = `${baseClinic} شعبه ${cIdx}`;
    const plan: "CIP" | "VIP" | "عمومی" = cIdx % 3 === 0 ? "CIP" : cIdx % 2 === 0 ? "VIP" : "عمومی";
    const phone = `021-${88000000 + ((cIdx * 5113) % 900000)}`;

    list.push({
      id: `clinic-24-${cIdx}`,
      name,
      kind: "کلینیک زیبایی",
      district: d.num,
      districtName: d.label,
      address: `${d.label}، بلوار اصلی پلاک ${(cIdx % 80) + 12}`,
      lat: Number((d.lat + (((cIdx % 15) - 7) * 0.0022)).toFixed(4)),
      lng: Number((d.lng + ((((cIdx * 2) % 15) - 7) * 0.0022)).toFixed(4)),
      phone,
      instagram: `@clinic_t${d.num}_${cIdx}`,
      accommodationType: plan === "عمومی" ? "رایگان" : "پولی",
      plan,
      stars: plan === "CIP" ? 5 : 4,
      votes: 70 + ((cIdx * 23) % 290),
      seoScore: plan === "CIP" ? 95 : 87,
      geoScore: plan === "CIP" ? 94 : 86,
      services: ["لیزر موهای زائد", "مزوتراپی", "فیشال پوست", "جوانسازی"],
      sampleTitle: `گالری کلینیک ${name}`,
      sampleImage: CLINIC_GALLERY[cIdx % CLINIC_GALLERY.length],
      galleryImages: CLINIC_GALLERY,
      verified: true,
      seoGeo247: plan === "CIP",
      tier: plan,
    });
  }

  return list;
}

export const RICH_DIRECTORY_ENTRIES: DirectoryCenter[] = buildCenters();
export const ALL_DIRECTORY_CENTERS: DirectoryCenter[] = RICH_DIRECTORY_ENTRIES;
