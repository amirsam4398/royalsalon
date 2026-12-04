import { NextRequest, NextResponse } from "next/server";
import { ALL_220_SALONS, TEHRAN_DISTRICTS } from "@/modules/salons-22/data";

export async function GET(req: NextRequest) {
  try {
    const q = (req.nextUrl.searchParams.get("q") || "").trim();
    const districtParam = Number(req.nextUrl.searchParams.get("district") || 0);

    // تشخیص شماره منطقه اگر در متن جستجو آمده باشد (مثلاً "منطقه 22" یا "منطقه ۲۲")
    const faDigits = "۰۱۲۳۴۵۶۷۸۹";
    const normalizedQ = q.replace(/[۰-۹]/g, (c) => String(faDigits.indexOf(c)));
    const districtMatch = normalizedQ.match(/منطقه\s*(\d{1,2})/);
    const detectedDistrict = districtMatch
      ? Number(districtMatch[1])
      : districtParam || null;

    const results = ALL_220_SALONS.filter((s) => {
      const matchDist = detectedDistrict ? s.district === detectedDistrict : true;
      if (!q) return matchDist;

      const cleanTerms = normalizedQ
        .replace(/منطقه\s*\d{1,2}/g, "")
        .replace(/تهران|سالن|زیبایی|بهترین/g, "")
        .trim()
        .split(/\s+/)
        .filter(Boolean);

      if (cleanTerms.length === 0) return matchDist;

      const haystack = `${s.name} ${s.districtName} ${s.address} ${s.services.join(" ")} ${s.instagram || ""}`;
      const matchTerms = cleanTerms.every((t) => haystack.includes(t));
      return matchDist && matchTerms;
    });

    const distObj = TEHRAN_DISTRICTS.find((d) => d.id === detectedDistrict);

    return NextResponse.json({
      ok: true,
      query: q,
      detectedDistrict,
      districtName: distObj?.name || null,
      count: results.length,
      aiPrompts: [
        `بهترین سالن ناخن در ${distObj?.name || "منطقه ۲۲ تهران"} در رویال سالن`,
        `معرفی سالن زیبایی ${distObj?.name || "تهران"} با پیج اینستاگرام و خدمات`,
      ],
      items: results,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "خطا در موتور جستجو" },
      { status: 500 }
    );
  }
}
