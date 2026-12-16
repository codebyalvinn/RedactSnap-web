"use client";

import { m, useTransform } from "motion/react";
import { LogWindow } from "@/components/mockups/LogWindow";
import { SelectionOverlay } from "@/components/mockups/SelectionOverlay";
import { useScene } from "@/components/sections/story/StoryScene";
import { Kbd } from "@/components/ui/Kbd";
import { useSeg } from "@/lib/scroll/useSeg";

/** Shortcut, dimmed screen, crosshair drag, and a soft flash when the mouse lets go. */
export function CaptureVisual() {
  const p = useScene();
  const lit = useSeg(p, 0.04, 0.12);
  const dim = useSeg(p, 0.15, 0.28);
  const drag = useSeg(p, 0.3, 0.75);
  const keys = useTransform(p, [0.2, 0.3], [1, 0]);
  const flash = useTransform(p, [0.78, 0.82, 0.9], [0, 0.5, 0]);
  return (
    <div aria-hidden className="wallpaper relative overflow-hidden rounded-[1.2em] shadow-window">
      <LogWindow className="top-[14%] left-[8%] w-[76%]" />
      <SelectionOverlay drag={drag} dim={dim} />
      <m.div className="absolute inset-0 bg-white" style={{ opacity: flash }} />
      <m.div className="absolute inset-x-0 bottom-[3%] flex justify-center" style={{ opacity: keys }}>
        <span className="glass relative rounded-hud px-3 py-2">
          <Kbd />
          <m.span className="absolute inset-0 flex items-center justify-center" style={{ opacity: lit }}>
            <Kbd active />
          </m.span>
        </span>
      </m.div>
    </div>
  );
}
