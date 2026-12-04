import { SalonItem } from "./types";
import { D1_SALONS } from "./districts/d1";
import { D2_SALONS } from "./districts/d2";
import { D3_SALONS } from "./districts/d3";
import { D4_SALONS } from "./districts/d4";

export type { SalonItem };

export const TEHRAN_DISTRICTS = [
  { id: 1, name: "منطقه ۱ (زعفرانیه، نیاوران، الهیه)" },
  { id: 2, name: "منطقه ۲ (سعادت‌آباد، شهرک غرب)" },
  { id: 3, name: "منطقه ۳ (جردن، ونک، پاسداران)" },
  { id: 4, name: "منطقه ۴ (تهرانپارس، هروی)" },
  { id: 5, name: "منطقه ۵ (پونک، صادقیه، جنت‌آباد)" },
  { id: 6, name: "منطقه ۶ (یوسف‌آباد، امیرآباد)" },
  { id: 7, name: "منطقه ۷ (سهروردی، سیدخندان)" },
  { id: 8, name: "منطقه ۸ (نارمک، هفت‌حوض)" },
  { id: 9, name: "منطقه ۹ (مهرآباد، استاد معین)" },
  { id: 10, name: "منطقه ۱۰ (سلسبیل، جیحون)" },
  { id: 11, name: "منطقه ۱۱ (ولیعصر، منیریه)" },
  { id: 12, name: "منطقه ۱۲ (بازار، بهارستان)" },
  { id: 13, name: "منطقه ۱۳ (پیروزی، نیروهوایی)" },
  { id: 14, name: "منطقه ۱۴ (آهنگ، پرستار)" },
  { id: 15, name: "منطقه ۱۵ (افسریه، مشیریه)" },
  { id: 16, name: "منطقه ۱۶ (نازی‌آباد، خزانه)" },
  { id: 17, name: "منطقه ۱۷ (یافت‌آباد، ابوذر)" },
  { id: 18, name: "منطقه ۱۸ (شادآباد، خلیج فارس)" },
  { id: 19, name: "منطقه ۱۹ (عبدل‌آباد، خانی‌آباد)" },
  { id: 20, name: "منطقه ۲۰ (شهرری، دولت‌آباد)" },
  { id: 21, name: "منطقه ۲۱ (تهرانسر، چیتگر)" },
  { id: 22, name: "منطقه ۲۲ (دریاچه چیتگر، المپیک)" },
];

export const ALL_220_SALONS: SalonItem[] = [
  ...D1_SALONS,
  ...D2_SALONS,
  ...D3_SALONS,
  ...D4_SALONS,
];
