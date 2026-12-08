export interface CloudSyncConfig {
  enabled: boolean;
  provider: "none" | "upstash-rest" | "postgres-env";
}

export function getCloudSyncConfig(): CloudSyncConfig {
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    return { enabled: true, provider: "upstash-rest" };
  }
  if (process.env.DATABASE_URL) {
    return { enabled: true, provider: "postgres-env" };
  }
  return { enabled: false, provider: "none" };
}

export async function pushSnapshotToUpstash(key: string, payload: unknown): Promise<boolean> {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return false;
  try {
    const res = await fetch(`${url}/set/${encodeURIComponent(key)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function pullSnapshotFromUpstash<T>(key: string): Promise<T | null> {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  try {
    const res = await fetch(`${url}/get/${encodeURIComponent(key)}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || data.result === null || data.result === undefined) return null;
    if (typeof data.result === "string") {
      return JSON.parse(data.result) as T;
    }
    return data.result as T;
  } catch {
    return null;
  }
}
