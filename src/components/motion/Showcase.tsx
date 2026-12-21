"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { mq } from "@/config/tokens";
import styles from "./showcase.module.css";

type Props = {
  label: string;
  labels: string[];
  interval?: number;
  children: ReactNode;
};

/** Static list first. Only enhance when motion is allowed and the page is hydrated. */
export function Showcase({ label, labels, interval = 4.2, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [manual, setManual] = useState(false);
  const [stage, setStage] = useState(0);
  const playing = enabled && visible && !manual;
  const count = labels.length;

  useEffect(() => {
    const motion = matchMedia(mq.reduce);
    let inView = false;
    function sync() {
      setEnabled(!motion.matches);
      setVisible(inView && !document.hidden);
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .3;
      sync();
    }, { threshold: [0, .3] });
    observer.observe(root.current!);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    // Collapsing the server-rendered list changes all downstream trigger positions.
    if (!enabled) return;
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh(true));
    return () => cancelAnimationFrame(refresh);
  }, [enabled]);

  useGSAP(() => {
    const items = Array.from(list.current!.children) as HTMLElement[];
    items.forEach((item, i) => {
      item.inert = enabled && i !== stage;
      item.toggleAttribute("data-current", i === stage);
    });
    if (!enabled || !visible) return;
    const panel = items[stage];
    const timeline = gsap.timeline();
    timeline.fromTo(panel.children, { x: 18, opacity: 0 }, {
      x: 0, opacity: 1, duration: .52, stagger: .07, ease: "power3.out", clearProps: "transform,opacity",
    }).fromTo(panel.querySelectorAll("[data-part]"), { y: 14, scale: .97, opacity: 0 }, {
      y: 0, scale: 1, opacity: 1, duration: .58, stagger: .12, ease: "expo.out", clearProps: "transform,opacity",
    }, .08);
    const traces = panel.querySelectorAll("[data-trace]");
    if (traces.length) timeline.fromTo(traces, { strokeDasharray: 1, strokeDashoffset: 1 }, {
      strokeDashoffset: 0, stagger: .24, duration: .72, ease: "power2.inOut",
    }, .24);
    const pulses = panel.querySelectorAll("[data-pulse]");
    if (pulses.length) {
      gsap.fromTo(pulses, { scale: .85, opacity: .85, transformOrigin: "50% 50%" }, {
        scale: 1.55, opacity: 0, duration: 1.6, stagger: .3, repeat: -1, ease: "power2.out",
      });
    }
    const packets = panel.querySelectorAll("[data-packet]");
    if (packets.length) {
      gsap.fromTo(packets, { strokeDashoffset: 1 }, {
        strokeDashoffset: -1, duration: 1.8, stagger: .35, repeat: -1, ease: "none",
      });
    }
  }, { scope: root, dependencies: [stage, enabled, visible], revertOnUpdate: true });

  useGSAP(() => {
    if (!playing) return;
    gsap.fromTo("[aria-pressed=true] [data-timer]", { scaleX: 0 }, {
      scaleX: 1, duration: interval, ease: "none",
      onComplete: () => setStage(i => (i + 1) % count),
    });
  }, { scope: root, dependencies: [stage, playing, count, interval], revertOnUpdate: true });

  function select(i: number) {
    setManual(true);
    setStage((i + count) % count);
  }

  return (
    <div ref={root} className={styles.showcase} data-enhanced={enabled} data-active={visible} data-playing={playing}
      role="group" aria-label={label}>
      {enabled && (
        <div className={styles.controls}>
          {labels.map((name, i) => (
            <button key={name} type="button" aria-pressed={stage === i}
              onClick={() => select(i)} onFocus={e => { if (e.target.matches(":focus-visible")) setManual(true); }}>
              <span className="mono-label hidden sm:inline">0{i + 1}</span>
              {name}
              <span data-timer="" aria-hidden="true" />
            </button>
          ))}
          <button type="button" className={styles.auto} aria-label={"Automatic playback for " + label}
            aria-pressed={!manual} onClick={() => setManual(m => !m)}>Auto</button>
        </div>
      )}
      <ol className={styles.panels} ref={list} aria-live={manual ? "polite" : "off"}
        onFocusCapture={() => setManual(true)}
        onMouseOver={e => { if ((e.target as Element).closest("a")) setManual(true); }}
        onTouchStart={e => {
          const point = e.touches[0];
          touch.current = e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={e => {
          if (!touch.current || !enabled) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) select(stage + (dx < 0 ? 1 : -1));
        }}>
        {children}
      </ol>
    </div>
  );
}
