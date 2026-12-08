import { PollVoteRecord, StoredLeadRecord } from "@/modules/db/store";

function escapeCsv(val: unknown): string {
  const str = String(val ?? "").replace(/"/g, '""');
  return `"${str}"`;
}

export function buildLeadsCsv(leads: StoredLeadRecord[]): string {
  const headers = [
    "شناسه",
    "نام مرکز",
    "نوع مرکز",
    "منطقه",
    "تلفن",
    "ایمیل",
    "پلن",
    "مبلغ (تومان)",
    "کانال",
    "وضعیت",
    "تاریخ ثبت",
  ];
  const rows = leads.map((l) => [
    l.id,
    l.centerName,
    l.kind,
    l.districtName,
    l.phone,
    l.email || "-",
    l.plan,
    l.amountToman,
    l.channel,
    l.status,
    l.createdAt,
  ]);
  return "\uFEFF" + [headers, ...rows].map((r) => r.map(escapeCsv).join(",")).join("\n");
}

export function buildPollsCsv(polls: PollVoteRecord[]): string {
  const headers = ["شناسه", "نام مرکز", "امتیاز (از ۵)", "نظر کاربر", "تاریخ ثبت"];
  const rows = polls.map((p) => [
    p.id,
    p.centerName,
    p.rating,
    p.comment,
    p.createdAt,
  ]);
  return "\uFEFF" + [headers, ...rows].map((r) => r.map(escapeCsv).join(",")).join("\n");
}

export function buildLeadsAndPollsDocReport(params: {
  leads: StoredLeadRecord[];
  polls: PollVoteRecord[];
  geoSummary?: string;
}): string {
  const leadsLines =
    params.leads.length > 0
      ? params.leads
          .map(
            (l, idx) =>
              `${idx + 1}. ${l.centerName} (${l.kind}) | ${l.districtName} | پلن: ${l.plan} | مبلغ: ${Number(l.amountToman || 0).toLocaleString("fa-IR")} تومان | تماس: ${l.phone} | وضعیت: ${l.status}`
          )
          .join("\n")
      : "هنوز لیدی ثبت نشده است.";

  const pollsLines =
    params.polls.length > 0
      ? params.polls
          .map(
            (p, idx) =>
              `${idx + 1}. ${p.centerName} | امتیاز: ${p.rating}/5 | نظر: ${p.comment}`
          )
          .join("\n")
      : "هنوز نظری در نظرسنجی ثبت نشده است.";

  return (
    `گزارش جامع لیدها، نظرسنجی‌ها و وضعیت GEO — رویال سالن\n` +
    `====================================================\n\n` +
    (params.geoSummary ? `خلاصه GEO:\n${params.geoSummary}\n\n` : "") +
    `--- لیست لیدها (${params.leads.length}) ---\n${leadsLines}\n\n` +
    `--- لیست نظرسنجی‌ها (${params.polls.length}) ---\n${pollsLines}\n`
  );
}
