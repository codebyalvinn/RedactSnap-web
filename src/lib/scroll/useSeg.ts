"use client";

import { useTransform, type MotionValue } from "motion/react";

/** Local 0 → 1 progress inside [from, to] of a scene, clamped at both ends. */
export function useSeg(p: MotionValue<number>, from: number, to: number) {
  return useTransform(p, [from, to], [0, 1]);
}
