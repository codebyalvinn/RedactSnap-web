"use client";

import { useMotionValueEvent, type MotionValue } from "motion/react";
import { useState } from "react";

/** Discrete state derived from a progress value. Renders only when the result changes. */
export function useStep<T extends string | number | boolean>(p: MotionValue<number>, pick: (value: number) => T): T {
  const [step, setStep] = useState(() => pick(p.get()));
  useMotionValueEvent(p, "change", (value) => setStep(pick(value)));
  return step;
}
