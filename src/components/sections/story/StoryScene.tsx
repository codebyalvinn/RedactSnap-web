"use client";

import type { MotionValue } from "motion/react";
import { createContext, useContext, useEffect, useMemo, useRef } from "react";
import { useSceneProgress } from "@/lib/scroll/useSceneProgress";
import type { StoryMode } from "@/lib/scroll/useStoryMode";

const SceneContext = createContext<{ p: MotionValue<number>; mode: StoryMode | null } | null>(null);

function useSceneContext() {
  const scene = useContext(SceneContext);
  if (!scene) throw new Error("useScene needs a StoryScene above it");
  return scene;
}

/** Progress of the surrounding StoryScene. */
export const useScene = () => useSceneContext().p;
export const useSceneMode = () => useSceneContext().mode;

type StorySceneProps = {
  id: string;
  /** Scroll length in viewport heights on desktop. Tablets scroll half of the extra distance. */
  pin: number;
  className?: string;
  children: React.ReactNode;
};

/**
 * A pinned, scroll-scrubbed scene. CSS decides between pinned and stacked, so the layout is final
 * before JavaScript runs. Children can stay Server Components; moving parts read `useScene()`.
 */
export function StoryScene({ id, pin, className = "", children }: StorySceneProps) {
  const ref = useRef<HTMLElement>(null);
  const { p, live, mode } = useSceneProgress(ref);
  const scene = useMemo(() => ({ p, mode }), [p, mode]);

  // While a scene is on screen the ambient background holds still (globals.css), to spare the GPU.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const root = document.documentElement;
    const leave = () => {
      if (root.dataset.scene === id) delete root.dataset.scene;
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) root.dataset.scene = id;
      else leave();
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      leave();
    };
  }, [id]);

  return (
    <section
      ref={ref}
      id={id}
      data-live={live || undefined}
      style={{ "--pin": `${pin * 100}vh`, "--pin-short": `${(1 + (pin - 1) / 2) * 100}vh` } as React.CSSProperties}
      className="scene relative scroll-mt-8 story:scroll-mt-0 story:h-(--pin-short) story-full:h-(--pin)"
    >
      <div className={`story:sticky story:top-0 story:h-svh story:overflow-hidden ${className}`}>
        <SceneContext value={scene}>{children}</SceneContext>
      </div>
    </section>
  );
}
