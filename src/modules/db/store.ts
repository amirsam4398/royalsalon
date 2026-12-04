import fs from "fs";
import path from "path";

export type PlanTier = "عمومی" | "VIP" | "CIP";

export interface StoredCenterRecord {
  id: string;
  name: string;
  kind: "سالن زیبایی" | "کلینیک زیبایی";
  district: number;
  districtName: string;
  address: string;
  phone: string;
  instagram?: string;
  website?: string;
  services: string[];
  plan: PlanTier;
  createdAt: string;
}

export interface StoredLeadRecord {
  id: string;
  centerName: string;
  kind: "سالن زیبایی" | "کلینیک زیبایی";
  districtName: string;
  phone: string;
  plan: PlanTier;
  amountToman: number;
  channel: "سایت" | "بله" | "واتساپ" | "تلفن";
  status: "جدید" | "در حال پیگیری" | "تایید شده";
  createdAt: string;
}

export interface DatabaseState {
  centers: StoredCenterRecord[];
  leads: StoredLeadRecord[];
  clicksByTarget: Record<string, number>;
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "royalsalon-db.json");

const MEMORY_FALLBACK: DatabaseState = {
  centers: [],
  leads: [],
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
    const parsed = JSON.parse(raw) as DatabaseState;
    return {
      centers: Array.isArray(parsed.centers) ? parsed.centers : [],
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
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
  MEMORY_FALLBACK.clicksByTarget = next.clicksByTarget;
  MEMORY_FALLBACK.updatedAt = next.updatedAt;

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(next, null, 2), "utf8");
  } catch {
    // در محیط‌های محدود به حافظه از MEMORY_FALLBACK استفاده می‌شود
  }
  return next;
}

export function readDb(): DatabaseState {
  return ensureDbFile();
}

export function addCenterToDb(
  input: Omit<StoredCenterRecord, "id" | "createdAt">
): StoredCenterRecord {
  const db = ensureDbFile();
  const record: StoredCenterRecord = {
    ...input,
    id: `db-center-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };
  db.centers.unshift(record);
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
