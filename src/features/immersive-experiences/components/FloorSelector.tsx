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
      className="rounded-md border border-line bg-bg/88 p-3 backdrop-blur-sm lg:w-56"
    >
      <p className="mono-label flex items-center gap-1.5 text-muted">
        <Layers size={13} aria-hidden="true" />
        Levels · concept
      </p>
      <ul className="mt-2.5 grid grid-cols-2 gap-1.5 lg:flex lg:flex-col lg:gap-1">
        {FLOOR_BANDS.map((band) => {
          const active = selectedFloor?.id === band.id;
          return (
            <li key={band.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onSelectFloor(active ? null : band)}
                className={cn(
                  "flex min-h-11 w-full flex-col items-start justify-center gap-0.5 rounded-xs px-2.5 py-1.5 text-left text-[0.8125rem] transition-colors lg:min-h-10 lg:flex-row lg:items-center lg:justify-between lg:gap-2",
                  active ? "bg-surface-2 font-medium text-fg ring-1 ring-copper-soft/60" : "text-muted hover:bg-surface/60 hover:text-fg",
                )}
              >
                <span className="leading-tight lg:truncate">{band.label}</span>
                <span className="mono-label shrink-0 text-[0.6875rem] opacity-75">{band.levelRange.replace("Levels ", "L")}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
