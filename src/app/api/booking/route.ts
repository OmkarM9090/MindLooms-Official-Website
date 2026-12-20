import { NextResponse } from "next/server";
import { z } from "zod";
import { contactLimits as L } from "@/config/site";
import { deliverInquiry } from "@/lib/contact-delivery";
import { rateLimit, rememberSubmission, seenSubmission } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const bookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(L.nameMax),
  email: z.string().trim().email("Please enter a valid email address.").max(L.emailMax),
  timezone: z.string().trim().min(2).max(64).default("Asia/Kolkata"),
  slotStart: z.string().trim().optional(),
  preferredWindow: z.string().trim().max(120).optional(),
  note: z.string().trim().max(500).optional(),
  website: z.string().max(0).optional(),
  elapsed: z.number().optional(),
  submissionId: z.string().min(8).max(80),
});

function json(body: unknown, status = 200, headers?: HeadersInit) {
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
  if (!origin) return true;
  const host = req.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!isTrustedOrigin(req)) return json({ ok: false, error: "Forbidden request origin." }, 403);
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json({ ok: false, error: "Unsupported request." }, 415);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "");
      if (k && !(k in fieldErrors)) fieldErrors[k] = issue.message;
    }
    return json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, 400);
  }

  const data = parsed.data;
  if (data.website) return json({ ok: false, error: "We couldn't accept this request." }, 422);
  if (typeof data.elapsed === "number" && data.elapsed < 1200) {
    return json({ ok: false, error: "Please take a moment before submitting." }, 422);
  }
  if (seenSubmission(data.submissionId)) {
    return json({ ok: true, mode: "request_received" });
  }

  const limit = rateLimit(`booking:${clientIp(req)}`, L.rateMax, L.rateWindowMs);
  if (!limit.allowed) {
    return json(
      { ok: false, error: "Too many booking requests. Please try again shortly." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const calKey = process.env.CAL_API_KEY || "";
  const calEventId = Number(process.env.CAL_EVENT_TYPE_ID || 0);

  // Genuine Cal.com live booking when configured + live slot selected
  if (calKey && calEventId && data.slotStart) {
    try {
      const res = await fetch("https://api.cal.com/v2/bookings", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${calKey}`,
          "cal-api-version": "2024-08-13",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          start: data.slotStart,
          eventTypeId: calEventId,
          attendee: {
            name: data.name,
            email: data.email,
            timeZone: data.timezone,
          },
          metadata: data.note ? { note: data.note } : undefined,
        }),
      });

      if (res.ok) {
        const result = (await res.json()) as {
          data?: { uid?: string; meetingUrl?: string; start?: string };
        };
        rememberSubmission(data.submissionId);
        return json({
          ok: true,
          mode: "cal_confirmed",
          timezone: data.timezone,
          start: result.data?.start ?? data.slotStart,
          meetingUrl: result.data?.meetingUrl ?? null,
        });
      }
    } catch {
      return json({ ok: false, error: "Could not confirm calendar slot. Please try another time." }, 502);
    }
    return json({ ok: false, error: "Selected slot is no longer available. Please pick another time." }, 409);
  }

  // Honest inquiry-backed scheduling request when live calendar API is unconfigured
  const summaryMessage = [
    `Discovery call request (30 min · Google Meet)`,
    `Preferred window: ${data.preferredWindow || data.slotStart || "Flexible"}`,
    `Timezone: ${data.timezone}`,
    data.note ? `Note: ${data.note}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const delivered = await deliverInquiry({
    name: data.name,
    email: data.email,
    interest: "other",
    message: summaryMessage,
    source: "/meeting-portal",
  });

  if (!delivered.ok) {
    return json(
      {
        ok: false,
        error:
          delivered.reason === "not_configured"
            ? "Scheduling delivery is not configured yet. Please reach us directly."
            : "Could not submit your request right now. Please try again shortly.",
      },
      502,
    );
  }

  rememberSubmission(data.submissionId);
  return json({
    ok: true,
    mode: "request_received",
    timezone: data.timezone,
    preferredWindow: data.preferredWindow || "Next available slot",
  });
}
