import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawHandle = String(body.handle || "").replace("@", "").trim();
    const specialty = String(body.specialty || "خدمات زیبایی").trim();
    const tier = String(body.tier || "عمومی").trim();

    if (!rawHandle || rawHandle.length > 60) {
      return NextResponse.json(
        { ok: false, message: "لطفاً آیدی پیج اینستاگرام معتبر وارد کنید." },
        { status: 400 }
      );
    }

    const scenarios = [
      {
        title: "سناریو ۱: قلاب ۳ ثانیه‌ای قبل و بعد",
        hook: `قلاب: «اگر دنبال نتیجه تمیز و ماندگار در ${specialty} در تهران هستی، این تفاوت را ببین.»`,
        script: `نمایش کوتاه روند کار در @${rawHandle} با نور طبیعی، توضیح شفاف مراحل و دعوت به رزرو.`,
        cta: "برای دریافت مشاوره و نوبت، کلمه «رزرو» را بنویس یا تماس بگیر.",
      },
      {
        title: "سناریو ۲: قلاب رفع ابهام مشتری (GEO & Trust)",
        hook: `قلاب: «۳ نکته مهم قبل از انتخاب سالن برای ${specialty} که کمتر کسی می‌گوید.»`,
        script: `پاسخ کوتاه و صادقانه به سوالات رایج مشتریان درباره ماندگاری، بهداشت و مشاوره در @${rawHandle}.`,
        cta: "این پست را برای کسی که قصد انجام این خدمت را دارد بفرست.",
      },
      {
        title: "سناریو ۳: قلاب ظرفیت محدود و تبدیل سریع",
        hook: `قلاب: «برنامه نوبت‌دهی این هفته در @${rawHandle} باز شد؛ ظرفیت محدود است.»`,
        script: `معرفی خدمات شاخص، محیط سالن و مسیر ارتباط سریع برای قطعی کردن نوبت.`,
        cta: "همین الان تماس بگیر یا پیام بده تا زمان مناسب ثبت شود.",
      },
    ];

    const plans = [
      {
        id: "public",
        badge: "عمومی",
        name: "پلن عمومی (شروع رایگان)",
        price: "رایگان",
        perks: [
          "آنالیز اولیه وضعیت پیج و سئو/GEO",
          "دریافت ۳ سناریوی اولیه با قلاب (Hook)",
          "امکان ثبت سالن در دایرکتوری مناطق",
        ],
      },
      {
        id: "vip",
        badge: "VIP",
        name: "پلن VIP (رشد منظم اینستاگرام و منطقه)",
        price: "تماس برای تعرفه VIP",
        perks: [
          "سناریوهای ماهانه، قلاب‌های متنوع و تقویم انتشار",
          "بهینه‌سازی بیو، کلمات کلیدی و دیده‌شدن در منطقه",
          "اولویت نمایش در دسته‌بندی و منطقه انتخابی",
        ],
      },
      {
        id: "cip",
        badge: "CIP",
        name: "پلن CIP اختصاصی (ایجنت 24/7 + سئو/GEO جامع)",
        price: "تماس برای تعرفه CIP",
        perks: [
          "میز مشتری اختصاصی با سناریو، کپشن و استراتژی مستمر",
          "پایش نبض سئو/GEO و ساختار محتوای جامع سایت و منطقه",
          "جایگاه ویژه و بنر اختصاصی در پلتفرم",
        ],
      },
    ];

    return NextResponse.json({
      ok: true,
      handle: rawHandle,
      selectedTier: tier,
      audit: {
        seoScore: 74,
        geoStatus: "فعال و آماده بهینه‌سازی محلی در ۲۲ منطقه تهران",
        hookStatus: "نیازمند قلاب شفاف در ۳ ثانیه اول و CTA مستقیم",
      },
      freeScenarios: scenarios,
      plans,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "خطا در پردازش درخواست میز مشتری" },
      { status: 500 }
    );
  }
}
