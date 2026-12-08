import { NextRequest, NextResponse } from "next/server";
import {
  addCenterToDb,
  addLeadToDb,
  addPollVoteToDb,
  addPortfolioSampleToDb,
  addReservationToDb,
  PlanTier,
  readDb,
  recordClickInDb,
} from "@/modules/db/store";
import { buildAutoSeoPackage } from "@/modules/seo-engine/auto-seo";
import { runLivePageAudit } from "@/modules/seo-engine/page-audit";
import {
  buildOutreachPitch,
  calculateRevenueSummary,
  MONETIZATION_PLANS,
} from "@/modules/monetization/engine";
import { CenterKind } from "@/modules/salons-22/centers";
import { getRankedEcosystemCenters } from "@/modules/salons-22/ecosystem";
import {
  encryptAdminPayload,
  verifyAdminPasscode,
} from "@/modules/security/pqc-vault";

const SUPPORT_PHONE = "09366681963";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const districtId = Number(searchParams.get("district") || "2") || 2;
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

  const paidPlansByName: Record<string, PlanTier> = {};
  for (const lead of db.leads) {
    if (lead.status === "تایید شده" || lead.plan === "CIP" || lead.plan === "VIP") {
      paidPlansByName[lead.centerName] = lead.plan;
    }
  }

  const rankedCenters = getRankedEcosystemCenters({
    polls: db.polls,
    paidPlansByName,
  });

  const avgRating =
    db.polls.length > 0
      ? Number(
          (
            db.polls.reduce((sum, p) => sum + Number(p.rating || 0), 0) /
            db.polls.length
          ).toFixed(1)
        )
      : 5.0;

  const seo = buildAutoSeoPackage({
    districtId,
    districtName,
    kind,
    service,
    averageRating: avgRating,
    totalPolls: db.polls.length,
  });

  // آمار ارجاع مشتری به تفکیک هر مرکز
  const referralsByCenter: Record<string, number> = {};
  for (const r of db.reservations) {
    referralsByCenter[r.centerName] = (referralsByCenter[r.centerName] || 0) + 1;
  }

  return NextResponse.json({
    ok: true,
    supportPhone: SUPPORT_PHONE,
    plans: Object.values(MONETIZATION_PLANS),
    summary,
    rankedCenters: rankedCenters.slice(0, 60),
    tierCounts: {
      CIP: rankedCenters.filter((c) => c.tier === "CIP").length,
      VIP: rankedCenters.filter((c) => c.tier === "VIP").length,
      عمومی: rankedCenters.filter((c) => c.tier === "عمومی").length,
      clinicsCount: rankedCenters.filter((c) => c.kind === "کلینیک زیبایی").length,
      salonsCount: rankedCenters.filter((c) => c.kind === "سالن زیبایی").length,
    },
    betisa247Status: {
      centerName: "بتی سا سالن (Betisa Salon) - VIP/CIP سعادت‌آباد",
      tier: "CIP",
      stars: 5,
      seo247: "فعال (۲۴/۷ همگام‌سازی خودکار)",
      geo247: "فعال (پاسخ‌دهی هوش مصنوعی ۲۴/۷)",
    },
    reservationsCount: db.reservations.length,
    referralsByCenter,
    polls: db.polls.slice(0, 20),
    pollSummary: {
      totalVotes: db.polls.length,
      averageRating: avgRating,
    },
    seo,
    updatedAt: db.updatedAt,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body?.action || "create_lead");

    if (action === "admin_unlock") {
      const passcode = String(body?.passcode || "");
      if (!verifyAdminPasscode(passcode)) {
        return NextResponse.json(
          { ok: false, error: "کلید امنیتی مدیر نامعتبر است." },
          { status: 403 }
        );
      }

      const db = readDb();
      const referralsByCenter: Record<string, number> = {};
      for (const r of db.reservations) {
        referralsByCenter[r.centerName] = (referralsByCenter[r.centerName] || 0) + 1;
      }

      const adminStats = {
        totalReferredCustomers: db.reservations.length,
        totalLeads: db.leads.length,
        totalCenters: db.centers.length,
        referralsByCenter,
        recentReservations: db.reservations.slice(0, 30),
        recentLeads: db.leads.slice(0, 30),
      };

      return NextResponse.json({
        ok: true,
        securityLayer: "HYBRID-PQC-SHA3-512-SHAKE256-AES256-GCM",
        adminStats,
        encryptedVault: encryptAdminPayload(adminStats),
      });
    }

    if (action === "create_reservation") {
      const customerName = String(body?.customerName || "").trim();
      const customerPhone = String(body?.customerPhone || "").trim();
      if (!customerName || !customerPhone) {
        return NextResponse.json(
          { ok: false, error: "نام و شماره تماس مشتری برای رزرو الزامی است." },
          { status: 400 }
        );
      }
      const reservation = addReservationToDb({
        centerId: String(body?.centerId || "betisa-salon-cip-flagship"),
        centerName: String(
          body?.centerName || "بتی سا سالن (Betisa Salon) - VIP/CIP سعادت‌آباد"
        ),
        kind: body?.kind === "کلینیک زیبایی" ? "کلینیک زیبایی" : "سالن زیبایی",
        districtName: String(body?.districtName || "منطقه ۲ (سعادت‌آباد، شهرک غرب)"),
        customerName,
        customerPhone,
        service: String(body?.service || "رزرو خدمات زیبایی"),
        preferredDate: String(body?.preferredDate || "نزدیک‌ترین زمان"),
      });

      return NextResponse.json({
        ok: true,
        reservation,
      });
    }

    if (action === "track_click") {
      const targetId = String(body?.targetId || "general");
      const clickInfo = recordClickInDb(targetId);
      return NextResponse.json({ ok: true, ...clickInfo });
    }

    if (action === "audit_page") {
      const rawPage = String(body?.page || "").trim();
      if (!rawPage) {
        return NextResponse.json(
          { ok: false, error: "آدرس یا آیدی پیج را وارد کنید." },
          { status: 400 }
        );
      }
      const plan: PlanTier =
        body?.plan === "CIP" || body?.plan === "VIP" ? body.plan : "عمومی";
      const districtName = String(body?.districtName || "منطقه ۲ (سعادت‌آباد)");
      const kind: CenterKind | "همه مراکز" =
        body?.kind === "سالن زیبایی" || body?.kind === "کلینیک زیبایی"
          ? body.kind
          : "همه مراکز";

      const report = runLivePageAudit({
        rawPage,
        plan,
        districtName,
        kind,
      });

      return NextResponse.json({
        ok: true,
        report,
      });
    }

    if (action === "add_portfolio") {
      const centerName = String(body?.centerName || "").trim();
      const title = String(body?.title || "").trim();
      const category = String(body?.category || "نمونه کار زیبایی").trim();
      const imageUrl = String(body?.imageUrl || "").trim();
      const note = String(body?.note || "").trim();

      if (!centerName || !title || !imageUrl) {
        return NextResponse.json(
          { ok: false, error: "نام مرکز، عنوان نمونه کار و لینک تصویر الزامی است." },
          { status: 400 }
        );
      }

      const updatedCenter = addPortfolioSampleToDb({
        centerName,
        title,
        category,
        imageUrl,
        note,
      });

      return NextResponse.json({
        ok: true,
        center: updatedCenter,
      });
    }

    if (action === "submit_poll") {
      const centerName = String(body?.centerName || "").trim();
      const comment = String(body?.comment || "").trim();
      const rating = Number(body?.rating || 5);

      if (!centerName || !comment) {
        return NextResponse.json(
          { ok: false, error: "نام مرکز و متن نظر الزامی است." },
          { status: 400 }
        );
      }

      const poll = addPollVoteToDb({ centerName, rating, comment });
      const db = readDb();
      const averageRating =
        db.polls.length > 0
          ? Number(
              (
                db.polls.reduce((sum, p) => sum + Number(p.rating || 0), 0) /
                db.polls.length
              ).toFixed(1)
            )
          : 5.0;

      return NextResponse.json({
        ok: true,
        poll,
        pollSummary: {
          totalVotes: db.polls.length,
          averageRating,
        },
      });
    }

    if (action === "register_center") {
      const plan: PlanTier =
        body?.plan === "CIP" || body?.plan === "VIP" ? body.plan : "عمومی";
      const kind: "سالن زیبایی" | "کلینیک زیبایی" =
        body?.kind === "کلینیک زیبایی" ? "کلینیک زیبایی" : "سالن زیبایی";
      const district = Number(body?.district || 2) || 2;
      const districtName = String(
        body?.districtName || `منطقه ${district} تهران`
      );
      const name = String(body?.name || "").trim();
      const phone = String(body?.phone || "").trim();
      const email = String(body?.email || "").trim();
      const address = String(body?.address || "").trim();

      if (!name || (!phone && !email)) {
        return NextResponse.json(
          {
            ok: false,
            error: "نام سالن/کلینیک و حداقل یکی از شماره تلفن یا جیمیل الزامی است.",
          },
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
        phone: phone || SUPPORT_PHONE,
        email,
        instagram: body?.instagram ? String(body.instagram).trim() : "",
        website: body?.website ? String(body.website).trim() : "",
        services,
        portfolio: [],
        plan,
      });

      const amountToman = MONETIZATION_PLANS[plan].priceToman;
      const lead = addLeadToDb({
        centerName: name,
        kind,
        districtName,
        phone: phone || SUPPORT_PHONE,
        email,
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

      const pitch =
        buildOutreachPitch({
          centerName: name,
          districtName,
          plan,
          phone: phone || email,
        }) + `\nپشتیبانی بله/واتساپ: ${SUPPORT_PHONE}`;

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
      body?.districtName || "منطقه ۲ (سعادت‌آباد)"
    ).trim();
    const phone = String(body?.phone || SUPPORT_PHONE).trim();
    const email = String(body?.email || "").trim();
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
      email,
      plan,
      amountToman,
      channel,
    });

    const pitch =
      buildOutreachPitch({
        centerName,
        districtName,
        plan,
        phone: phone || email,
      }) + `\nپشتیبانی بله/واتساپ: ${SUPPORT_PHONE}`;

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
