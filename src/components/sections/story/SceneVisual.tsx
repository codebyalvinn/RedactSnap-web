"use client";

import { useEffect, useRef, useState } from "react";
import { useScene, useSceneMode } from "@/components/sections/story/StoryScene";
import { visuals, type VisualName } from "@/components/sections/story/visuals";
import { LazyScene } from "@/components/ui/LazyScene";
import { usePlayback } from "@/lib/scroll/usePlayback";

const noProps = {};

/** The drawing of a scene: reserves its box, loads it on approach and, on phones, plays it once. */
export function SceneVisual({ name }: { name: VisualName }) {
  const { load, size, seconds } = visuals[name];
  const [w, h, wn, hn] = size;
  const ref = useRef<HTMLDivElement>(null);
  const p = useScene();
  const mode = useSceneMode();
  const { play, stop } = usePlayback(p);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (mode !== "play" || !node) return;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (started || !entry.isIntersecting) return;
        // First contact, still at the bottom edge: rewind. Half in view: run.
        if (entry.intersectionRatio < 0.5) p.set(0);
        else {
          started = true;
          observer.disconnect();
          play(seconds, () => setPlayed(true));
        }
      },
      { threshold: [0, 0.5] },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      stop();
      p.set(1);
    };
  }, [mode, p, play, stop, seconds]);

  return (
    <div>
      <div ref={ref} style={{ "--w": w, "--h": h, "--wn": wn, "--hn": hn } as React.CSSProperties}>
        <LazyScene load={load} sceneProps={noProps} className="stage" />
      </div>
      {mode === "play" && (
        // Absolutely placed, so showing it never moves the page.
        <div className="relative">
          <button
            type="button"
            onClick={() => play(seconds)}
            className={`absolute top-3 left-1/2 h-9 -translate-x-1/2 rounded-pill bg-canvas px-4 text-callout font-semibold shadow-hairline transition-opacity ${played ? "" : "invisible opacity-0"}`}
          >
            Replay
          </button>
        </div>
      )}
    </div>
  );
}
