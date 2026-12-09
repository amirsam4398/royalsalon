import { ALL_DIRECTORY_CENTERS, DirectoryCenter } from "./centers";
import { PlanTier, PollVoteRecord } from "@/modules/db/store";

export interface RankedDirectoryCenter extends DirectoryCenter {
  tier: PlanTier;
  stars: number; // 1 تا 5
  googleTrendScore: number;
  googleSearchScore: number;
  pollScore: number;
  seoGeo247Active: boolean;
  isFlagshipCip?: boolean;
}

const EXTRA_AESTHETIC_CLINICS: DirectoryCenter[] = [
  {
    id: "clinic-eco-1",
    name: "کلینیک تخصصی پوست و لیزر آوا (زعفرانیه)",
    kind: "کلینیک زیبایی",
    district: 1,
    districtName: "منطقه ۱ (تجریش، نیاوران، زعفرانیه)",
    address: "زعفرانیه، خیابان مقدس اردبیلی، پلاک ۴۲",
    phone: "09366681963",
    instagram: "@royalsalon_clinic1",
    website: "https://royalsalon-gray.vercel.app",
    services: ["لیزر موهای زائد", "تزریق ژل و بوتاکس", "فیشال و پاکسازی تخصصی", "مزوتراپی"],
    lat: 35.8045,
    lng: 51.4172,
    verified: true,
  },
  {
    id: "clinic-eco-2",
    name: "کلینیک زیبایی و جوانسازی رادین (سعادت‌آباد)",
    kind: "کلینیک زیبایی",
    district: 2,
    districtName: "منطقه ۲ (سعادت‌آباد، شهرک غرب)",
    address: "سعادت‌آباد، بلوار دریا، پلاک ۱۸",
    phone: "09366681963",
    instagram: "@royalsalon_clinic2",
    website: "https://royalsalon-gray.vercel.app",
    services: ["هایفوتراپی", "تزریق فیلر", "لیزر الکساندرایت", "کاشت ابرو"],
    lat: 35.7768,
    lng: 51.3745,
    verified: true,
  },
  {
    id: "clinic-eco-3",
    name: "کلینیک پوست، مو و لیزر مهرگان (جردن)",
    kind: "کلینیک زیبایی",
    district: 3,
    districtName: "منطقه ۳ (ونک، جردن، پاسداران)",
    address: "جردن، بالاتر از میرداماد، پلاک ۱۰۵",
    phone: "09366681963",
    instagram: "@royalsalon_clinic3",
    website: "https://royalsalon-gray.vercel.app",
    services: ["لیزر تخصصی", "مزونیدلینگ", "بوتاکس", "پاکسازی پوست"],
    lat: 35.7641,
    lng: 51.4128,
    verified: true,
  },
  {
    id: "clinic-eco-4",
    name: "کلینیک زیبایی و درمانی آریا (تهرانپارس)",
    kind: "کلینیک زیبایی",
    district: 4,
    districtName: "منطقه ۴ (تهرانپارس، هروی)",
    address: "فلکه اول تهرانپارس، خیابان گلبرگ، پلاک ۲۹",
    phone: "09366681963",
    instagram: "@royalsalon_clinic4",
    website: "https://royalsalon-gray.vercel.app",
    services: ["لیزر موهای زائد", "فیشال کلینیکال", "تزریق ژل", "جوانسازی"],
    lat: 35.7364,
    lng: 51.5312,
    verified: true,
  },
  {
    id: "clinic-eco-5",
    name: "کلینیک پوست و زیبایی سپیدار (پونک)",
    kind: "کلینیک زیبایی",
    district: 5,
    districtName: "منطقه ۵ (پونک، صادقیه، جنت‌آباد)",
    address: "پونک، بلوار میرزابابایی، پلاک ۶۴",
    phone: "09366681963",
    instagram: "@royalsalon_clinic5",
    website: "https://royalsalon-gray.vercel.app",
    services: ["لیزر مو", "بوتاکس و فیلر", "آراف فرکشنال", "پاکسازی"],
    lat: 35.7615,
    lng: 51.3319,
    verified: true,
  },
  {
    id: "clinic-eco-6",
    name: "کلینیک تخصصی زیبایی نگین (نارمک)",
    kind: "کلینیک زیبایی",
    district: 8,
    districtName: "منطقه ۸ (نارمک، هفت‌حوض)",
    address: "نارمک، میدان هفت‌حوض، خیابان آیت، پلاک ۹۱",
    phone: "09366681963",
    instagram: "@royalsalon_clinic8",
    website: "https://royalsalon-gray.vercel.app",
    services: ["لیزر موهای زائد", "تزریق ژل و بوتاکس", "مزوتراپی مو", "فیشال"],
    lat: 35.7339,
    lng: 51.4911,
    verified: true,
  },
];

const BETISA_FLAGSHIP_SALON: DirectoryCenter = {
  id: "betisa-salon-cip-flagship",
  name: "بتی سا سالن (Betisa Salon) - VIP/CIP سعادت‌آباد",
  kind: "سالن زیبایی",
  district: 2,
  districtName: "منطقه ۲ (سعادت‌آباد، شهرک غرب)",
  address: "تهران، سعادت‌آباد، بلوار اصلی، بتی سا سالن",
  phone: "09366681963",
  instagram: "@betisasalon",
  website: "https://royalsalon-gray.vercel.app",
  services: [
    "رنگ و مش و بالیاژ تخصصی",
    "کراتین و احیای مو",
    "میکاپ و شینیون عروس",
    "خدمات تخصصی ناخن و مژه",
    "فیشال و مراقبت پوست",
  ],
  lat: 35.7812,
  lng: 51.3758,
    verified: true,
};

function computeSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function getRankedEcosystemCenters(params?: {
  polls?: PollVoteRecord[];
  paidPlansByName?: Record<string, PlanTier>;
}): RankedDirectoryCenter[] {
  const polls = params?.polls || [];
  const paidMap = params?.paidPlansByName || {};

  const combined: DirectoryCenter[] = [
    BETISA_FLAGSHIP_SALON,
    ...EXTRA_AESTHETIC_CLINICS,
    ...ALL_DIRECTORY_CENTERS.filter(
      (c: any) => !c.name.includes("بتی سا") && c.id !== BETISA_FLAGSHIP_SALON.id
    ),
  ];

  const ranked = combined.map((center): RankedDirectoryCenter => {
    const isBetisa = center.id === BETISA_FLAGSHIP_SALON.id;
    const seed = computeSeed(center.id + center.name);

    const matchingPolls = polls.filter((p) =>
      p.centerName.includes(center.name.slice(0, 12))
    );
    const pollScore = isBetisa
      ? 5.0
      : matchingPolls.length > 0
      ? Number(
          (
            matchingPolls.reduce((s, p) => s + Number(p.rating || 5), 0) /
            matchingPolls.length
          ).toFixed(1)
        )
      : Number((3.6 + (seed % 14) / 10).toFixed(1));

    const googleTrendScore = isBetisa ? 99 : 62 + (seed % 34);
    const googleSearchScore = isBetisa ? 98 : 65 + ((seed >> 2) % 31);

    const composite =
      pollScore * 12 + googleTrendScore * 0.25 + googleSearchScore * 0.25;

    const explicitPlan = paidMap[center.name];
    let tier: PlanTier = isBetisa
      ? "CIP"
      : explicitPlan ||
        (composite >= 94 ? "CIP" : composite >= 82 ? "VIP" : "عمومی");

    const stars = isBetisa
      ? 5
      : tier === "CIP"
      ? 5
      : tier === "VIP"
      ? 4
      : pollScore >= 4.2
      ? 4
      : 3;

    return {
      ...center,
      tier,
      stars,
      googleTrendScore,
      googleSearchScore,
      pollScore,
      seoGeo247Active: isBetisa || tier === "CIP" || tier === "VIP",
      isFlagshipCip: isBetisa,
    };
  });

  return ranked.sort((a, b) => {
    if (a.isFlagshipCip) return -1;
    if (b.isFlagshipCip) return 1;
    const tierWeight = { CIP: 3, VIP: 2, عمومی: 1 };
    if (tierWeight[b.tier] !== tierWeight[a.tier]) {
      return tierWeight[b.tier] - tierWeight[a.tier];
    }
    return b.stars - a.stars;
  });
}
