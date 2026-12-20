"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, LazyMotion, m } from "motion/react";
import { AlertCircle, CheckCircle2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactLimits as L, inquiryInterests } from "@/config/site";
import { contactSchema, type ContactInput, type ContactResponse } from "@/lib/contact-schema";
import { cn } from "@/lib/cn";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

type Status = "idle" | "submitting" | "success" | "error";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="field-error" role="alert">
      <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function ContactForm({ source = "/" }: { source?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const startedAt = useRef<number>(0);
  const submissionId = useRef<string>("");
  const inFlight = useRef(false);
  const successRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", interest: undefined, message: "", company: "", phone: "" },
  });

  useEffect(() => {
    startedAt.current = Date.now();
    submissionId.current = crypto.randomUUID();
    const wanted = new URLSearchParams(window.location.search).get("interest");
    if (wanted && inquiryInterests.some((i) => i.value === wanted)) {
      setValue("interest", wanted as ContactInput["interest"]);
    }
  }, [setValue]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const onSubmit = async (values: ContactInput) => {
    if (inFlight.current) return; // duplicate-submission protection
    inFlight.current = true;
    setStatus("submitting");
    setFormError(null);
    const honeypot = (document.getElementById("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          company: values.company || undefined,
          phone: values.phone || undefined,
          website: honeypot,
          elapsed: Date.now() - startedAt.current,
          submissionId: submissionId.current,
          source,
        }),
      });
      const data = (await res.json().catch(() => null)) as ContactResponse | null;
      if (res.ok && data?.ok) {
        setStatus("success");
        reset();
        return;
      }
      if (data && !data.ok && data.fieldErrors) {
        for (const [field, message] of Object.entries(data.fieldErrors)) {
          setError(field as keyof ContactInput, { type: "server", message }, { shouldFocus: true });
        }
      }
      setFormError(
        data && !data.ok ? data.error : "Something went wrong and your message was not sent. Please try again.",
      );
      setStatus("error");
    } catch {
      setFormError("We couldn't reach the server, so your message was not sent. Check your connection and try again.");
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  };

  const describe = (name: keyof ContactInput) => (errors[name] ? `${name}-error` : undefined);

  return (
    <LazyMotion features={loadFeatures}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <m.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[28rem] flex-col justify-center"
          >
            <CheckCircle2 size={40} strokeWidth={1.5} className="text-success" aria-hidden="true" />
            <h3 ref={successRef} tabIndex={-1} className="mt-6 font-display text-h3 font-semibold outline-none">
              Thank you — your message has been received.
            </h3>
            <p role="status" className="mt-3 max-w-[46ch] text-muted">
              We read every inquiry and will follow up by email with a sensible next step. If you need to add
              something, you can send another message.
            </p>
            <div className="mt-8">
              <Button
                variant="secondary"
                onClick={() => {
                  submissionId.current = crypto.randomUUID();
                  startedAt.current = Date.now();
                  setStatus("idle");
                }}
              >
                Send another inquiry
              </Button>
            </div>
          </m.div>
        ) : (
          <m.form
            key="form"
            noValidate
            onSubmit={(e) => {
              void handleSubmit(onSubmit)(e);
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            aria-describedby={formError ? "form-error" : undefined}
            className="grid gap-5 sm:grid-cols-2"
          >
            <div>
              <label htmlFor="name" className="field-label">
                Full name <span aria-hidden="true">*</span>
                <span className="sr-only"> (required)</span>
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                maxLength={L.nameMax}
                aria-required="true"
                aria-invalid={errors.name ? "true" : undefined}
                aria-describedby={describe("name")}
                className="field-control"
                {...register("name")}
              />
              <FieldError id="name-error" message={errors.name?.message} />
            </div>

            <div>
              <label htmlFor="email" className="field-label">
                Email <span aria-hidden="true">*</span>
                <span className="sr-only"> (required)</span>
              </label>
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={L.emailMax}
                aria-required="true"
                aria-invalid={errors.email ? "true" : undefined}
                aria-describedby={describe("email")}
                className="field-control"
                {...register("email")}
              />
              <FieldError id="email-error" message={errors.email?.message} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="interest" className="field-label">
                Area of interest <span aria-hidden="true">*</span>
                <span className="sr-only"> (required)</span>
              </label>
              <div className="relative">
                <select
                  id="interest"
                  aria-required="true"
                  aria-invalid={errors.interest ? "true" : undefined}
                  aria-describedby={describe("interest")}
                  defaultValue=""
                  className="field-control appearance-none pr-11"
                  {...register("interest")}
                >
                  <option value="" disabled>
                    Select an area
                  </option>
                  {inquiryInterests.map((i) => (
                    <option key={i.value} value={i.value}>
                      {i.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={18}
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#667085]"
                  aria-hidden="true"
                />
              </div>
              <FieldError id="interest-error" message={errors.interest?.message} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className="field-label">
                Tell us about your project <span aria-hidden="true">*</span>
                <span className="sr-only"> (required)</span>
              </label>
              <textarea
                id="message"
                rows={5}
                maxLength={L.messageMax}
                aria-required="true"
                aria-invalid={errors.message ? "true" : undefined}
                aria-describedby={cn("message-hint", errors.message && "message-error")}
                className="field-control resize-y"
                {...register("message")}
              />
              <p id="message-hint" className="field-hint mt-2">
                What you are building, improving or imagining — and what a good outcome looks like.
              </p>
              <FieldError id="message-error" message={errors.message?.message} />
            </div>

            <div>
              <label htmlFor="company" className="field-label">
                Company or society <span className="field-hint font-normal">(optional)</span>
              </label>
              <input
                id="company"
                type="text"
                autoComplete="organization"
                maxLength={L.companyMax}
                aria-invalid={errors.company ? "true" : undefined}
                aria-describedby={describe("company")}
                className="field-control"
                {...register("company")}
              />
              <FieldError id="company-error" message={errors.company?.message} />
            </div>

            <div>
              <label htmlFor="phone" className="field-label">
                Phone <span className="field-hint font-normal">(optional)</span>
              </label>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={L.phoneMax}
                aria-invalid={errors.phone ? "true" : undefined}
                aria-describedby={describe("phone")}
                className="field-control"
                {...register("phone")}
              />
              <FieldError id="phone-error" message={errors.phone?.message} />
            </div>

            {/* Honeypot: invisible to people and assistive tech, attractive to bots */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="website">Leave this field empty</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            <div className="sm:col-span-2">
              {formError && (
                <div
                  id="form-error"
                  role="alert"
                  className="mb-5 flex gap-3 rounded-sm border border-error/40 bg-error-bg p-4 text-[0.9375rem] text-error"
                >
                  <AlertCircle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p>{formError}</p>
                </div>
              )}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" arrow loading={status === "submitting"} className="w-full sm:w-auto">
                  {status === "submitting" ? "Sending…" : "Send inquiry"}
                </Button>
                <p className="text-[0.875rem] text-muted sm:max-w-[34ch]">
                  We use your information to respond to your inquiry. Read our{" "}
                  <Link href="/privacy-policy" className="link-underline text-fg">
                    Privacy Policy
                  </Link>{" "}
                  to learn how we handle your personal data.
                </p>
              </div>
              <p className="sr-only" role="status" aria-live="polite">
                {status === "submitting" ? "Sending your message" : ""}
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
