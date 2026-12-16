"use client";

import { useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * A looping 0 → 1 clock for time-based demos. It runs only while `ref` is on screen and not paused,
 * holds at 1 for `hold` seconds, then restarts. With reduced motion it stays at 1 (the finished
 * state). Hidden tabs stop it too, because requestAnimationFrame does.
 */
export function useLoop<T extends Element>(seconds: number, hold = 2.5) {
  const ref = useRef<T>(null);
  const elapsed = useRef(0);
  const t = useMotionValue(0);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (reduce || !node) {
      t.set(1);
      return;
    }
    if (paused) return;
    let frame = 0;
    let last = 0;
    const cycle = (seconds + hold) * 1000;
    const tick = (now: number) => {
      // A long gap means the tab was hidden: carry on from where it stopped.
      elapsed.current = (elapsed.current + Math.min(now - last, 100)) % cycle;
      last = now;
      t.set(Math.min(1, elapsed.current / (seconds * 1000)));
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reduce, paused, seconds, hold, t]);

  return { ref, t, paused, togglePaused: () => setPaused((value) => !value) };
}
