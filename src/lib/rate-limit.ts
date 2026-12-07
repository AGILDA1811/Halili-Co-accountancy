export type LimitResult = { ok: true } | { ok: false; retryAfter: number };

type Bucket = number[];

const buckets = new Map<string, Bucket>();

export function resetRateLimit(): void {
  buckets.clear();
}

export function limitInMemory(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): LimitResult {
  const windowStart = now - windowMs;
  const hits = (buckets.get(key) ?? []).filter((stamp) => stamp > windowStart);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    const oldest = hits[0] ?? now;
    return { ok: false, retryAfter: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)) };
  }
  hits.push(now);
  buckets.set(key, hits);
  return { ok: true };
}

const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

export async function limitEnquiry(
  ip: string,
  fetchImpl: typeof fetch = fetch,
): Promise<LimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    return limitInMemory(`enquiry:${ip}`, LIMIT, WINDOW_MS);
  }

  const bucket = Math.floor(Date.now() / WINDOW_MS);
  const key = `hc:enquiry:${encodeURIComponent(ip)}:${bucket}`;

  try {
    const response = await fetchImpl(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, Math.ceil(WINDOW_MS / 1000) + 5],
      ]),
      signal: AbortSignal.timeout(4_000),
    });
    if (!response.ok) {
      return limitInMemory(`enquiry:${ip}`, LIMIT, WINDOW_MS);
    }
    const payload = (await response.json()) as { result?: number }[];
    const count = payload[0]?.result ?? 0;
    if (count > LIMIT) {
      return { ok: false, retryAfter: Math.ceil(WINDOW_MS / 1000) };
    }
    return { ok: true };
  } catch {
    return limitInMemory(`enquiry:${ip}`, LIMIT, WINDOW_MS);
  }
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  if (first) {
    return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp.slice(0, 64);
  }
  return "unknown";
}
