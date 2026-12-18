/**
 * Minimal sliding-window rate limiter (in-memory, per server instance).
 * Good enough for a single Node process; for multi-instance deployments replace the Map with a
 * shared store (Redis / Upstash) behind the same function signature. See docs/BLOCKERS.md.
 */
type Entry = number[];
const hits = new Map<string, Entry>();
let lastSweep = 0;

export function rateLimit(key: string, max: number, windowMs: number, now = Date.now()) {
  if (now - lastSweep > windowMs) {
    lastSweep = now;
    for (const [k, v] of hits) {
      if (!v.length || now - v[v.length - 1] > windowMs) hits.delete(k);
    }
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return { allowed: false as const, retryAfterSeconds: Math.max(1, Math.ceil((windowMs - (now - recent[0])) / 1000)) };
  }
  recent.push(now);
  hits.set(key, recent);
  return { allowed: true as const, remaining: max - recent.length };
}

/** Short-lived memory of accepted submission ids, used for duplicate protection. */
const accepted = new Map<string, number>();
export function seenSubmission(id: string, ttlMs = 15 * 60 * 1000, now = Date.now()) {
  for (const [k, t] of accepted) if (now - t > ttlMs) accepted.delete(k);
  return accepted.has(id);
}
export function rememberSubmission(id: string, now = Date.now()) {
  accepted.set(id, now);
}
