"use client";

import { Compass, Moon, Pause, Play, RotateCcw, Sun, Sunset } from "lucide-react";
import { cn } from "@/lib/cn";
import type { LightingMode } from "../config/lighting-presets";

type Props = {
  lightingMode: LightingMode;
  onLightingChange: (m: LightingMode) => void;
  exploreMode: boolean;
  onToggleExplore: () => void;
  hasFocus: boolean;
  onResetView: () => void;
  paused: boolean;
  onTogglePause: () => void;
  canWebgl: boolean;
};

const MODES: Array<{ id: LightingMode; label: string; icon: typeof Sun }> = [
  { id: "day", label: "Day", icon: Sun },
  { id: "golden", label: "Golden", icon: Sunset },
  { id: "night", label: "Night", icon: Moon },
];

export function ExperienceControls({
  lightingMode,
  onLightingChange,
  exploreMode,
  onToggleExplore,
  hasFocus,
  onResetView,
  paused,
  onTogglePause,
  canWebgl,
}: Props) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {canWebgl && !paused && (
        <div
          role="group"
          aria-label="Environmental lighting mode"
          className="inline-flex items-center rounded-sm border border-line bg-bg/90 p-0.5 backdrop-blur-sm"
        >
          {MODES.map(({ id, label, icon: Icon }) => {
            const active = lightingMode === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => onLightingChange(id)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-xs px-2.5 text-[0.8125rem] font-medium transition-colors",
                  active ? "bg-fg text-bg" : "text-muted hover:text-fg",
                )}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}

      {canWebgl && !paused && (
        <button
          type="button"
          aria-pressed={exploreMode}
          onClick={onToggleExplore}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-sm border px-3.5 text-[0.875rem] font-medium transition-colors",
            exploreMode
              ? "border-copper-soft bg-copper-soft text-ink"
              : "border-line bg-bg/90 text-fg hover:bg-surface-2",
          )}
        >
          <Compass size={16} aria-hidden="true" />
          {exploreMode ? "Exit exploration" : "Explore building"}
        </button>
      )}

      {canWebgl && !paused && (exploreMode || hasFocus) && (
        <button
          type="button"
          onClick={onResetView}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-sm border border-line bg-bg/90 px-3 text-[0.875rem] font-medium text-fg transition-colors hover:bg-surface-2"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset
        </button>
      )}

      {canWebgl && (
        <button
          type="button"
          onClick={onTogglePause}
          aria-pressed={paused}
          className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-line bg-bg/90 px-3.5 text-[0.875rem] font-medium text-fg transition-colors hover:bg-surface-2"
        >
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          {paused ? "Resume 3D" : "Pause 3D"}
        </button>
      )}

      <a
        href="#why"
        className="hidden min-h-11 items-center rounded-sm border border-line bg-bg/90 px-3.5 text-[0.875rem] font-medium text-fg transition-colors hover:bg-surface-2 lg:motion-safe:inline-flex"
      >
        Skip section
      </a>
    </div>
  );
}
