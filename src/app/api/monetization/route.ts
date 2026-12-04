import { NextRequest, NextResponse } from "next/server";
import {
  addCenterToDb,
  addLeadToDb,
  PlanTier,
  readDb,
  recordClickInDb,
} from "@/modules/db/store";
import { buildAutoSeoPackage } from "@/modules/seo-engine/auto-seo";
import {
  buildOutreachPitch,
  calculateRevenueSummary,
  MONETIZATION_PLANS,
} from "@/modules/monetization/engine";
import { CenterKind } from "@/modules/salons-22/centers";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const districtId = Number(searchParams.get("district") || "8") || 8;
  const districtName =
    searchParams.get("districtName") || `منطقه ${districtId} تهران`;
  const kindParam = searchParams.get("kind");
  const kind: CenterKind | "همه مراکز" =
    kindParam === "سالن زیبایی" || kindParam === "کلینیک زیبایی"
      ? kindParam
      : "همه مراکز";
  const service = searchParams.get("service") || "همه خدمات";

  const db = readDb();
  const summary = calculateRevenueSummary({
    leads: db.leads,
    clicksByTarget: db.clicksByTarget,
  });

  const seo = buildAutoSeoPackage({
    districtId,
    districtName,
    kind,
    service,
  });

  return NextResponse.json({
    ok: true,
    plans: Object.values(MONETIZATION_PLANS),
    summary,
    leads: db.leads.slice(0, 20),
    customCentersCount: db.centers.length,
    seo,
    updatedAt: db.updatedAt,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body?.action || "create_lead");

    if (action === "track_click") {
      const targetId = String(body?.targetId || "general");
      const clickInfo = recordClickInDb(targetId);
      return NextResponse.json({ ok: true, ...clickInfo });
    }

    if (action === "register_center") {
      const plan: PlanTier =
        body?.plan === "CIP" || body?.plan === "VIP" ? body.plan : "عمومی";
      const kind: "سالن زیبایی" | "کلینیک زیبایی" =
        body?.kind === "کلینیک زیبایی" ? "کلینیک زیبایی" : "سالن زیبایی";
      const district = Number(body?.district || 8) || 8;
      const districtName = String(
        body?.districtName || `منطقه ${district} تهران`
      );
      const name = String(body?.name || "").trim();
      const phone = String(body?.phone || "").trim();
      const address = String(body?.address || "").trim();

      if (!name || !phone) {
        return NextResponse.json(
          { ok: false, error: "نام مرکز و شماره تماس الزامی است." },
          { status: 400 }
        );
      }

      const services: string[] = Array.isArray(body?.services)
        ? body.services.map(String).filter(Boolean)
        : ["زیبایی و خدمات تخصصی"];

      const center = addCenterToDb({
        name,
        kind,
        district,
        districtName,
        address: address || `${districtName}، خیابان اصلی`,
        phone,
        instagram: body?.instagram ? String(body.instagram).trim() : "",
        website: body?.website ? String(body.website).trim() : "",
        services,
        plan,
      });

      const amountToman = MONETIZATION_PLANS[plan].priceToman;
      const lead = addLeadToDb({
        centerName: name,
        kind,
        districtName,
        phone,
        plan,
        amountToman,
        channel: "سایت",
      });

      const seo = buildAutoSeoPackage({
        districtId: district,
        districtName,
        kind,
        service: services[0] || "همه خدمات",
      });

      const pitch = buildOutreachPitch({
        centerName: name,
        districtName,
        plan,
        phone,
      });

      return NextResponse.json({
        ok: true,
        center,
        lead,
        seo,
        pitch,
      });
    }

    const plan: PlanTier =
      body?.plan === "CIP" || body?.plan === "VIP" ? body.plan : "VIP";
    const kind: "سالن زیبایی" | "کلینیک زیبایی" =
      body?.kind === "کلینیک زیبایی" ? "کلینیک زیبایی" : "سالن زیبایی";
    const centerName = String(body?.centerName || "مرکز زیبایی").trim();
    const districtName = String(
      body?.districtName || "منطقه ۸ (نارمک، هفت‌حوض)"
    ).trim();
    const phone = String(body?.phone || "09366681963").trim();
    const channel: "سایت" | "بله" | "واتساپ" | "تلفن" =
      body?.channel === "بله" ||
      body?.channel === "واتساپ" ||
      body?.channel === "تلفن"
        ? body.channel
        : "سایت";

    const amountToman =
      typeof body?.amountToman === "number"
        ? body.amountToman
        : MONETIZATION_PLANS[plan].priceToman;

    const lead = addLeadToDb({
      centerName,
      kind,
      districtName,
      phone,
      plan,
      amountToman,
      channel,
    });

    const pitch = buildOutreachPitch({
      centerName,
      districtName,
      plan,
      phone,
    });

    return NextResponse.json({
      ok: true,
      lead,
      pitch,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "خطا در پردازش درخواست" },
      { status: 500 }
    );
  }
}
