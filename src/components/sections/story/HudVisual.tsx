"use client";

import { m, useTransform } from "motion/react";
import { useState } from "react";
import { Cursor } from "@/components/mockups/Cursor";
import { LogWindow } from "@/components/mockups/LogWindow";
import { QuickHUD } from "@/components/mockups/QuickHUD";
import { useScene } from "@/components/sections/story/StoryScene";
import { initialRedactions } from "@/lib/demo-data";
import { duration } from "@/lib/motion";
import { useStep } from "@/lib/scroll/useStep";

/** The HUD appears, a demo cursor un-blurs and re-blurs one box, then the visitor takes over. */
export function HudVisual() {
  const p = useScene();
  const shown = useStep(p, (value) => value > 0.15);
  const opened = useStep(p, (value) => value > 0.46 && value < 0.6);
  const [chosen, setChosen] = useState<Record<string, boolean> | null>(null);
  const redacted = chosen ?? { ...initialRedactions, phone: !opened };
  const x = useTransform(p, [0.22, 0.42, 0.66, 0.78], ["25%", "72%", "72%", "90%"]);
  const y = useTransform(p, [0.22, 0.42, 0.66, 0.78], ["20%", "60%", "60%", "95%"]);
  const cursor = useTransform(p, [0.2, 0.26, 0.7, 0.78], [0, 1, 1, 0]);
  const press = useTransform(p, [0.44, 0.46, 0.48, 0.58, 0.6, 0.62], [1, 0.8, 1, 1, 0.8, 1]);
  return (
    <div className="wallpaper relative overflow-hidden rounded-[1.2em] shadow-window">
      <div aria-hidden className="opacity-40">
        <LogWindow className="top-[1.6em] left-[1.6em] w-[26em]" />
      </div>
      <m.div
        className="absolute right-[1.4em] bottom-[1.4em] w-[27em]"
        initial={false}
        animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 8 }}
        transition={{ duration: duration.hud }}
        inert={!shown}
      >
        <QuickHUD redacted={redacted} onToggle={(id) => setChosen({ ...redacted, [id]: !redacted[id] })} />
      </m.div>
      {!chosen && <Cursor x={x} y={y} opacity={cursor} scale={press} />}
    </div>
  );
}
