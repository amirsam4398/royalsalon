import { NextRequest, NextResponse } from "next/server";
import { ALL_220_SALONS, TEHRAN_DISTRICTS } from "@/modules/salons-22/data";

export async function GET(request: NextRequest) {
  const districtParam = request.nextUrl.searchParams.get("district");
  const district = districtParam ? Number(districtParam) : null;

  const filtered = district
    ? ALL_220_SALONS.filter((s) => s.district === district)
    : ALL_220_SALONS;

  return NextResponse.json({
    ok: true,
    totalDistricts: TEHRAN_DISTRICTS.length,
    targetSalonsCount: 220,
    activeCount: filtered.length,
    salons: filtered,
  });
}
