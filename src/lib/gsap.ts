"use client";

/**
 * Single registration point for GSAP + plugins. Import from here (never from "gsap" directly)
 * in client components so plugins are registered exactly once.
 * GSAP owns transforms/opacity on scroll-driven elements; Motion for React is limited to
 * component-level UI (menu, accordion, form status) — never the same element/property.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "power3.out", duration: 0.7 });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
