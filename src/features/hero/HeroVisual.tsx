"use client";

import { useEffect, useRef } from "react";
import { mountLiquid } from "@/features/liquid-light/renderer";

export function HeroVisual() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (canvas.current) return mountLiquid(canvas.current);
  }, []);

  return (
    <div aria-hidden="true" className="liquid-field pointer-events-none absolute inset-0">
      <canvas ref={canvas} className="size-full opacity-0 transition-opacity duration-500 data-[ready]:opacity-100" />
    </div>
  );
}
