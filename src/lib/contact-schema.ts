import { z } from "zod";
import { contactLimits as L, inquiryInterests, type InquiryInterest } from "@/config/site";

const interestValues = inquiryInterests.map((i) => i.value) as [InquiryInterest, ...InquiryInterest[]];

/** Shared by the browser form (React Hook Form) and the server route — one source of truth. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(L.nameMax, `Please keep your name under ${L.nameMax} characters.`),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(L.emailMax, "That email address is too long.")
    .email("Enter a valid email address, like name@company.com."),
  interest: z.enum(interestValues, { message: "Choose the area you are interested in." }),
  message: z
    .string()
    .trim()
    .min(L.messageMin, `Please add a little more detail — at least ${L.messageMin} characters.`)
    .max(L.messageMax, `Please keep your message under ${L.messageMax} characters.`),
  company: z.string().trim().max(L.companyMax, `Please keep this under ${L.companyMax} characters.`).optional(),
  phone: z
    .string()
    .trim()
    .max(L.phoneMax, "That phone number is too long.")
    .regex(/^[+()\-\s\d.]*$/, "Use digits, spaces, + or - only.")
    .optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Transport envelope: validated fields + anti-abuse metadata. */
export const contactRequestSchema = contactSchema.extend({
  /** Honeypot — must stay empty. Real users never see this field. */
  website: z.string().max(0).optional(),
  /** Milliseconds between form render and submit (cheap bot-speed signal). */
  elapsed: z.number().int().nonnegative().optional(),
  /** Client-generated id used to ignore accidental duplicate submissions. */
  submissionId: z.string().min(8).max(64),
  /** Page the inquiry was sent from. */
  source: z.string().max(120).optional(),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<keyof ContactInput, string>>; retryAfterSeconds?: number };

export const interestLabel = (value: string) => inquiryInterests.find((i) => i.value === value)?.label ?? value;
