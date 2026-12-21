"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LazyMotion, m, AnimatePresence, MotionConfig } from "motion/react";
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, ExternalLink, Globe, Video, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

type LiveSlot = {
  start: string;
  labelDate: string;
  labelTime: string;
};

type AvailabilityState = {
  loaded: boolean;
  mode: "cal_api" | "external_url" | "unavailable" | "inquiry_request";
  bookingUrl: string | null;
  slots: LiveSlot[];
};

const TIMEZONE_OPTIONS = [
  "Asia/Kolkata",
  "America/New_York",
  "Europe/London",
  "Asia/Dubai",
  "Asia/Singapore",
] as const;

const DAY_WINDOWS = ["Tomorrow", "In 2–3 days", "Next week"] as const;
const TIME_WINDOWS = ["Morning (10:00–12:30)", "Afternoon (14:00–17:00)", "Evening (17:30–19:30)"] as const;

type ConfirmationState = {
  mode: "cal_confirmed" | "request_received";
  name: string;
  email: string;
  timezone: string;
  whenLabel: string;
  meetingUrl?: string | null;
  cancelUrl?: string | null;
  rescheduleUrl?: string | null;
};

/**
 * The Meeting Portal — compact discovery-call entry card inside ContactSection.
 * Opens as a centered spatial dialog on desktop and a native-feeling bottom sheet on mobile.
 * Uses genuine Cal.com slots when configured, NEXT_PUBLIC_BOOKING_URL when provided,
 * or honest inquiry-backed scheduling without ever fabricating fake calendar availability.
 */
export function MeetingPortal({ calendar }: { calendar: boolean }) {
  const title = calendar ? "Book a discovery call" : "Request a discovery call";
  const card = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [reload, setReload] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const startedAt = useRef<number>(0);
  const submissionId = useRef<string>("");

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [avail, setAvail] = useState<AvailabilityState>({
    loaded: false,
    mode: "inquiry_request",
    bookingUrl: null,
    slots: [],
  });

  // Step 1 selection
  const [selectedSlot, setSelectedSlot] = useState<LiveSlot | null>(null);
  const [dayWindow, setDayWindow] = useState<string>(DAY_WINDOWS[0]);
  const [timeWindow, setTimeWindow] = useState<string>(TIME_WINDOWS[0]);

  // Step 2 details
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmationState | null>(null);

  const [local, setLocal] = useState("");
  const timezones = Array.from(new Set([...TIMEZONE_OPTIONS, local].filter(Boolean)));

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      const sheet = panel.current;
      if (sheet && card.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const from = card.current.getBoundingClientRect();
        const to = sheet.getBoundingClientRect();
        const start = matchMedia("(max-width: 639px)").matches
          ? "translateY(100%)"
          : `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.width / to.width}, ${from.height / to.height})`;
        sheet.animate([{ transform: start, opacity: .65 }, { transform: "none", opacity: 1 }],
          { duration: 360, easing: "cubic-bezier(.22,1,.36,1)" });
      }
      startedAt.current = Date.now();
      submissionId.current = crypto.randomUUID();
    } else if (!open && dialog.open) {
      dialog.close();
    }
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    fetch(`/api/booking/availability?tz=${encodeURIComponent(timezone)}`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((d: { mode: AvailabilityState["mode"]; bookingUrl: string | null; slots: LiveSlot[] }) => {
        if (controller.signal.aborted) return;
        setAvail({ loaded: true, mode: d.mode, bookingUrl: d.bookingUrl, slots: d.slots || [] });
        setSelectedSlot(d.slots?.[0] ?? null);
      })
      .catch(() => {
        if (!controller.signal.aborted) setAvail({ loaded: true, mode: "unavailable", slots: [], bookingUrl: null });
      });
    return () => controller.abort();
  }, [open, timezone, reload]);

  const refresh = () => {
    setSelectedSlot(null);
    setAvail({ loaded: false, mode: "inquiry_request", slots: [], bookingUrl: null });
    setReload(n => n + 1);
  };

  const requestOnly = avail.mode === "inquiry_request";

  const whenLabel =
    avail.mode === "cal_api" && selectedSlot
      ? `${selectedSlot.labelDate} at ${selectedSlot.labelTime}`
      : `${dayWindow} · ${timeWindow}`;

  const resetPortal = () => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
    setLocal(zone);
    setTimezone(zone);
    refresh();
    setStep(1);
    setError(null);
    setConfirmed(null);
    submissionId.current = crypto.randomUUID();
    startedAt.current = Date.now();
  };

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!requestOnly && !selectedSlot) return;
    const id = submissionId.current;
    setSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          timezone,
          slotStart: selectedSlot?.start,
          preferredWindow: whenLabel,
          note: note.trim() || undefined,
          website: "",
          elapsed: Date.now() - startedAt.current,
          submissionId: submissionId.current,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        mode?: "cal_confirmed" | "request_received";
        meetingUrl?: string | null;
        cancelUrl?: string | null;
        rescheduleUrl?: string | null;
      };
      if (id !== submissionId.current) return;
      if (!res.ok || !json.ok) {
        if (res.status === 409 && selectedSlot) {
          setStep(1);
          refresh();
        }
        setError(json.error || "Could not complete your request. Please try again.");
        return;
      }
      setConfirmed({
        mode: json.mode ?? "request_received",
        name: name.trim(),
        email: email.trim(),
        timezone,
        whenLabel,
        meetingUrl: json.meetingUrl,
        rescheduleUrl: json.rescheduleUrl,
        cancelUrl: json.cancelUrl,
      });
      setStep(3);
    } catch {
      if (id === submissionId.current) setError("Network issue while connecting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Entry card integrated cleanly inside ContactSection */}
      <div ref={card} className="mb-6 border-y border-line-strong py-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="mono-label flex items-center gap-2 text-copper-dark">
              <Calendar size={14} aria-hidden="true" />
              Discovery call
            </p>
            <p className="mt-2 max-w-[32ch] text-fg-secondary">
              {calendar ? "Choose a time to talk through your project." : "Send a time preference. We’ll arrange the call by email."}
            </p>
            <p className="mono-label mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] text-muted">
              <span className="inline-flex items-center gap-1">
                <Clock size={12} aria-hidden="true" /> 30 minutes
              </span>
              <span className="inline-flex items-center gap-1">
                <Video size={12} aria-hidden="true" /> Google Meet
              </span>

            </p>
          </div>

          <Button
            type="button"
            variant="primary"
            arrow
            onClick={() => {
              resetPortal();
              setOpen(true);
            }}
            className="w-full shrink-0 sm:w-auto"
          >
            {title}
          </Button>
        </div>
      </div>

      {/* Portal Dialog (Desktop centered modal / Mobile bottom sheet) */}
      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 open:flex open:items-end open:justify-center sm:open:items-center sm:open:p-6 backdrop:bg-ink/45 backdrop:backdrop-blur-[2px]"
      >
        <MotionConfig reducedMotion="user">
        <LazyMotion features={loadFeatures}>
          <div ref={panel} data-theme="white"
            className="relative origin-top-left w-full max-w-lg max-h-[88dvh] overscroll-contain overflow-y-auto rounded-t-2xl border border-line bg-white p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-ink shadow-float sm:rounded-lg sm:p-7"
          >
            {/* Mobile bottom-sheet handle */}
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line-strong sm:hidden" aria-hidden="true" />

            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="mono-label text-copper-dark">30 min · Google Meet · Introductory call</p>
                <h3 className="mt-1 font-display text-h3 font-semibold">{title}</h3>
              </div>
              <button
                type="button"
                aria-label="Close booking portal"
                onClick={() => setOpen(false)}
                className="-mr-2 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm text-fg transition-colors hover:bg-surface-2"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <m.div
                  key="step1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="pt-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="mono-label text-muted">{requestOnly ? "Your preference" : "Availability"}</span>
                    <label className="inline-flex items-center gap-1.5 text-[0.8125rem] text-muted">
                      <Globe size={13} aria-hidden="true" />
                      <span className="sr-only">Timezone</span>
                      <select
                        value={timezone}
                        onChange={(e) => {
                          setTimezone(e.target.value);
                          setError(null);
                          refresh();
                        }}
                        className="min-h-11 max-w-[13rem] rounded-xs border border-line bg-surface px-2 py-1 text-[0.8125rem] text-fg focus-visible:outline-2 focus-visible:outline-fg"
                      >
                        {timezones.map((tz) => (
                          <option key={tz} value={tz}>
                            {tz}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {error && <p role="alert" className="mt-3 text-sm text-error">{error}</p>}
                  {!avail.loaded ? (
                    <p className="mt-6 text-[0.9375rem] text-muted">Checking calendar availability…</p>
                  ) : avail.mode === "unavailable" || (avail.mode === "cal_api" && !avail.slots.length) ? (
                    <div className="mt-5 space-y-4">
                      <p role="status">{avail.mode === "cal_api" ? "No openings in the next seven days." : "Calendar unavailable."} You can also use the inquiry form.</p>
                      <Button type="button" onClick={() => { setError(null); refresh(); }}>Check again</Button>
                    </div>
                  ) : avail.mode === "cal_api" ? (
                    <div className="mt-5 space-y-4">
                      <div className="rounded-md border border-copper-soft/50 bg-surface p-4">
                        <p className="mono-label text-copper-dark">Next available</p>
                        <p className="mt-1 font-display text-h4 font-semibold">
                          {avail.slots[0].labelDate} at {avail.slots[0].labelTime}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSlot(avail.slots[0]);
                            setStep(2);
                          }}
                          className="btn btn-primary mt-3 min-h-11 w-full sm:w-auto"
                        >
                          Choose this time <ArrowRight size={16} aria-hidden="true" />
                        </button>
                      </div>

                      {avail.slots.length > 1 && <div>
                        <p className="mono-label text-muted">Or pick another time</p>
                        <div className="mt-2.5 grid max-h-52 grid-cols-2 gap-2 overflow-auto p-1">
                          {avail.slots.slice(1).map((slot) => {
                            const active = selectedSlot?.start === slot.start;
                            return (
                              <button
                                key={slot.start}
                                type="button"
                                aria-pressed={active}
                                onClick={() => { setSelectedSlot(slot); setStep(2); }}
                                className={cn(
                                  "min-h-11 rounded-sm border px-3 py-2 text-left text-[0.8125rem] transition-colors",
                                  active ? "border-ink bg-ink text-white" : "border-line bg-surface hover:border-line-strong",
                                )}
                              >
                                <span className="block font-medium">{slot.labelDate}</span>
                                <span className="opacity-80">{slot.labelTime}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>}
                    </div>
                  ) : avail.mode === "external_url" && avail.bookingUrl ? (
                    <div className="mt-5 rounded-md border border-line bg-surface p-4">
                      <p className="text-[0.9375rem] text-fg">
                        View live open slots on our scheduling calendar and pick a time that suits you.
                      </p>
                      <a
                        href={avail.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 sm:w-auto"
                      >
                        Find a time <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-4">
                      <p className="rounded-sm bg-surface-2 px-3 py-2 text-[0.8125rem] text-muted">
                        This is a request. We’ll agree on the exact time by email.
                      </p>

                      <div>
                        <p className="mono-label text-muted">Preferred day</p>
                        <div className="mt-2 grid grid-cols-3 gap-2">
                          {DAY_WINDOWS.map((d) => (
                            <button
                              key={d}
                              type="button"
                              aria-pressed={dayWindow === d}
                              onClick={() => setDayWindow(d)}
                              className={cn(
                                "min-h-11 rounded-sm border px-2 py-2 text-center text-[0.8125rem] font-medium transition-colors",
                                dayWindow === d
                                  ? "border-ink bg-ink text-white"
                                  : "border-line bg-surface text-fg hover:border-line-strong",
                              )}
                            >
                              {d}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="mono-label text-muted">Preferred time ({timezone})</p>
                        <div className="mt-2 grid gap-2">
                          {TIME_WINDOWS.map((t) => (
                            <button
                              key={t}
                              type="button"
                              aria-pressed={timeWindow === t}
                              onClick={() => setTimeWindow(t)}
                              className={cn(
                                "min-h-11 rounded-sm border px-3 py-2 text-left text-[0.875rem] font-medium transition-colors",
                                timeWindow === t
                                  ? "border-ink bg-ink text-white"
                                  : "border-line bg-surface text-fg hover:border-line-strong",
                              )}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {avail.loaded && requestOnly && (
                    <div className="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
                      <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="button" variant="primary" arrow onClick={() => setStep(2)}>
                        Continue
                      </Button>
                    </div>
                  )}
                </m.div>
              )}

              {step === 2 && (
                <m.form
                  key="step2"
                  onSubmit={(e) => void handleConfirm(e)}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="pt-5"
                >
                  <div className="rounded-sm border border-line bg-surface px-3.5 py-2.5 text-[0.8125rem]">
                    <span className="mono-label text-copper-dark">Selected · </span>
                    <span className="font-medium text-fg">{whenLabel}</span>{" "}
                    <span className="text-muted">({timezone})</span>
                  </div>

                  <div className="mt-4 space-y-4">
                    <div>
                      <label htmlFor="portal-name" className="field-label">
                        Full name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="portal-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="field-control"
                      />
                    </div>
                    <div>
                      <label htmlFor="portal-email" className="field-label">
                        Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="portal-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="field-control"
                      />
                    </div>
                    <div>
                      <label htmlFor="portal-note" className="field-label">
                        Short project note <span className="field-hint font-normal">(optional)</span>
                      </label>
                      <input
                        id="portal-note"
                        type="text"
                        maxLength={500}
                        placeholder="e.g. Society management demo or 3D property website"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="field-control"
                      />
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="mt-3 rounded-sm bg-error-bg px-3 py-2 text-[0.875rem] text-error">
                      {error}
                    </p>
                  )}

                  <p className="mt-4 text-[0.8125rem] text-muted">
                    We use your details only to schedule and respond to your call. See our{" "}
                    <Link href="/privacy-policy" onClick={() => setOpen(false)} className="link-underline text-fg">
                      Privacy Policy
                    </Link>
                    .
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 max-sm:[&>button]:px-3 border-t border-line pt-4">
                    <Button type="button" variant="secondary" disabled={submitting} arrow={false} onClick={() => { setError(null); setStep(1); }}>
                      <ArrowLeft size={16} aria-hidden="true" /> Back
                    </Button>
                    <Button type="submit" variant="primary" loading={submitting}>
                      {submitting ? "Sending…" : requestOnly ? "Send request" : "Confirm call"}
                    </Button>
                  </div>
                </m.form>
              )}

              {step === 3 && confirmed && (
                <m.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="pt-5"
                >
                  <div className="relative overflow-hidden rounded-md border border-copper-soft/70 bg-surface p-5">
                    {/* Copper reflection sweep on confirmed state */}
                    <m.span
                      aria-hidden="true"
                      initial={{ x: "-120%", opacity: 0.7 }}
                      animate={{ x: "140%", opacity: 0 }}
                      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-copper-soft/25 to-transparent"
                    />
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-success-bg text-success">
                      <Check size={20} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <h4 className="mt-3 font-display text-h4 font-semibold">
                      {confirmed.mode === "cal_confirmed"
                        ? "Your discovery call is booked."
                        : "Discovery call request received."}
                    </h4>
                    <dl className="mt-4 space-y-2 text-[0.875rem]">
                      <div className="flex justify-between gap-4 border-t border-line pt-2">
                        <dt className="text-muted">Window</dt>
                        <dd className="font-medium text-fg">{confirmed.whenLabel}</dd>
                      </div>
                      <div className="flex justify-between gap-4 border-t border-line pt-2">
                        <dt className="text-muted">Timezone</dt>
                        <dd className="font-medium text-fg">{confirmed.timezone}</dd>
                      </div>
                      <div className="flex justify-between gap-4 border-t border-line pt-2">
                        <dt className="text-muted">Duration</dt>
                        <dd className="font-medium text-fg">30 minutes · Google Meet</dd>
                      </div>
                    </dl>
                    {confirmed.meetingUrl && (
                      <a
                        href={confirmed.meetingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary mt-4 inline-flex min-h-11 w-full justify-center"
                      >
                        Open meeting link <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    )}
                    {[["Reschedule", confirmed.rescheduleUrl], ["Cancel booking", confirmed.cancelUrl]].map(([label, href]) =>
                      href && <a key={label} href={href} className="mr-4 inline-flex min-h-11 items-center underline" target="_blank" rel="noopener noreferrer">{label}</a>
                    )}
                    <p className="mt-4 break-words text-[0.8125rem] text-muted">
                      {confirmed.mode === "cal_confirmed"
                        ? `Check for your calendar invite at ${confirmed.email}.`
                        : `We’ll contact you at ${confirmed.email} to agree on a time.`}
                    </p>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <Button type="button" variant="primary" onClick={() => setOpen(false)}>
                      Done
                    </Button>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </LazyMotion>
        </MotionConfig>
      </dialog>
    </>
  );
}
