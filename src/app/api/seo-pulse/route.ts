import { NextRequest, NextResponse } from "next/server";
import { TEHRAN_DISTRICTS, ALL_220_SALONS } from "@/modules/salons-22/data";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const districtId = Number(body.districtId || 2);
    const radiusKm = Number(body.radiusKm || 5);
    const priorityFilter = String(body.priorityFilter || "همه");

    const distObj =
      TEHRAN_DISTRICTS.find((d) => d.id === districtId) || TEHRAN_DISTRICTS[1];

    const districtSalons = ALL_220_SALONS.filter((s) => s.district === distObj.id);

    const rankedSalons = districtSalons.map((salon, idx) => {
      const isTopPayer = idx === 0;
      const isSecondPayer = idx === 1;
      const planLevel = isTopPayer ? "CIP (بالاترین پرداخت)" : isSecondPayer ? "VIP" : "عمومی";
      const ctrPercent = isTopPayer
        ? "8.4%"
        : isSecondPayer
          ? "5.9%"
          : `${(2.1 + (idx % 4) * 0.6).toFixed(1)}%`;

      return {
        id: salon.id,
        name: salon.name,
        districtName: salon.districtName,
        address: salon.address,
        instagram: salon.instagram || "ثبت نشده",
        website: salon.website || "پروفایل رویال سالن",
        services: salon.services.join("، "),
        planLevel,
        ctrPercent,
        seoScore: isTopPayer ? 94 : isSecondPayer ? 86 : 72 + (idx % 10),
      };
    });

    const filteredRanked =
      priorityFilter === "پرداخت‌کنندگان ویژه (CIP / VIP)"
        ? rankedSalons.filter((r) => r.planLevel !== "عمومی")
        : rankedSalons;

    const keywords = [
      `بهترین سالن زیبایی ${distObj.name}`,
      `سالن رنگ و لایت در ${distObj.name}`,
      `کاشت و طراحی ناخن ${distObj.name} شعاع ${radiusKm} کیلومتر`,
      `میکاپ و شینیون عروس ${distObj.name}`,
      `کراتین و احیای مو نزدیک من تهران`,
    ];

    const allDistrictsSummary = TEHRAN_DISTRICTS.map((d) => ({
      id: d.id,
      name: d.name,
      salonsCount: ALL_220_SALONS.filter((s) => s.district === d.id).length,
      avgCtr: d.id <= 4 ? "6.2%" : "4.1%",
    }));

    return NextResponse.json({
      ok: true,
      districtId: distObj.id,
      districtName: distObj.name,
      keywords,
      rankedSalons: filteredRanked,
      allDistrictsSummary,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "خطا در محاسبه نبض سئو" },
      { status: 500 }
    );
  }
}
