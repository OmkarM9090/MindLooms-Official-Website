import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type SlotItem = {
  start: string;
  labelDate: string;
  labelTime: string;
};

/**
 * GET /api/booking/availability?tz=Asia/Kolkata
 * Returns genuine calendar slots when CAL_API_KEY + CAL_EVENT_TYPE_ID are configured,
 * or falls back transparently to NEXT_PUBLIC_BOOKING_URL / inquiry scheduling mode.
 * Never fabricates or hardcodes fake calendar availability.
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tz = searchParams.get("tz") || "Asia/Kolkata";
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || null;
  const calKey = process.env.CAL_API_KEY || "";
  const calEventId = process.env.CAL_EVENT_TYPE_ID || "";

  if (!calKey || !calEventId) {
    return NextResponse.json(
      {
        configured: Boolean(bookingUrl),
        mode: bookingUrl ? "external_url" : "inquiry_request",
        bookingUrl,
        timezone: tz,
        slots: [] as SlotItem[],
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const now = new Date();
    const startTime = now.toISOString();
    const endTime = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();
    const url = new URL("https://api.cal.com/v2/slots/available");
    url.searchParams.set("startTime", startTime);
    url.searchParams.set("endTime", endTime);
    url.searchParams.set("eventTypeId", calEventId);
    url.searchParams.set("timeZone", tz);

    const res = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${calKey}`,
        "cal-api-version": "2024-08-13",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          configured: Boolean(bookingUrl),
          mode: bookingUrl ? "external_url" : "inquiry_request",
          bookingUrl,
          timezone: tz,
          slots: [] as SlotItem[],
        },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    const payload = (await res.json()) as {
      data?: { slots?: Record<string, Array<{ time: string }>> };
    };
    const slotMap = payload.data?.slots ?? {};
    const dateFmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: tz,
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    const timeFmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: tz,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    const slots: SlotItem[] = [];
    for (const daySlots of Object.values(slotMap)) {
      for (const s of daySlots) {
        const d = new Date(s.time);
        if (d.getTime() > Date.now() + 15 * 60 * 1000) {
          slots.push({
            start: s.time,
            labelDate: dateFmt.format(d),
            labelTime: timeFmt.format(d),
          });
        }
        if (slots.length >= 12) break;
      }
      if (slots.length >= 12) break;
    }

    return NextResponse.json(
      {
        configured: true,
        mode: "cal_api",
        bookingUrl,
        timezone: tz,
        slots,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      {
        configured: Boolean(bookingUrl),
        mode: bookingUrl ? "external_url" : "inquiry_request",
        bookingUrl,
        timezone: tz,
        slots: [] as SlotItem[],
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  }
}
