"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLink } from "@/components/brand/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { primaryCta, primaryNav } from "@/config/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-line bg-white/95 shadow-[0_1px_0_rgba(17,17,17,0.04)] backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <BrandLink />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative inline-flex min-h-11 items-center px-3.5 text-[0.9375rem] font-medium transition-colors",
                      active ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3.5 bottom-2 h-px origin-left bg-accent transition-transform duration-300 ease-[var(--ease-loom)]",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href={primaryCta.href} className="btn btn-primary hidden min-h-11 px-4 lg:inline-flex">
            {primaryCta.label}
          </Link>
          <MobileNav pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
