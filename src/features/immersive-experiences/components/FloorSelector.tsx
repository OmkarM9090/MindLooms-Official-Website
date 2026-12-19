"use client";

import { Layers } from "lucide-react";
import { cn } from "@/lib/cn";
import { FLOOR_BANDS, type FloorBand } from "../config/camera-presets";

type Props = {
  selectedFloor: FloorBand | null;
  onSelectFloor: (floor: FloorBand | null) => void;
};

export function FloorSelector({ selectedFloor, onSelectFloor }: Props) {
  return (
    <div
      role="region"
      aria-label="Architectural levels (concept)"
      className="hidden w-56 rounded-md border border-line bg-bg/88 p-3 backdrop-blur-sm lg:block"
    >
      <p className="mono-label flex items-center gap-1.5 text-muted">
        <Layers size={13} aria-hidden="true" />
        Levels · concept
      </p>
      <ul className="mt-2.5 flex flex-col gap-1">
        {FLOOR_BANDS.map((band) => {
          const active = selectedFloor?.id === band.id;
          return (
            <li key={band.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onSelectFloor(active ? null : band)}
                className={cn(
                  "flex min-h-10 w-full items-center justify-between gap-2 rounded-xs px-2.5 py-1.5 text-left text-[0.8125rem] transition-colors",
                  active ? "bg-surface-2 font-medium text-fg ring-1 ring-copper-soft/60" : "text-muted hover:bg-surface/60 hover:text-fg",
                )}
              >
                <span className="truncate">{band.label}</span>
                <span className="mono-label shrink-0 text-[0.6875rem] opacity-75">{band.levelRange.replace("Levels ", "L")}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
