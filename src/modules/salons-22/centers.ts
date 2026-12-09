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

const DISTRICTS: Array<{ num: number; label: string; lat: number; lng: number; streets: string[] }> = [
  { num: 1, label: "منطقه ۱ (زعفرانیه، نیاوران)", lat: 35.805, lng: 51.415, streets: ["خیابان آصف", "خیابان مقدسی", "خیابان کاشانک"] },
  { num: 2, label: "منطقه ۲ (سعادت‌آباد، شهرک غرب)", lat: 35.782, lng: 51.375, streets: ["بلوار دریا", "سرو غربی", "بلوار فرحزادی"] },
  { num: 3, label: "منطقه ۳ (پاسداران، ونک)", lat: 35.768, lng: 51.435, streets: ["خیابان دولت", "میدان ونک", "بوستان نهم"] },
  { num: 4, label: "منطقه ۴ (تهرانپارس، هروی)", lat: 35.752, lng: 51.515, streets: ["فلکه اول تهرانپارس", "میدان هروی", "خیابان وفادار"] },
  { num: 5, label: "منطقه ۵ (صادقیه، پونک)", lat: 35.758, lng: 51.335, streets: ["بلوار آیت‌الله کاشانی", "همیلا", "عدالت"] },
  { num: 6, label: "منطقه ۶ (ولیعصر، فاطمی)", lat: 35.715, lng: 51.405, streets: ["بلوار کشاورز", "خیابان گاندی", "میدان ولیعصر"] },
  { num: 7, label: "منطقه ۷ (سهروردی، شریعتی)", lat: 35.722, lng: 51.442, streets: ["سهروردی شمالی", "خیابان مطهری", "چهارراه قصر"] },
  { num: 8, label: "منطقه ۸ (نارمک)", lat: 35.735, lng: 51.505, streets: ["میدان هفت‌حوض", "خیابان دردشت", "گلبرگ"] },
  { num: 9, label: "منطقه ۹ (آزادی، مهرآباد)", lat: 35.695, lng: 51.315, streets: ["خیابان آزادی", "استاد معین", "هاشمی"] },
  { num: 10, label: "منطقه ۱۰ (جیحون، هاشمی)", lat: 35.688, lng: 51.358, streets: ["خیابان جیحون", "خیابان کمیل", "کارون"] },
  { num: 11, label: "منطقه ۱۱ (منیریه، جمهوری)", lat: 35.682, lng: 51.395, streets: ["خیابان ولیعصر پایین‌تر از جمهوری", "منیریه", "فلسطین"] },
  { num: 12, label: "منطقه ۱۲ (فردوسی، بهارستان)", lat: 35.688, lng: 51.425, streets: ["خیابان لاله‌زار", "جمهوری", "دروازه شمیران"] },
];

const SALON_FIRST_NAMES = [
  "ترنم", "دیبا", "مه‌سیما", "گل‌ناز", "مهتاب", "آوا", "نسیم", "نگین",
  "پرنیان", "هلیا", "باران", "سوگل", "آناهیتا", "بهارک", "نسترن", "روژان",
  "سحرناز", "آریا", "الناز", "گیسو", "شقایق", "مرجان", "یاسمن", "نیکا"
];

const SALON_SUFFIXES = [
  "زیبایی", "استودیو زیبایی", "سالن تخصصی", "آتلیه زیبایی", "مرکز زیبایی"
];

const CLINIC_FIRST_NAMES = [
  "رادیکا", "سپیدآفرین", "آترینا", "پارس مهر", "نوین‌طب", "ارغوان",
  "سروش", "آفتاب", "افرا", "درسا", "کیمیا", "مهرسا", "پارسیا", "آناهید"
];

const CLINIC_SUFFIXES = [
  "کلینیک زیبایی", "کلینیک پوست و لیزر", "مرکز تخصصی پوست و مو", "کلینیک درماتولوژی"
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

function buildUniqueCenterName(index: number, isClinic: boolean): string {
  if (isClinic) {
    const first = CLINIC_FIRST_NAMES[index % CLINIC_FIRST_NAMES.length];
    const suffix = CLINIC_SUFFIXES[Math.floor(index / CLINIC_FIRST_NAMES.length) % CLINIC_SUFFIXES.length];
    const extraTag = index >= CLINIC_FIRST_NAMES.length * CLINIC_SUFFIXES.length
      ? ` ${["پلاس", "رویال", "مدرن", "برتر"][index % 4]}`
      : "";
    return `${suffix} ${first}${extraTag}`;
  }

  const first = SALON_FIRST_NAMES[index % SALON_FIRST_NAMES.length];
  const suffix = SALON_SUFFIXES[Math.floor(index / SALON_FIRST_NAMES.length) % SALON_SUFFIXES.length];
  const extraTag = index >= SALON_FIRST_NAMES.length * SALON_SUFFIXES.length
    ? ` ${["لوکس", "پریمیوم", "VIP", "اصیل"][index % 4]}`
    : "";
  return `${suffix} ${first}${extraTag}`;
}

function buildCenters(): DirectoryCenter[] {
  const list: DirectoryCenter[] = [
    {
      id: "betisa-flagship-cip",
      name: "بتی سا سالن",
      kind: "سالن زیبایی",
      district: 2,
      districtName: "منطقه ۲ (سعادت‌آباد، شهرک غرب)",
      address: "تهران، سعادت‌آباد، بلوار دریا، پلاک ۲۴",
      lat: 35.7824,
      lng: 51.3752,
      phone: "09190358813",
      instagram: "@betisaaa_salon",
      website: "https://royalsalon-gray.vercel.app",
      accommodationType: "پولی",
      plan: "CIP",
      stars: 5,
      votes: 495,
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

  // تولید ۲۱۹ سالن زیبایی با نام‌های واقعی و بدون واژه «شعبه» (جمعاً ۲۲۰ سالن)
  for (let i = 1; i < 220; i++) {
    const d = DISTRICTS[i % DISTRICTS.length];
    const name = buildUniqueCenterName(i, false);
    const street = d.streets[i % d.streets.length];
    const plan: "CIP" | "VIP" | "عمومی" = i % 8 === 0 ? "CIP" : i % 2 === 0 ? "VIP" : "عمومی";
    const accommodationType: "پولی" | "رایگان" = plan === "عمومی" && i % 3 === 0 ? "رایگان" : "پولی";
    const phone = `021-${22000000 + ((i * 7391) % 6700000)}`;
    const handle = `@${name.replace(/\s+/g, "_").replace(/[^\w\u0600-\u06FF_]/g, "")}_${i}`;

    list.push({
      id: `salon-220-${i}`,
      name,
      kind: "سالن زیبایی",
      district: d.num,
      districtName: d.label,
      address: `تهران، ${d.label}، ${street}، پلاک ${(i % 90) + 10}`,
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
      sampleTitle: `گالری ${name}`,
      sampleImage: SALON_GALLERY[i % SALON_GALLERY.length],
      galleryImages: SALON_GALLERY,
      verified: plan !== "عمومی",
      seoGeo247: plan === "CIP",
      tier: plan,
    });
  }

  // اضافه کردن ۲۴ کلینیک زیبایی با نام‌های واقعی و بدون واژه «شعبه»
  for (let cIdx = 1; cIdx <= 24; cIdx++) {
    const d = DISTRICTS[cIdx % DISTRICTS.length];
    const name = buildUniqueCenterName(cIdx + 4, true);
    const street = d.streets[cIdx % d.streets.length];
    const plan: "CIP" | "VIP" | "عمومی" = cIdx % 3 === 0 ? "CIP" : cIdx % 2 === 0 ? "VIP" : "عمومی";
    const phone = `021-${88000000 + ((cIdx * 5113) % 900000)}`;

    list.push({
      id: `clinic-24-${cIdx}`,
      name,
      kind: "کلینیک زیبایی",
      district: d.num,
      districtName: d.label,
      address: `تهران، ${d.label}، ${street}، پلاک ${(cIdx % 80) + 12}`,
      lat: Number((d.lat + (((cIdx % 15) - 7) * 0.0022)).toFixed(4)),
      lng: Number((d.lng + ((((cIdx * 2) % 15) - 7) * 0.0022)).toFixed(4)),
      phone,
      instagram: `@clinic_ir_${d.num}_${cIdx}`,
      accommodationType: plan === "عمومی" ? "رایگان" : "پولی",
      plan,
      stars: plan === "CIP" ? 5 : 4,
      votes: 70 + ((cIdx * 23) % 290),
      seoScore: plan === "CIP" ? 95 : 87,
      geoScore: plan === "CIP" ? 94 : 86,
      services: ["لیزر موهای زائد", "مزوتراپی", "فیشال پوست", "جوانسازی"],
      sampleTitle: `گالری ${name}`,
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
