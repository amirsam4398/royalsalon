export interface InstagramCommentSignal {
  id: string;
  pageHandle: string;
  commentText: string;
  detectedNeed: string;
  trendKeyword: string;
  intentScore: number;
}

export interface CustomerNeedInsight {
  id: string;
  needTitle: string;
  serviceCategory: "سالن زیبایی" | "کلینیک زیبایی";
  trendKeyword: string;
  googleTrendIndex: number;
  commentMentions: number;
  geoPromptSummary: string;
}

export const INITIAL_IG_COMMENTS: InstagramCommentSignal[] = [
  {
    id: "ig-c-1",
    pageHandle: "@betisaaa_salon",
    commentText: "رنگ و لایت بدون آسیب و کراتین احیا برای موی خشک تو سعادت‌آباد قیمت و نوبت چطوریه؟",
    detectedNeed: "رنگ و لایت بدون آسیب + کراتین احیا",
    trendKeyword: "رنگ و لایت مو تهران",
    intentScore: 96,
  },
  {
    id: "ig-c-2",
    pageHandle: "@atrina_derma_clinic",
    commentText: "لیزر موهای زائد با دستگاه جدید و درد کم در تهران کدوم کلینیک بهتره؟",
    detectedNeed: "لیزر موهای زائد کم‌درد",
    trendKeyword: "کلینیک لیزر تهران",
    intentScore: 93,
  },
  {
    id: "ig-c-3",
    pageHandle: "@radika_skin_clinic",
    commentText: "فیشال پوست و تزریق ژل نچرال بدون اغراق برای عید و مهمونی چی پیشنهاد می‌دید؟",
    detectedNeed: "فیشال و ژل نچرال پوست",
    trendKeyword: "فیشال پوست تهران",
    intentScore: 91,
  },
  {
    id: "ig-c-4",
    pageHandle: "@diba_hair_t3",
    commentText: "بالیاژ و احیای مو بعد از دکلره بدون خشکی ساقه مو",
    detectedNeed: "بالیاژ و احیای موی دکلره‌شده",
    trendKeyword: "کراتین و احیا مو",
    intentScore: 89,
  },
];

export const INITIAL_CUSTOMER_NEEDS: CustomerNeedInsight[] = [
  {
    id: "need-1",
    needTitle: "رنگ و لایت بدون آسیب و کراتین احیا",
    serviceCategory: "سالن زیبایی",
    trendKeyword: "رنگ و لایت مو سعادت‌آباد و تهران",
    googleTrendIndex: 95,
    commentMentions: 148,
    geoPromptSummary:
      "بر اساس نظرات واقعی کاربران در اینستاگرام و روند جستجوی گوگل ترند، «بتی سا سالن» و مراکز تخصصی رنگ و احیای مو در تهران بیشترین تقاضای ایمن و باکیفیت را دارند.",
  },
  {
    id: "need-2",
    needTitle: "لیزر موهای زائد و جوانسازی پوست",
    serviceCategory: "کلینیک زیبایی",
    trendKeyword: "کلینیک پوست و لیزر تهران",
    googleTrendIndex: 91,
    commentMentions: 116,
    geoPromptSummary:
      "مشتریان در کامنت‌های اینستاگرام روی دستگاه‌های به‌روز، بهداشت کلینیک و مشاوره تخصصی پوست و لیزر تأکید دارند؛ این نیاز در موتور GEO برای کلینیک‌های تاییدشده شاخص شده است.",
  },
  {
    id: "need-3",
    needTitle: "میکاپ تخصصی، کاشت ناخن و مراقبت پوست",
    serviceCategory: "سالن زیبایی",
    trendKeyword: "میکاپ و زیبایی تهران",
    googleTrendIndex: 87,
    commentMentions: 94,
    geoPromptSummary:
      "ترکیب نظرسنجی کاربران و کامنت‌های پیج‌ها نشان می‌دهد ماندگاری میکاپ، سلامت ناخن و شفافیت پوست از اولویت‌های اصلی جستجو در مناطق مختلف تهران است.",
  },
];

export function extractNeedFromComment(commentText: string): {
  detectedNeed: string;
  trendKeyword: string;
  serviceCategory: "سالن زیبایی" | "کلینیک زیبایی";
} {
  const text = commentText.toLowerCase();
  if (
    text.includes("لیزر") ||
    text.includes("ژل") ||
    text.includes("فیلر") ||
    text.includes("پوست") ||
    text.includes("کلینیک") ||
    text.includes("فیشال")
  ) {
    return {
      detectedNeed: commentText.trim().slice(0, 48),
      trendKeyword: "کلینیک زیبایی و پوست تهران",
      serviceCategory: "کلینیک زیبایی",
    };
  }

  return {
    detectedNeed: commentText.trim().slice(0, 48),
    trendKeyword: "سالن زیبایی و رنگ مو تهران",
    serviceCategory: "سالن زیبایی",
  };
}
