import type { ReactNode } from "react";
import { PageMotion } from "@/components/motion/PageMotion";

/** Templates remount on navigation, so scroll choreography is rebuilt (and cleaned up) per page. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <PageMotion />
    </>
  );
}
