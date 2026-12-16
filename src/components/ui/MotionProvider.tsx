"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import { loadFeatures } from "@/components/ui/loadFeatures";

/** Loads only the DOM animation features, after first paint. Use `m.*` (not `motion.*`) everywhere below. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
