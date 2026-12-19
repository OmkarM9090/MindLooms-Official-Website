import { NextResponse } from "next/server";
import { contactLimits as L } from "@/config/site";
import { deliverInquiry } from "@/lib/contact-delivery";
import { contactRequestSchema, type ContactInput, type ContactResponse } from "@/lib/contact-schema";
import { rateLimit, rememberSubmission, seenSubmission } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;

function json(body: ContactResponse, status = 200, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}

function isTrustedOrigin(req: Request): boolean {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return false;

  const origin = req.headers.get("origin");
  if (!origin) return true; // Non-browser / same-origin clients without Origin header

  const host = req.headers.get("host");
  if (!host) return false;
  try {
    const parsed = new URL(origin);
    return parsed.host === host;
  } catch {
    return false;
  }
}

/**
 * POST /api/contact
 * Defences: Same-origin / Fetch-Metadata check, JSON-only (cross-site forms cannot send it),
 * size cap, schema validation, honeypot, minimum fill time, per-IP rate limit, duplicate-submission guard.
 * Personal data is never logged.
 */
export async function POST(req: Request) {
  if (!isTrustedOrigin(req)) {
    return json({ ok: false, error: "Forbidden request origin." }, 403);
  }

  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json({ ok: false, error: "Unsupported request." }, 415);
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, error: "Your message is too large." }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactInput | undefined;
      if (key && !(key in fieldErrors)) fieldErrors[key] = issue.message;
    }
    return json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, 400);
  }
  const data = parsed.data;

  // Spam mitigation
  if (data.website) return json({ ok: false, error: "We couldn't accept this submission." }, 422);
  if (typeof data.elapsed === "number" && data.elapsed < L.minFillMs) {
    return json({ ok: false, error: "Please take a moment to review your message, then send it again." }, 422);
  }

  // Duplicate guard (already accepted) — idempotent success for double clicks / retries
  if (seenSubmission(data.submissionId)) return json({ ok: true });

  const limit = rateLimit(`contact:${clientIp(req)}`, L.rateMax, L.rateWindowMs);
  if (!limit.allowed) {
    return json(
      {
        ok: false,
        error: "You've sent several messages recently. Please try again in a few minutes.",
        retryAfterSeconds: limit.retryAfterSeconds,
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const result = await deliverInquiry({
    name: data.name,
    email: data.email,
    interest: data.interest,
    message: data.message,
    company: data.company,
    phone: data.phone,
    source: data.source,
  });

  if (!result.ok) {
    const notConfigured = result.reason === "not_configured";
    return json(
      {
        ok: false,
        error: notConfigured
          ? "Our inquiry system isn't available right now, so your message was not sent. Please try again later."
          : "We couldn't deliver your message just now. Nothing was sent — please try again in a moment.",
      },
      notConfigured ? 503 : 502,
    );
  }

  rememberSubmission(data.submissionId);
  return json({ ok: true });
}

export function GET() {
  return json({ ok: false, error: "Method not allowed." }, 405, { Allow: "POST" });
}
