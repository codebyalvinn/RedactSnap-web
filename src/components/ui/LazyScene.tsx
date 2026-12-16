"use client";

import { startTransition, useEffect, useRef, useState, type ComponentType } from "react";

type LazySceneProps<P extends object> = {
  /** Dynamic import of the scene. Keep it outside the component so it stays the same function. */
  load: () => Promise<ComponentType<P>>;
  sceneProps: P;
  /** Must reserve the scene’s exact size, so nothing shifts when it arrives. */
  className: string;
};

/**
 * Downloads and mounts a scene shortly before it scrolls into view, which keeps its code out of the
 * first load. Mounting is a transition, so React can pause it for a frame while the visitor scrolls.
 */
export function LazyScene<P extends object>({ load, sceneProps, className }: LazySceneProps<P>) {
  const ref = useRef<HTMLDivElement>(null);
  const [Scene, setScene] = useState<ComponentType<P> | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let cancelled = false;
    let started = false;
    const show = () => {
      if (started) return;
      started = true;
      load().then(
        (component) => {
          if (!cancelled) startTransition(() => setScene(() => component));
        },
        () => {
          started = false;
        },
      );
    };
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && show(), { rootMargin: "100% 0px" });
    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [load]);

  return (
    <div ref={ref} className={className}>
      {Scene && <Scene {...sceneProps} />}
    </div>
  );
}
