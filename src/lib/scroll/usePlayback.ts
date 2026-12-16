"use client";

import type { MotionValue } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

/** Runs a MotionValue from 0 to 1 once, at a steady pace. */
export function usePlayback(value: MotionValue<number>) {
  const frame = useRef(0);

  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);
  const play = useCallback(
    (seconds: number, onDone?: () => void) => {
      stop();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / (seconds * 1000)));
        value.set(t);
        if (t < 1) frame.current = requestAnimationFrame(tick);
        else onDone?.();
      };
      frame.current = requestAnimationFrame(tick);
    },
    [value, stop],
  );

  useEffect(() => stop, [stop]);
  return { play, stop };
}
