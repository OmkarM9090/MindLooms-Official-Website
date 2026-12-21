import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const tz = new URL(req.url).searchParams.get("tz") || "Asia/Kolkata";
  const url = process.env.NEXT_PUBLIC_BOOKING_URL;
  const bookingUrl = url?.startsWith("https://") ? url : null;
  const key = process.env.CAL_API_KEY;
  const eventId = process.env.CAL_EVENT_TYPE_ID;
  const headers = { "Cache-Control": "no-store" };
  const fallback = (failed = false) => NextResponse.json({
    configured: Boolean(bookingUrl),
    mode: bookingUrl ? "external_url" : failed ? "unavailable" : "inquiry_request",
    bookingUrl, timezone: tz, slots: [],
  }, { headers });

  if (!key || !eventId) return fallback();
  try {
    const date = new Intl.DateTimeFormat("en-IN", {
      timeZone: tz, weekday: "short", month: "short", day: "numeric",
    });
    const time = new Intl.DateTimeFormat("en-IN", {
      timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true,
    });
    const now = Date.now();
    const query = new URLSearchParams({
      eventTypeId: eventId,
      start: new Date(now).toISOString(),
      end: new Date(now + 7 * 86400000).toISOString(),
      timeZone: tz,
    });
    const response = await fetch(`https://api.cal.com/v2/slots?${query}`, {
      headers: { Authorization: `Bearer ${key}`, "cal-api-version": "2024-09-04" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return fallback(true);

    const result: { status: string; data: Record<string, { start: string }[]> } = await response.json();
    if (result.status !== "success" || !result.data) return fallback(true);
    const slots = Object.values(result.data).flat()
      .map(({ start }) => Date.parse(start))
      .filter(ms => ms > Date.now())
      .sort((a, b) => a - b)
      .map(ms => ({ start: new Date(ms).toISOString(), labelDate: date.format(ms), labelTime: time.format(ms) }));

    return NextResponse.json({
      configured: true, mode: "cal_api", bookingUrl, timezone: tz, slots,
    }, { headers });
  } catch {
    return fallback(true);
  }
}
