"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LazyMotion, m } from "motion/react";
import { Menu, X } from "lucide-react";
import { BrandLink } from "@/components/brand/Logo";
import { primaryCta, primaryNav, site } from "@/config/site";
import { cn } from "@/lib/cn";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

/**
 * Mobile navigation built on the native <dialog>: focus trap, inert background,
 * Escape-to-close and focus return come from the platform. Motion handles the list entrance only.
 */
export function MobileNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastPath = useRef(pathname);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-fg transition-colors hover:bg-surface-2 lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Menu size={24} strokeWidth={1.5} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site navigation"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-fg open:flex open:flex-col backdrop:bg-obsidian/40"
      >
        <LazyMotion features={loadFeatures}>
          <div className="wrap flex h-16 shrink-0 items-center justify-between">
            <BrandLink />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm transition-colors hover:bg-surface-2"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X size={24} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-between pb-[max(2rem,env(safe-area-inset-bottom))] pt-8">
            <ul className="flex flex-col">
              {primaryNav.map((item, i) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <m.li
                    key={item.href}
                    initial={false}
                    animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.45, delay: open ? 0.06 + i * 0.05 : 0, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-line"
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-[64px] items-center justify-between font-display text-[2rem] font-semibold tracking-[-0.035em]",
                        active ? "text-accent" : "text-fg",
                      )}
                    >
                      {item.label}
                      <span className="mono-label text-muted">0{i + 1}</span>
                    </Link>
                  </m.li>
                );
              })}
            </ul>

            <div className="flex flex-col gap-4">
              <Link href={primaryCta.href} onClick={() => setOpen(false)} className="btn btn-primary w-full">
                {primaryCta.label}
              </Link>
              <p className="mono-label text-muted">{site.tagline}</p>
            </div>
          </nav>
        </LazyMotion>
      </dialog>
    </>
  );
}
