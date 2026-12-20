import {
  Activity,
  Bell,
  CheckCircle2,
  ClipboardCheck,
  DoorOpen,
  GitBranch,
  LayoutDashboard,
  Megaphone,
  ShieldCheck,
  Smartphone,
  Users,
  Wallet,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

export const WALKTHROUGH_STEPS = [
  {
    label: "Resident request",
    short: "Request",
    icon: Smartphone,
    summary: "A resident reports a problem in a few taps, with photos and location.",
    primary: "Requests",
    involved: ["Residents", "Requests"],
  },
  {
    label: "Intelligent routing",
    short: "Routing",
    icon: GitBranch,
    summary: "The request is categorised, prioritised and sent to the right desk automatically.",
    primary: "Automations",
    involved: ["Requests", "Automations"],
  },
  {
    label: "Management action",
    short: "Action",
    icon: ClipboardCheck,
    summary: "Managers assign a vendor, approve within set limits and keep the committee informed.",
    primary: "Requests",
    involved: ["Requests", "Accounts", "Security"],
  },
  {
    label: "Resolution",
    short: "Resolved",
    icon: CheckCircle2,
    summary: "The resident confirms, the ledger is updated and the record is closed with a full history.",
    primary: "Notices",
    involved: ["Notices", "Accounts", "Residents"],
  },
] as const;

const MODULES: Array<{ name: string; icon: LucideIcon }> = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Residents", icon: Users },
  { name: "Visitors", icon: DoorOpen },
  { name: "Requests", icon: Wrench },
  { name: "Accounts", icon: Wallet },
  { name: "Security", icon: ShieldCheck },
  { name: "Notices", icon: Megaphone },
  { name: "Automations", icon: Workflow },
];

const KPIS = [
  { label: "Open requests", value: "12" },
  { label: "Visitors today", value: "38" },
  { label: "Dues pending", value: "₹1.8L" },
  { label: "Gate alerts", value: "0" },
];

function Detail({ step }: { step: number }) {
  const rows: Record<number, React.ReactNode> = {
    0: (
      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <p className="mono-label text-muted">REQ-0412 · Submitted via resident app</p>
          <p className="mt-2 font-display text-[1.125rem] font-semibold leading-tight tracking-[-0.02em]">
            Water leaking from bathroom ceiling
          </p>
          <p className="mt-2 max-w-md rounded-sm bg-surface-2 px-3 py-2 text-[0.9375rem] text-fg/80">
            “Dripping since morning. Photo attached.”
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-[0.875rem] sm:grid-cols-1">
          <div><dt className="text-muted">Unit</dt><dd className="font-medium">B-402</dd></div>
          <div><dt className="text-muted">Status</dt><dd className="font-medium text-accent">Submitted</dd></div>
        </dl>
      </div>
    ),
    1: (
      <div>
        <p className="mono-label text-muted">Automation rule · Leakage → notify manager + vendor group</p>
        <dl className="mt-3 grid grid-cols-2 gap-3 text-[0.875rem] sm:grid-cols-4">
          {[
            ["Category", "Plumbing & water"],
            ["Priority", "High"],
            ["Route to", "Maintenance desk"],
            ["Also notified", "Facility manager"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-sm border border-line px-3 py-2.5">
              <dt className="text-muted">{k}</dt>
              <dd className="mt-0.5 font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    ),
    2: (
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mono-label text-muted">Manager queue</p>
          <ul className="mt-3 space-y-2 text-[0.9375rem]">
            <li className="flex items-center justify-between gap-3"><span>Vendor</span><span className="font-medium">Plumbing · sample</span></li>
            <li className="flex items-center justify-between gap-3"><span>Visit</span><span className="font-medium">Tomorrow, 10:00</span></li>
            <li className="flex items-center justify-between gap-3"><span>Estimate</span><span className="font-medium text-success">Within limit</span></li>
          </ul>
        </div>
        <div className="rounded-sm bg-surface-2 p-3 text-[0.875rem]">
          <p className="font-medium">Committee visibility</p>
          <p className="mt-1 text-muted">Visible to the committee. Security is told a vendor is expected at the gate.</p>
        </div>
      </div>
    ),
    3: (
      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <p className="mono-label text-muted">REQ-0412 · Resolved</p>
          <ul className="mt-3 space-y-2 text-[0.9375rem]">
            {["Resident confirmed the repair", "Expense posted to the maintenance ledger", "Request closed with full history"].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <CheckCircle2 size={18} strokeWidth={1.75} className="shrink-0 text-success" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="inline-flex items-center gap-2 rounded-sm bg-success-bg px-3 py-2 text-[0.875rem] font-medium text-success">
          <Bell size={16} aria-hidden="true" /> Resident notified
        </p>
      </div>
    ),
  };
  return <>{rows[step]}</>;
}

/** Product concept interface. Sample data only — clearly labelled; not live software. */
export function ProductDashboard({ step }: { step: number }) {
  const current = WALKTHROUGH_STEPS[step];
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-lg border border-line bg-white text-ink shadow-float" data-theme="white">
        {/* Top bar — wraps cleanly on mobile so title never truncates */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-line px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Activity size={16} className="shrink-0 text-mineral" aria-hidden="true" />
            <p className="font-display text-[0.9375rem] font-semibold tracking-[-0.015em] sm:truncate">
              Sample Society · Tower B
            </p>
          </div>
          <p className="mono-label shrink-0 rounded-xs bg-sage/60 px-2 py-1 text-mineral">Interactive preview · sample data</p>
        </div>

        <div className="grid md:grid-cols-[10.5rem_1fr]">
          {/* Module rail */}
          <ul className="hidden border-r border-line bg-porcelain p-2 md:block" aria-label="Platform modules (concept)">
            {MODULES.map(({ name, icon: Icon }) => {
              const primary = current.primary === name;
              const involved = (current.involved as readonly string[]).includes(name);
              return (
                <li
                  key={name}
                  className={cn(
                    "flex min-h-9 items-center gap-2.5 rounded-xs px-2.5 text-[0.875rem] transition-colors duration-500",
                    primary ? "bg-white font-medium text-ink shadow-raise" : involved ? "text-ink" : "text-muted",
                  )}
                >
                  <Icon size={16} strokeWidth={1.75} className={primary ? "text-copper-dark" : undefined} aria-hidden="true" />
                  {name}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "ml-auto h-1.5 w-1.5 rounded-full bg-mineral transition-opacity duration-500",
                      involved ? "opacity-100" : "opacity-0",
                    )}
                  />
                </li>
              );
            })}
          </ul>

          <div className="min-w-0 p-3 sm:p-4">
            {/* KPI strip */}
            <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {KPIS.map((k) => (
                <div key={k.label} className="rounded-sm border border-line px-3 py-2">
                  <dt className="text-[0.8125rem] text-muted">{k.label}</dt>
                  <dd className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.03em]">{k.value}</dd>
                </div>
              ))}
            </dl>

            {/* Flow strip */}
            <ol className="mt-3 grid grid-cols-4 items-start" aria-label="Request lifecycle">
              {WALKTHROUGH_STEPS.map((s, i) => {
                const Icon = s.icon;
                const reached = step >= i;
                return (
                  <li key={s.label} className="relative flex flex-col items-center text-center">
                    {i > 0 && (
                      <span aria-hidden="true" className="absolute right-1/2 top-[19px] h-px w-full bg-line">
                        <span
                          className={cn(
                            "block h-full origin-left bg-mineral transition-transform duration-700 ease-[var(--ease-loom)]",
                            step >= i ? "scale-x-100" : "scale-x-0",
                          )}
                        />
                      </span>
                    )}
                    <span
                      className={cn(
                        "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-500",
                        step === i
                          ? "border-ink bg-ink text-white"
                          : reached
                            ? "border-mineral bg-sage/50 text-mineral"
                            : "border-line bg-white text-muted",
                      )}
                    >
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        "mt-2 text-[0.8125rem] leading-tight transition-colors duration-500",
                        step === i ? "font-medium text-ink" : "text-muted",
                      )}
                    >
                      {s.short}
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* Step detail — grid-stacked so all four stay in the DOM without clipping on narrow viewports */}
            <div className="mt-3 grid rounded-md border border-line bg-white p-4 sm:min-h-[11rem]">
              {WALKTHROUGH_STEPS.map((s, i) => (
                <div
                  key={s.label}
                  aria-hidden={step !== i}
                  className={cn(
                    "col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-[var(--ease-loom)]",
                    step === i ? "relative z-10 translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
                  )}
                >
                  <p className="mb-2 flex items-center gap-2 text-[0.8125rem] font-medium text-copper-dark">
                    <span className="inline-block h-px w-5 bg-copper" aria-hidden="true" />
                    {i + 1}. {s.label}
                  </p>
                  <Detail step={i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mono-label mt-3 text-muted">
        Interactive product preview using sample data.
      </figcaption>
    </figure>
  );
}
