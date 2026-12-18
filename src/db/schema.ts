import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/**
 * Website inquiries received through the contact form when the
 * `database` delivery provider is active (default).
 * Minimal personal data only: what the visitor chose to submit.
 */
export const inquiries = pgTable("inquiries", {
  id: uuid("id").defaultRandom().primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  interest: text("interest").notNull(),
  company: text("company"),
  phone: text("phone"),
  message: text("message").notNull(),
  source: text("source"),
  status: text("status").notNull().default("received"),
});
