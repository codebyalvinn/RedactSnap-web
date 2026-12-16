"use client";

import { m, useTransform, type MotionValue } from "motion/react";
import { Hand } from "@/components/mockups/Hand";
import { KeyOverlay } from "@/components/mockups/KeyOverlay";
import { MacKeyboard } from "@/components/mockups/MacKeyboard";
import { SnapImage } from "@/components/mockups/SnapImage";
import { Later } from "@/components/ui/Later";
import { useScene } from "@/components/sections/story/StoryScene";
import { useSeg } from "@/lib/scroll/useSeg";
import { useTouch } from "@/lib/scroll/useTouch";
import { useStep } from "@/lib/scroll/useStep";

const entries = [
  { count: 3, meta: "Terminal · Just now" },
  { count: 2, meta: "Xcode · 5 min ago" },
  { count: 4, meta: "Safari · 12 min ago" },
];
/** Scroll positions at which → is pressed. */
const turns = [0.62, 0.8];

function Arrow({ symbol, p, at }: { symbol: string; p: MotionValue<number>; at: readonly number[] }) {
  const lit = useTransform(p, (v) => Math.max(0, ...at.map((t) => 1 - Math.abs(v - t) / 0.05)));
  return (
    <span className="relative grid size-[2.2em] place-items-center rounded-[0.5em] bg-canvas shadow-hairline">
      {symbol}
      <m.span className="absolute inset-0 grid place-items-center rounded-[0.5em] bg-accent text-white" style={{ opacity: lit }}>
        {symbol}
      </m.span>
    </span>
  );
}

/** ⌥⌘X on a small keyboard, then the Recall HUD stepping through earlier snaps. */
export function RecallVisual() {
  const p = useScene();
  const option = useSeg(p, 0.06, 0.13);
  const command = useSeg(p, 0.1, 0.17);
  const x = useSeg(p, 0.14, 0.22);
  const move = useSeg(p, 0, 0.12);
  const pressed = { option: useTouch(option), command: useTouch(command), X: useTouch(x) };
  const hud = useSeg(p, 0.3, 0.38);
  const hudY = useTransform(hud, [0, 1], ["0.6em", "0em"]);
  const index = useStep(p, (v) => turns.filter((t) => v >= t).length);
  const track = useTransform(p, [turns[0] - 0.04, turns[0] + 0.04, turns[1] - 0.04, turns[1] + 0.04], ["0%", "-100%", "-100%", "-200%"]);
  return (
    <div aria-hidden className="wallpaper relative overflow-hidden rounded-[1.2em] shadow-window">
      <m.div className="glass absolute top-[1.1em] left-1/2 w-[25em] rounded-[1.2em] p-[0.9em]" style={{ opacity: hud, y: hudY, x: "-50%" }}>
        <div className="flex items-center justify-between px-[0.2em] pb-[0.7em]">
          <span className="flex items-center gap-[0.7em]">
            <span className="grid size-[1.6em] place-items-center rounded-full bg-ok/20 font-bold">✓</span>
            <span>
              <span className="block font-semibold">{entries[index].count} redacted</span>
              <span className="block text-[0.85em] text-ink-2">{entries[index].meta}</span>
            </span>
          </span>
          <span className="text-ink-2">{index + 1} / {entries.length}</span>
        </div>
        <div className="overflow-hidden rounded-[0.7em]">
          <m.div className="flex h-[8em]" style={{ x: track }}>
            {entries.map((entry, i) => (
              <span key={entry.meta} className="h-full w-full shrink-0 text-[1.25em]">
                <SnapImage variant={2 - i} />
              </span>
            ))}
          </m.div>
        </div>
        <div className="flex gap-[0.6em] pt-[0.8em] font-semibold">
          <span className="rounded-full bg-accent px-[1.4em] py-[0.45em] text-white">Copy</span>
          <span className="rounded-full px-[1.4em] py-[0.45em] text-accent shadow-hairline">Edit</span>
          <span className="rounded-full px-[1.4em] py-[0.45em] text-accent shadow-hairline">Delete</span>
        </div>
      </m.div>
      <div className="absolute bottom-[2.2em] left-[0.7em] h-[5.4em] w-[7.6em] text-[1.95em]">
        <Later>
          <MacKeyboard pressed={pressed} />
          <Hand pose="recall" move={move} press={{ ring: option, thumb: command, index: x }} />
          <KeyOverlay pressed={pressed} />
        </Later>
      </div>
      <m.div className="absolute right-[2em] bottom-[3.6em] flex gap-[0.5em] text-[1.2em]" style={{ opacity: hud }}>
        <Arrow symbol="←" p={p} at={[]} />
        <Arrow symbol="→" p={p} at={turns} />
      </m.div>
    </div>
  );
}
