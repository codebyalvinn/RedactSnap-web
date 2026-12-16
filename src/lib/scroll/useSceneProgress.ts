"use client";

import { useMotionValue, useScroll, useSpring } from "motion/react";
import { useEffect, useLayoutEffect, useState, type RefObject } from "react";
import { loadFeatures } from "@/components/ui/loadFeatures";
import { scrollSpring } from "@/lib/motion";
import { useStoryMode } from "@/lib/scroll/useStoryMode";

/**
 * Smoothed 0 → 1 progress of a pinned scene. Outside pinned modes it rests at 1, so a scene’s last frame
 * is also its reduced-motion, mobile and server-rendered frame.
 * `live` turns true once Motion drives the styles; until then CSS holds the opening frame.
 */
export function useSceneProgress(target: RefObject<HTMLElement | null>) {
  const mode = useStoryMode();
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, scrollSpring);
  const p = useMotionValue(1);
  const [live, setLive] = useState(false);
  const pinned = mode === "full" || mode === "short";

  useLayoutEffect(() => {
    if (!pinned) {
      p.set(1);
      return;
    }
    p.set(smooth.get());
    return smooth.on("change", (value) => p.set(value));
  }, [pinned, p, smooth]);

  useEffect(() => {
    let frame = 0;
    let cancelled = false;
    // Motion’s renderer mounts with the markup’s values (p = 1) and writes only later changes, so a
    // value set before it existed never reaches the page. Replay 1 → current, a step per frame, and
    // hand over once the current frame is written. CSS covers the opening frame until then.
    const steps = pinned ? [() => p.set(1), () => p.set(smooth.get()), () => {}, () => setLive(true)] : [() => setLive(true)];
    const run = () => {
      steps.shift()?.();
      if (steps.length) frame = requestAnimationFrame(run);
    };
    loadFeatures().then(() => {
      if (!cancelled) frame = requestAnimationFrame(run);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [pinned, p, smooth]);

  return { p, live, mode };
}
