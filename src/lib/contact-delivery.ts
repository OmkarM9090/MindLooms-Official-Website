import { sql } from "drizzle-orm";
import { interestLabel, type ContactRequest } from "@/lib/contact-schema";

/**
 * Contact delivery providers (server only — credentials never reach the browser).
 *
 *   CONTACT_PROVIDER=database (default)  persist the inquiry in PostgreSQL (`inquiries` table)
 *   CONTACT_PROVIDER=resend              email through Resend    (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL)
 *   CONTACT_PROVIDER=webhook             POST JSON to a URL      (CONTACT_WEBHOOK_URL, optional CONTACT_WEBHOOK_TOKEN)
 *
 * A submission is reported as successful ONLY when the configured provider accepted it.
 */

export type DeliveryResult = { ok: true } | { ok: false; reason: "not_configured" | "provider_error" };

type Payload = Pick<ContactRequest, "name" | "email" | "interest" | "message" | "company" | "phone" | "source">;

const provider = () => (process.env.CONTACT_PROVIDER || "database").toLowerCase();

async function viaResend(p: Payload): Promise<DeliveryResult> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) return { ok: false, reason: "not_configured" };

  const text = [
    `Name: ${p.name}`,
    `Email: ${p.email}`,
    `Interest: ${interestLabel(p.interest)}`,
    p.company ? `Company / society: ${p.company}` : null,
    p.phone ? `Phone: ${p.phone}` : null,
    p.source ? `Sent from: ${p.source}` : null,
    "",
    p.message,
  ]
    .filter((l) => l !== null)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: p.email,
      subject: `New inquiry — ${interestLabel(p.interest)}`,
      text,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    console.error(`[contact] resend rejected the message (HTTP ${res.status})`);
    return { ok: false, reason: "provider_error" };
  }
  return { ok: true };
}

async function viaWebhook(p: Payload): Promise<DeliveryResult> {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return { ok: false, reason: "not_configured" };
  const token = process.env.CONTACT_WEBHOOK_TOKEN;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ type: "mindlooms.inquiry", receivedAt: new Date().toISOString(), ...p }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    console.error(`[contact] webhook rejected the message (HTTP ${res.status})`);
    return { ok: false, reason: "provider_error" };
  }
  return { ok: true };
}

let tableReady: Promise<void> | null = null;

async function viaDatabase(p: Payload): Promise<DeliveryResult> {
  if (!process.env.DATABASE_URL) return { ok: false, reason: "not_configured" };
  const { db } = await import("@/db");
  const { inquiries } = await import("@/db/schema");
  // Idempotent bootstrap so a fresh database works without a manual migration.
  tableReady ??= db
    .execute(
      sql`create table if not exists inquiries (
        id uuid primary key default gen_random_uuid(),
        created_at timestamptz not null default now(),
        name text not null,
        email text not null,
        interest text not null,
        company text,
        phone text,
        message text not null,
        source text,
        status text not null default 'received'
      )`,
    )
    .then(() => undefined);
  try {
    await tableReady;
    await db.insert(inquiries).values({
      name: p.name,
      email: p.email,
      interest: p.interest,
      company: p.company || null,
      phone: p.phone || null,
      message: p.message,
      source: p.source || null,
    });
    return { ok: true };
  } catch (err) {
    tableReady = null;
    console.error("[contact] database insert failed:", err instanceof Error ? err.name : "unknown error");
    return { ok: false, reason: "provider_error" };
  }
}

export async function deliverInquiry(p: Payload): Promise<DeliveryResult> {
  try {
    switch (provider()) {
      case "resend":
        return await viaResend(p);
      case "webhook":
        return await viaWebhook(p);
      case "database":
        return await viaDatabase(p);
      default:
        return { ok: false, reason: "not_configured" };
    }
  } catch (err) {
    console.error("[contact] delivery error:", err instanceof Error ? err.name : "unknown error");
    return { ok: false, reason: "provider_error" };
  }
}
