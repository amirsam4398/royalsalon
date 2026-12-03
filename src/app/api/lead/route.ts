import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { salonName, phone, district, goal } = body;

    if (!salonName || !phone) {
      return NextResponse.json(
        { ok: false, message: "نام سالن و شماره تماس الزامی است." },
        { status: 400 }
      );
    }

    // آماده اتصال به وب‌هوک بله / واتساپ / دیتابیس بدون تغییر ظاهر فرانت
    return NextResponse.json({
      ok: true,
      message: "درخواست ثبت آگهی و تحلیل SEO/GEO با موفقیت ثبت شد.",
      lead: {
        salonName,
        phone,
        district: district || "تهران",
        goal: goal || "افزایش مشتری و بهینه‌سازی پیج و سایت",
        createdAt: new Date().toISOString(),
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "خطا در پردازش درخواست" },
      { status: 500 }
    );
  }
}
