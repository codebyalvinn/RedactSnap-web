"use client";

import { useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * A looping 0 → 1 clock for time-based demos. It runs only while `ref` is on screen, holds at 1 for
 * `hold` seconds, then restarts. With reduced motion it stays at 1 (the finished state).
 */
export function useLoop<T extends Element>(seconds: number, hold = 2.5) {
  const ref = useRef<T>(null);
  const t = useMotionValue(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (reduce || !node) {
      t.set(1);
      return;
    }
    let frame = 0;
    let origin = performance.now();
    const cycle = (seconds + hold) * 1000;
    const tick = (now: number) => {
      t.set(Math.min(1, ((now - origin) % cycle) / (seconds * 1000)));
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        origin = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reduce, seconds, hold, t]);

  return { ref, t };
}
