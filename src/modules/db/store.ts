import fs from "fs";
import path from "path";
import {
  getCloudSyncConfig,
  pullSnapshotFromUpstash,
  pushSnapshotToUpstash,
} from "./cloud-bridge";

export type PlanTier = "عمومی" | "VIP" | "CIP";

export interface PortfolioSample {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  note?: string;
}

export interface PollVoteRecord {
  id: string;
  centerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ReservationRecord {
  id: string;
  centerId: string;
  centerName: string;
  kind: "سالن زیبایی" | "کلینیک زیبایی";
  districtName: string;
  customerName: string;
  customerPhone: string;
  service: string;
  preferredDate: string;
  status: "ثبت شده" | "ارجاع به مرکز" | "انجام شده";
  createdAt: string;
}

export interface StoredCenterRecord {
  id: string;
  name: string;
  kind: "سالن زیبایی" | "کلینیک زیبایی";
  district: number;
  districtName: string;
  address: string;
  phone: string;
  email?: string;
  instagram?: string;
  website?: string;
  services: string[];
  portfolio: PortfolioSample[];
  plan: PlanTier;
  createdAt: string;
}

export interface StoredLeadRecord {
  id: string;
  centerName: string;
  kind: "سالن زیبایی" | "کلینیک زیبایی";
  districtName: string;
  phone: string;
  email?: string;
  plan: PlanTier;
  amountToman: number;
  channel: "سایت" | "بله" | "واتساپ" | "تلفن";
  status: "جدید" | "در حال پیگیری" | "تایید شده";
  createdAt: string;
}

export interface DatabaseState {
  centers: StoredCenterRecord[];
  leads: StoredLeadRecord[];
  polls: PollVoteRecord[];
  reservations: ReservationRecord[];
  clicksByTarget: Record<string, number>;
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "royalsalon-db.json");

const MEMORY_FALLBACK: DatabaseState = {
  centers: [],
  leads: [],
  polls: [],
  reservations: [],
  clicksByTarget: {},
  updatedAt: new Date().toISOString(),
};

function ensureDbFile(): DatabaseState {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const initial: DatabaseState = {
        ...MEMORY_FALLBACK,
        updatedAt: new Date().toISOString(),
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
      return initial;
    }
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<DatabaseState>;
    return {
      centers: Array.isArray(parsed.centers) ? parsed.centers : [],
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      polls: Array.isArray(parsed.polls) ? parsed.polls : [],
      reservations: Array.isArray(parsed.reservations) ? parsed.reservations : [],
      clicksByTarget:
        parsed.clicksByTarget && typeof parsed.clicksByTarget === "object"
          ? parsed.clicksByTarget
          : {},
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return MEMORY_FALLBACK;
  }
}

function persistDb(state: DatabaseState): DatabaseState {
  const next: DatabaseState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  MEMORY_FALLBACK.centers = next.centers;
  MEMORY_FALLBACK.leads = next.leads;
  MEMORY_FALLBACK.polls = next.polls;
  MEMORY_FALLBACK.reservations = next.reservations;
  MEMORY_FALLBACK.clicksByTarget = next.clicksByTarget;
  MEMORY_FALLBACK.updatedAt = next.updatedAt;

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(next, null, 2), "utf8");
  } catch {
    // fallback در حافظه
  }

  const cfg = getCloudSyncConfig();
  if (cfg.enabled && cfg.provider === "upstash-rest") {
    void pushSnapshotToUpstash("royalsalon:state", next);
  }
  return next;
}

export function readDb(): DatabaseState {
  return ensureDbFile();
}

export async function syncDbWithCloud(): Promise<DatabaseState> {
  const local = ensureDbFile();
  const cfg = getCloudSyncConfig();
  if (!cfg.enabled || cfg.provider !== "upstash-rest") return local;
  const remote = await pullSnapshotFromUpstash<DatabaseState>("royalsalon:state");
  if (remote && remote.updatedAt && remote.updatedAt > local.updatedAt) {
    return persistDb(remote);
  }
  await pushSnapshotToUpstash("royalsalon:state", local);
  return local;
}

export function addReservationToDb(input: {
  centerId: string;
  centerName: string;
  kind: "سالن زیبایی" | "کلینیک زیبایی";
  districtName: string;
  customerName: string;
  customerPhone: string;
  service: string;
  preferredDate: string;
}): ReservationRecord {
  const db = ensureDbFile();
  const record: ReservationRecord = {
    id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    centerId: input.centerId || "general",
    centerName: input.centerName.trim() || "بتی سا سالن (Betisa Salon)",
    kind: input.kind,
    districtName: input.districtName,
    customerName: input.customerName.trim(),
    customerPhone: input.customerPhone.trim(),
    service: input.service.trim() || "مشاوره و رزرو خدمات",
    preferredDate: input.preferredDate.trim() || "نزدیک‌ترین زمان",
    status: "ارجاع به مرکز",
    createdAt: new Date().toISOString(),
  };
  db.reservations.unshift(record);
  const targetKey = `center:${record.centerName}`;
  db.clicksByTarget[targetKey] = (db.clicksByTarget[targetKey] || 0) + 1;
  persistDb(db);
  return record;
}

export function addCenterToDb(
  input: Omit<StoredCenterRecord, "id" | "createdAt">
): StoredCenterRecord {
  const db = ensureDbFile();
  const record: StoredCenterRecord = {
    ...input,
    portfolio: Array.isArray(input.portfolio) ? input.portfolio : [],
    id: `db-center-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };
  db.centers.unshift(record);
  persistDb(db);
  return record;
}

export function addPortfolioSampleToDb(params: {
  centerName: string;
  title: string;
  category: string;
  imageUrl: string;
  note?: string;
}): StoredCenterRecord | null {
  const db = ensureDbFile();
  const targetIdx = db.centers.findIndex(
    (c) => c.name.trim() === params.centerName.trim()
  );
  const newSample: PortfolioSample = {
    id: `sample-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    title: params.title,
    category: params.category,
    imageUrl: params.imageUrl,
    note: params.note || "",
  };

  if (targetIdx >= 0) {
    db.centers[targetIdx] = {
      ...db.centers[targetIdx],
      portfolio: [newSample, ...(db.centers[targetIdx].portfolio || [])],
    };
    persistDb(db);
    return db.centers[targetIdx];
  }

  return addCenterToDb({
    name: params.centerName,
    kind: "سالن زیبایی",
    district: 8,
    districtName: "منطقه ۸ تهران",
    address: "تهران",
    phone: "09366681963",
    services: [params.category],
    portfolio: [newSample],
    plan: "عمومی",
  });
}

export function addPollVoteToDb(input: {
  centerName: string;
  rating: number;
  comment: string;
}): PollVoteRecord {
  const db = ensureDbFile();
  const safeRating = Math.min(5, Math.max(1, Number(input.rating) || 5));
  const record: PollVoteRecord = {
    id: `poll-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    centerName: input.centerName.trim() || "بتی سا سالن",
    rating: safeRating,
    comment: input.comment.trim(),
    createdAt: new Date().toISOString(),
  };
  db.polls.unshift(record);
  persistDb(db);
  return record;
}

export function addLeadToDb(
  input: Omit<StoredLeadRecord, "id" | "createdAt" | "status"> & {
    status?: StoredLeadRecord["status"];
  }
): StoredLeadRecord {
  const db = ensureDbFile();
  const record: StoredLeadRecord = {
    ...input,
    id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    status: input.status || "جدید",
    createdAt: new Date().toISOString(),
  };
  db.leads.unshift(record);
  persistDb(db);
  return record;
}

export function recordClickInDb(targetId: string): {
  targetId: string;
  count: number;
  totalClicks: number;
} {
  const db = ensureDbFile();
  const key = targetId.trim() || "general";
  db.clicksByTarget[key] = (db.clicksByTarget[key] || 0) + 1;
  persistDb(db);

  const totalClicks = Object.values(db.clicksByTarget).reduce(
    (sum, n) => sum + (Number(n) || 0),
    0
  );
  return {
    targetId: key,
    count: db.clicksByTarget[key],
    totalClicks,
  };
}
