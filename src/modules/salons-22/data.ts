export interface SalonItem {
  id: string;
  name: string;
  district: number; // 1 تا 22
  districtName: string;
  address: string;
  phone: string;
  instagram: string;
  website?: string;
  services: string[];
  verified: boolean;
}

export const TEHRAN_DISTRICTS = Array.from({ length: 22 }, (_, i) => ({
  id: i + 1,
  name: `منطقه ${i + 1} تهران`,
}));

export const SAMPLE_SALONS: SalonItem[] = [
  {
    id: "salon-2-1",
    name: "سالن زیبایی بتی سا",
    district: 2,
    districtName: "سعادت‌آباد - منطقه ۲",
    address: "تهران، سعادت‌آباد، بلوار دریا",
    phone: "09190358813",
    instagram: "betisaaa_salon",
    website: "https://royalsalon.vercel.app",
    services: ["رنگ و لایت تخصصی", "کراتین و احیای مو", "میکاپ و شینیون VIP"],
    verified: true,
  },
  {
    id: "salon-1-1",
    name: "سالن زیبایی طوبی",
    district: 1,
    districtName: "زعفرانیه - منطقه ۱",
    address: "تهران، زعفرانیه، خیابان مقدس اردبیلی",
    phone: "09190358813",
    instagram: "Zibasaraye_toba",
    website: "https://royalbook-ten.vercel.app",
    services: ["عروس سرا", "طراحی ناخن", "فیشیال تخصصی پوست"],
    verified: true,
  },
  {
    id: "salon-5-1",
    name: "آکادمی زیبایی رویال غرب",
    district: 5,
    districtName: "پونک - منطقه ۵",
    address: "تهران، پونک، بلوار اشرفی اصفهانی",
    phone: "09366681963",
    instagram: "royalsalon_tehran",
    services: ["اکستنشن مژه", "میکروبلیدینگ", "کوتاهی ژورنالی"],
    verified: true,
  },
];
