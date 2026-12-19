"use client";

import { useId, useState } from "react";
import { AnimatePresence, LazyMotion, m } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

type Item = { readonly q: string; readonly a: string };

/** Accessible accordion: real buttons, aria-expanded/controls, region panels. Motion animates height + opacity only here. */
export function FaqAccordion({ items }: { items: ReadonlyArray<Item> }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <LazyMotion features={loadFeatures}>
      <ul className="border-b border-line-strong">
        {items.map((item, i) => {
          const isOpen = open === i;
          const buttonId = `${base}-q-${i}`;
          const panelId = `${base}-a-${i}`;
          return (
            <li key={item.q} className="border-t border-line-strong">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex min-h-[72px] w-full items-center justify-between gap-6 py-4 text-left"
                >
                  <span className="font-display text-[1.1875rem] font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent md:text-[1.375rem]">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong transition-[transform,background-color,color] duration-300",
                      isOpen ? "rotate-45 border-transparent bg-fg text-bg" : "group-hover:border-fg",
                    )}
                  >
                    <Plus size={18} strokeWidth={1.75} />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    key="panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[62ch] pb-8 pr-14 text-[1.0625rem] text-muted">{item.a}</p>
                  </m.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </LazyMotion>
  );
}
