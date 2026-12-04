import { NextRequest, NextResponse } from "next/server";

interface ClickStat {
  impressions: number;
  clicks: number;
  lastAction?: string;
  updatedAt: string;
}

const statsStore = new Map<string, ClickStat>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const targetId = String(body.targetId || "global").trim();
    const action = String(body.action || "click").trim();
    const addImpression = Boolean(body.impression);

    const current = statsStore.get(targetId) || {
      impressions: 1,
      clicks: 0,
      updatedAt: new Date().toISOString(),
    };

    if (addImpression) {
      current.impressions += 1;
    } else {
      current.clicks += 1;
      current.lastAction = action;
    }
    current.updatedAt = new Date().toISOString();
    statsStore.set(targetId, current);

    const ctrPercent =
      current.impressions > 0
        ? `${((current.clicks / current.impressions) * 100).toFixed(1)}%`
        : "0.0%";

    return NextResponse.json({
      ok: true,
      targetId,
      impressions: current.impressions,
      clicks: current.clicks,
      ctrPercent,
      lastAction: current.lastAction || null,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "خطا در ثبت کلیک واقعی" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const entries = Array.from(statsStore.entries()).map(([id, stat]) => ({
    id,
    ...stat,
    ctrPercent:
      stat.impressions > 0
        ? `${((stat.clicks / stat.impressions) * 100).toFixed(1)}%`
        : "0.0%",
  }));

  return NextResponse.json({
    ok: true,
    totalTrackedItems: entries.length,
    items: entries,
  });
}
