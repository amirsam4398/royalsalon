import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { runRagSeoGeoAudit } from "@/modules/seo-engine/rag-engine";

const FREE_QUOTA_LIMIT = 3;

// نگهداری موقت مصرف هر کلاینت در سمت سرور (شامل حالت ناشناس)
const globalForQuota = globalThis as unknown as {
  __royalsalonRagUsageMap?: Map<string, number>;
};

const usageMap =
  globalForQuota.__royalsalonRagUsageMap ?? new Map<string, number>();
globalForQuota.__royalsalonRagUsageMap = usageMap;

function buildClientFingerprint(req: NextRequest): string {
  const forwardedFor = req.headers.get("x-forwarded-for") || "";
  const realIp = req.headers.get("x-real-ip") || "";
  const ip = (forwardedFor.split(",")[0] || realIp || "local-client").trim();
  const ua = (req.headers.get("user-agent") || "unknown-ua").trim();
  const salt = process.env.RAG_QUOTA_SALT || "royalsalon-server-quota-salt-2026";

  return crypto
    .createHash("sha256")
    .update(`${ip}|${ua}|${salt}`)
    .digest("hex");
}

export async function GET(req: NextRequest) {
  const key = buildClientFingerprint(req);
  const used = usageMap.get(key) ?? 0;
  const remaining = Math.max(0, FREE_QUOTA_LIMIT - used);

  return NextResponse.json({
    limit: FREE_QUOTA_LIMIT,
    used,
    remaining,
    quotaExceeded: used >= FREE_QUOTA_LIMIT,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const query = typeof body?.query === "string" ? body.query.trim() : "";

    if (!query) {
      return NextResponse.json(
        { error: "لطفاً آیدی پیج، نام مرکز یا کلیدواژه را وارد کنید." },
        { status: 400 }
      );
    }

    const key = buildClientFingerprint(req);
    const currentUsed = usageMap.get(key) ?? 0;

    if (currentUsed >= FREE_QUOTA_LIMIT) {
      return NextResponse.json(
        {
          quotaExceeded: true,
          limit: FREE_QUOTA_LIMIT,
          used: currentUsed,
          remaining: 0,
          message:
            "سهمیه ۳ بار آنالیز رایگان شما در سرور ثبت و تکمیل شده است. برای ادامه، پلن پولی را انتخاب کنید.",
        },
        { status: 402 }
      );
    }

    const nextUsed = currentUsed + 1;
    usageMap.set(key, nextUsed);
    const remaining = Math.max(0, FREE_QUOTA_LIMIT - nextUsed);
    const report = runRagSeoGeoAudit(query);

    return NextResponse.json({
      quotaExceeded: nextUsed >= FREE_QUOTA_LIMIT,
      limit: FREE_QUOTA_LIMIT,
      used: nextUsed,
      remaining,
      report,
    });
  } catch {
    return NextResponse.json(
      { error: "خطا در پردازش درخواست آنالیز RAG" },
      { status: 500 }
    );
  }
}
