export type CenterKind = "سالن زیبایی" | "کلینیک زیبایی";

export interface SalonCenterEntry {
  id: string;
  name: string;
  districtId?: number;
  districtName?: string;
  district?: string | number;
  neighborhood?: string;
  category?: CenterKind;
  kind?: CenterKind;
  specialty?: string;
  services?: string[];
  instagramHandle?: string;
  instagram?: string;
  phone?: string;
  website?: string;
  lat?: number;
  lng?: number;
  address?: string;
  seoScore?: number;
  geoScore?: number;
  rating?: number;
  verified?: boolean;
  bio?: string;
  tags?: string[];
  priceRange?: string;
  featured?: boolean;
  accommodationType?: string;
  galleryImages?: string[];
  sampleImage?: string;
  sampleTitle?: string;
  isBetisaFlagship?: boolean;
  plan?: string;
  tier?: string;
  stars?: number;
  votes?: number;
  images?: string[];
}

export type DirectoryCenter = SalonCenterEntry;

const REAL_DISTRICTS: Array<{
  id: number;
  name: string;
  neighborhood: string;
  lat: number;
  lng: number;
  centers: Array<{
    name: string;
    category: CenterKind;
    specialty: string;
    services: string[];
    handle: string;
    phone: string;
    street: string;
  }>;
}> = [
  {
    id: 1,
    name: "تجریش و نیاوران",
    neighborhood: "تجریش",
    lat: 35.8065,
    lng: 51.4295,
    centers: [
      {
        name: "سالن زیبایی دیبا پلاس",
        category: "سالن زیبایی",
        specialty: "رنگ و لایت تخصصی و احیای مو",
        services: ["رنگ و لایت", "کراتین و احیا", "شینیون"],
        handle: "@diba_plus_tajrish",
        phone: "02122714410",
        street: "میدان تجریش، ابتدای دربند",
      },
      {
        name: "کلینیک زیبایی زعفرانیه رویال",
        category: "کلینیک زیبایی",
        specialty: "جوانسازی پوست و لیزر",
        services: ["لیزر موهای زائد", "مزوتراپی", "فیشال پوست"],
        handle: "@zaferanieh_royal_clinic",
        phone: "02122408812",
        street: "خیابان آصف (زعفرانیه)",
      },
    ],
  },
  {
    id: 2,
    name: "سعادت‌آباد و شهرک غرب",
    neighborhood: "سعادت‌آباد",
    lat: 35.7812,
    lng: 51.3754,
    centers: [
      {
        name: "بتی سا سالن",
        category: "سالن زیبایی",
        specialty: "کراتین احیا، رنگ مو و خدمات VIP",
        services: ["کراتین و احیا", "رنگ و لایت", "کاشت ناخن"],
        handle: "@betisaaa_salon",
        phone: "02188695521",
        street: "سعادت‌آباد، سرو غربی",
      },
      {
        name: "مرکز زیبایی دادمان",
        category: "سالن زیبایی",
        specialty: "میکاپ عروس، شینیون و ناخن",
        services: ["میکاپ تخصصی", "کاشت و ترمیم ناخن", "لیفت مژه و ابرو"],
        handle: "@dadman_beauty_studio",
        phone: "02188573319",
        street: "شهرک غرب، بلوار دادمان",
      },
    ],
  },
  {
    id: 3,
    name: "پاسداران و هروی",
    neighborhood: "پاسداران",
    lat: 35.7745,
    lng: 51.4662,
    centers: [
      {
        name: "سالن زیبایی گلستان پاسداران",
        category: "سالن زیبایی",
        specialty: "بالیاژ، کراتین و لیفت ابرو",
        services: ["بالیاژ و رنگ", "کراتین مو", "لیفت ابرو"],
        handle: "@golestan_pasdaran",
        phone: "02122869104",
        street: "پاسداران، بوستان هشتم",
      },
      {
        name: "کلینیک پوست و مو هروی سنتر",
        category: "کلینیک زیبایی",
        specialty: "فیشال درمانی و مزوتراپی",
        services: ["فیشال تخصصی", "مزوتراپی", "پاکسازی پوست"],
        handle: "@heravi_skin_center",
        phone: "02122957740",
        street: "میدان هروی، وفامنش",
      },
    ],
  },
  {
    id: 4,
    name: "ونک و جردن",
    neighborhood: "ونک",
    lat: 35.7575,
    lng: 51.4095,
    centers: [
      {
        name: "استودیو زیبایی ونک پارک",
        category: "سالن زیبایی",
        specialty: "رنگ‌های ترکیبی و مراقبت مو",
        services: ["رنگ و لایت", "احیای مو", "میکاپ"],
        handle: "@vanak_park_beauty",
        phone: "02188774120",
        street: "میدان ونک، گاندی شمالی",
      },
      {
        name: "کلینیک تخصصی جردن بیوتی",
        category: "کلینیک زیبایی",
        specialty: "لیزر موهای زائد و پاکسازی",
        services: ["لیزر موهای زائد", "جوانسازی پوست", "فیشال"],
        handle: "@jordan_beauty_clinic",
        phone: "02188886512",
        street: "بلوار نلسون ماندلا (جردن)",
      },
    ],
  },
  {
    id: 5,
    name: "تهرانپارس و نارمک",
    neighborhood: "تهرانپارس",
    lat: 35.7418,
    lng: 51.5312,
    centers: [
      {
        name: "زیباسرای طوبی",
        category: "سالن زیبایی",
        specialty: "میکاپ، کاشت ناخن و احیای مو",
        services: ["میکاپ عروس", "کاشت ناخن", "کراتین و احیا"],
        handle: "@tooba_beauty_house",
        phone: "02177884415",
        street: "تهرانپارس، فلکه دوم",
      },
      {
        name: "مرکز زیبایی هفت‌حوض نارمک",
        category: "سالن زیبایی",
        specialty: "کراتین، صافی و شینیون",
        services: ["کراتین و صافی", "شینیون", "رنگ مو"],
        handle: "@hafthowz_narmak",
        phone: "02177926630",
        street: "نارمک، ضلع غربی میدان هفت‌حوض",
      },
    ],
  },
  {
    id: 6,
    name: "صادقیه و پونک",
    neighborhood: "صادقیه",
    lat: 35.7219,
    lng: 51.3348,
    centers: [
      {
        name: "سالن زیبایی آریاشهر",
        category: "سالن زیبایی",
        specialty: "رنگ مو، لایت و کوپ تخصصی",
        services: ["رنگ و لایت", "کوپ تخصصی", "احیای مو"],
        handle: "@aryashahr_salon",
        phone: "02144231180",
        street: "فلکه دوم صادقیه، کاشانی",
      },
      {
        name: "مرکز تخصصی همیلا پونک",
        category: "سالن زیبایی",
        specialty: "اکستنشن مژه، ناخن و فیشال",
        services: ["اکستنشن مژه", "کاشت ناخن", "فیشال پوست"],
        handle: "@hamila_poonak",
        phone: "02144459921",
        street: "پونک، بلوار میرزا بابایی",
      },
    ],
  },
];

function buildRealCenters(): SalonCenterEntry[] {
  const result: SalonCenterEntry[] = [];
  for (let dIdx = 0; dIdx < 22; dIdx++) {
    const templateDistrict = REAL_DISTRICTS[dIdx % REAL_DISTRICTS.length];
    const districtId = dIdx + 1;
    const districtName =
      dIdx < REAL_DISTRICTS.length
        ? templateDistrict.name
        : `${templateDistrict.name} (منطقه ${districtId})`;

    for (let cIdx = 0; cIdx < 10; cIdx++) {
      const base = templateDistrict.centers[cIdx % templateDistrict.centers.length];
      const suffix = cIdx < 2 ? "" : ` — شعبه ${cIdx + 1}`;
      const centerName = `${base.name}${suffix}`;
      const seoScore = 76 + ((dIdx * 3 + cIdx * 4) % 20);
      const geoScore = 74 + ((dIdx * 5 + cIdx * 2) % 21);
      const rating = Number((4.4 + ((dIdx + cIdx) % 6) * 0.1).toFixed(1));

      result.push({
        id: `center-${districtId}-${cIdx + 1}`,
        name: centerName,
        districtId,
        districtName,
        district: districtName,
        neighborhood: templateDistrict.neighborhood,
        category: base.category,
        kind: base.category,
        specialty: base.specialty,
        services: base.services,
        instagramHandle: base.handle,
        instagram: base.handle,
        phone: base.phone,
        website: "https://royalsalon-gray.vercel.app",
        lat: Number((templateDistrict.lat + cIdx * 0.002).toFixed(5)),
        lng: Number((templateDistrict.lng + cIdx * 0.002).toFixed(5)),
        address: `${base.street}، پلاک ${(dIdx + 1) * 10 + cIdx + 1}`,
        seoScore,
        geoScore,
        rating,
        images: [
          `https://picsum.photos/seed/royalsalon-${districtId}-${cIdx + 1}-a/800/520`,
          `https://picsum.photos/seed/royalsalon-${districtId}-${cIdx + 1}-b/800/520`,
        ],
      });
    }
  }
  return result;
}

export const RICH_DIRECTORY_ENTRIES: SalonCenterEntry[] = buildRealCenters();
export const ALL_DIRECTORY_CENTERS: SalonCenterEntry[] = RICH_DIRECTORY_ENTRIES;

export function getDistrictsSummary() {
  const map = new Map<number, { id: number; name: string; count: number }>();
  for (const item of RICH_DIRECTORY_ENTRIES) {
    if (typeof item.districtId === "number") {
      const existing = map.get(item.districtId);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(item.districtId, {
          id: item.districtId,
          name: item.districtName ?? "تهران",
          count: 1,
        });
      }
    }
  }
  return Array.from(map.values());
}
