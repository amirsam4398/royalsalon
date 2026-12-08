import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import {
  addCenterToDb,
  addLeadToDb,
  addPollVoteToDb,
  addPortfolioSampleToDb,
  DatabaseState,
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

const SUPPORT_PHONE = "09366681963";
const DB_FILE = path.join(process.cwd(), "data", "royalsalon-db.json");

function saveUpdatedDb(state: DatabaseState) {
  try {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      DB_FILE,
      JSON.stringify({ ...state, updatedAt: new Date().toISOString() }, null, 2),
      "utf8"
    );
  } catch {
    // در محیط محدود به حافظه خطا نمی‌دهد
  }
}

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

  const avgRating =
    db.polls.length > 0
      ? Number(
          (
            db.polls.reduce((sum, p) => sum + Number(p.rating || 0), 0) /
            db.polls.length
          ).toFixed(1)
        )
      : 0;

  const seo = buildAutoSeoPackage({
    districtId,
    districtName,
    kind,
    service,
  });

  return NextResponse.json({
    ok: true,
    supportPhone: SUPPORT_PHONE,
    plans: Object.values(MONETIZATION_PLANS),
    summary,
    leads: db.leads.slice(0, 20),
    centers: db.centers.slice(0, 20),
    polls: db.polls.slice(0, 20),
    pollSummary: {
      totalVotes: db.polls.length,
      averageRating: avgRating,
    },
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
      const districtName = String(body?.districtName || "منطقه ۸ تهران");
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
          {
            ok: false,
            error: "نام سالن/کلینیک، عنوان نمونه کار و لینک تصویر الزامی است.",
          },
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
          : 0;

      return NextResponse.json({
        ok: true,
        poll,
        pollSummary: {
          totalVotes: db.polls.length,
          averageRating,
        },
      });
    }

    if (action === "activate_plan") {
      const plan: PlanTier = body?.plan === "CIP" ? "CIP" : "VIP";
      const targetName = String(body?.centerName || "").trim();
      const leadId = String(body?.leadId || "").trim();
      const db = readDb();

      const idx = db.leads.findIndex(
        (item) =>
          (leadId && item.id === leadId) ||
          (targetName && item.centerName.includes(targetName))
      );

      if (idx >= 0) {
        db.leads[idx] = {
          ...db.leads[idx],
          plan,
          amountToman: MONETIZATION_PLANS[plan].priceToman,
          status: "تایید شده",
        };
        saveUpdatedDb(db);
        return NextResponse.json({
          ok: true,
          activatedPlan: plan,
          supportPhone: SUPPORT_PHONE,
          lead: db.leads[idx],
        });
      }

      const activatedLead = addLeadToDb({
        centerName: targetName || "مرکز فعال‌شده",
        kind: body?.kind === "کلینیک زیبایی" ? "کلینیک زیبایی" : "سالن زیبایی",
        districtName: String(body?.districtName || "تهران"),
        phone: String(body?.phone || SUPPORT_PHONE),
        email: body?.email ? String(body.email).trim() : "",
        plan,
        amountToman: MONETIZATION_PLANS[plan].priceToman,
        channel: body?.channel === "واتساپ" ? "واتساپ" : "بله",
        status: "تایید شده",
      });

      return NextResponse.json({
        ok: true,
        activatedPlan: plan,
        supportPhone: SUPPORT_PHONE,
        lead: activatedLead,
      });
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

      const initialPortfolio = Array.isArray(body?.portfolio)
        ? body.portfolio
        : body?.sampleTitle && body?.sampleImageUrl
        ? [
            {
              id: `sample-${Date.now()}`,
              title: String(body.sampleTitle).trim(),
              category: services[0] || "نمونه کار",
              imageUrl: String(body.sampleImageUrl).trim(),
              note: body?.sampleNote ? String(body.sampleNote).trim() : "",
            },
          ]
        : [];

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
        portfolio: initialPortfolio,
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
      body?.districtName || "منطقه ۸ (نارمک، هفت‌حوض)"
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
