"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// zod + react-hook-form + the form UI (~100 KB gzip) are only fetched when the form is about to be needed.
const ContactForm = dynamic(() => import("@/components/forms/ContactForm").then((m) => m.ContactForm), {
  ssr: false,
});

/**
 * Mounts the real form when it nears the viewport (or immediately with `eager`, e.g. on /contact).
 * The placeholder reserves the same space to prevent layout shift. Focusing inside also mounts it.
 */
export function LazyContactForm({ source = "/", eager = false }: { source?: string; eager?: boolean }) {
  const [show, setShow] = useState(eager);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (show) return;
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      const id = setTimeout(() => setShow(true), 0);
      return () => clearTimeout(id);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShow(true);
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  return (
    <div ref={ref} className="min-h-[52rem] sm:min-h-[40rem]">
      {show ? (
        <ContactForm source={source} />
      ) : (
        <p className="text-muted" role="status">
          Loading the inquiry form…
        </p>
      )}
      <noscript>
        <p className="text-muted">The inquiry form needs JavaScript. Please enable it to send us a message.</p>
      </noscript>
    </div>
  );
}
