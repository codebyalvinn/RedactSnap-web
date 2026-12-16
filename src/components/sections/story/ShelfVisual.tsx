"use client";

import { m, useTransform, type MotionValue } from "motion/react";
import { Cursor } from "@/components/mockups/Cursor";
import { LogWindow } from "@/components/mockups/LogWindow";
import { SnapImage } from "@/components/mockups/SnapImage";
import { useScene } from "@/components/sections/story/StoryScene";
import { MenuBarIcon } from "@/components/ui/MenuBarIcon";
import { useSeg } from "@/lib/scroll/useSeg";

const cards = [
  { app: "Safari", age: "48 min ago" },
  { app: "Terminal", age: "41 min ago" },
  { app: "Notes", age: "30 min ago" },
  { app: "Mail", age: "22 min ago" },
  { app: "Safari", age: "12 min ago" },
  { app: "Xcode", age: "5 min ago" },
  { app: "Terminal", age: "Just now" },
];
const last = cards.length - 1;
const STRIPS = 10;
const CARD = { w: 10, h: 6.6 };
const END_SCALE = 0.72;

/**
 * One horizontal slice of the dragged card. The slice nearest the chat leaves first and all of them
 * squeeze through the middle of the trip, which reads as the Genie effect with transforms alone.
 * --dx and --dy hold the distance to the chat, since phones and desktops lay it out differently.
 */
function Strip({ index, p }: { index: number; p: MotionValue<number> }) {
  const start = 0.62 + (STRIPS - 1 - index) * 0.004;
  const k = useTransform(p, [start, start + 0.19], [0, 1]);
  const eased = useTransform(k, (v) => v * v * (3 - 2 * v));
  const x = useTransform(eased, (v) => `calc(var(--dx) * ${v})`);
  const top = (index * CARD.h) / STRIPS;
  const y = useTransform(eased, (v) => `calc(var(--dy) * ${v} - ${top * (1 - END_SCALE) * v}em)`);
  const scaleX = useTransform(eased, [0, 0.55, 1], [1, 0.3, END_SCALE]);
  const scaleY = useTransform(eased, [0, 0.5, 1], [1, 2.3, END_SCALE]);
  const skewX = useTransform(eased, [0, 0.5, 1], [0, -38, 0]);
  return (
    <m.span
      className="absolute inset-x-0 overflow-hidden"
      style={{ top: `${top}em`, height: `${CARD.h / STRIPS + 0.02}em`, originX: 0, originY: 0, x, y, scaleX, scaleY, skewX }}
    >
      <span className="absolute inset-x-0 block" style={{ top: `${-top}em`, height: `${CARD.h}em` }}>
        <SnapImage variant={last} />
      </span>
    </m.span>
  );
}

/** Menu bar icon → shelf → sideways scroll → drag into a chat. */
export function ShelfVisual() {
  const p = useScene();
  const open = useSeg(p, 0.08, 0.15);
  const openY = useTransform(open, [0, 1], ["-1em", "0em"]);
  const slide = useSeg(p, 0.2, 0.54);
  const track = useTransform(slide, (k) => `calc(var(--shift) * ${-k})`);
  const leftFade = useSeg(p, 0.2, 0.26);
  const picked = useTransform(p, [0.6, 0.61], [1, 0]);
  const flying = useTransform(p, [0.6, 0.61, 0.87, 0.89], [0, 1, 1, 0]);
  const attached = useSeg(p, 0.86, 0.89);
  const ready = useSeg(p, 0.91, 0.96);
  const iconScale = useTransform(p, [0.04, 0.07, 0.1], [1, 0.85, 1]);
  const cx = useTransform(p, [0, 0.05, 0.5, 0.58, 0.64, 0.86], ["60%", "var(--icon)", "var(--icon)", "var(--card)", "var(--card)", "var(--chat)"]);
  const cy = useTransform(p, [0, 0.05, 0.5, 0.58, 0.64, 0.86], ["40%", "4%", "4%", "28%", "28%", "84%"]);
  const cursor = useTransform(p, [0, 0.02, 0.13, 0.16, 0.5, 0.54, 0.9, 0.94], [0, 1, 1, 0, 0, 1, 1, 0]);
  return (
    <div aria-hidden className="wallpaper relative overflow-hidden rounded-[1.2em] shadow-window [--card:78%] [--chat:30%] [--dx:-15.4em] [--dy:17.85em] [--icon:76%] [--shift:47.4em] md:[--card:88%] md:[--chat:60%] md:[--icon:88%] md:[--shift:31.4em]">
      <div className="absolute inset-x-0 top-0 flex h-[2.3em] items-center justify-between bg-white/70 px-[1.2em]">
        <span className="font-semibold">Finder</span>
        <span className="flex items-center gap-[1.4em]">
          <m.span className="flex" style={{ scale: iconScale }}>
            <MenuBarIcon className="size-[1.5em]" />
          </m.span>
          <span>Tue 9:41</span>
        </span>
      </div>

      <div className="hidden opacity-40 md:block">
        <LogWindow className="bottom-[1.4em] left-[1.4em] w-[25em]" />
      </div>

      <m.div className="absolute top-[3em] right-[1.2em] h-[11.6em] w-[31em] md:w-[46em]" style={{ opacity: open, y: openY }}>
        <div className="glass absolute inset-0 rounded-[1.3em]" />
        <div className="absolute inset-x-[0.8em] inset-y-0 overflow-hidden rounded-[1em]">
          <m.ul className="flex w-max gap-[1em] pt-[1.1em]" style={{ x: track }}>
            {cards.map((card, i) => (
              <li key={i} className="w-[10em]">
                <m.span className="block h-[6.6em] overflow-hidden rounded-[0.6em] shadow-card" style={{ opacity: i === last ? picked : 1 }}>
                  <SnapImage variant={i} />
                </m.span>
                <span className="mt-[0.5em] block truncate text-[0.9em] font-semibold">{card.app}</span>
                <span className="block text-[0.8em] text-ink-2">{card.age}</span>
              </li>
            ))}
          </m.ul>
          <m.span className="absolute inset-y-0 left-0 w-[2.5em] bg-linear-to-r from-white/80 to-transparent" style={{ opacity: leftFade }} />
        </div>
      </m.div>

      <div className="absolute right-[1.4em] bottom-[1.4em] h-[13.2em] w-[27em] overflow-hidden rounded-[0.9em] bg-canvas shadow-window">
        <p className="flex h-[2.4em] items-center border-b border-hairline bg-surface-2 px-[1em] font-semibold"># engineering</p>
        <p className="px-[1em] pt-[0.7em] text-ink-2">Here’s the failing deploy</p>
        <m.div className="absolute bottom-[1.2em] left-[1em] h-[4.75em] w-[7.2em] overflow-hidden rounded-[0.5em] shadow-card" style={{ opacity: attached }}>
          <div className="h-[6.6em] w-[10em] origin-top-left scale-72">
            <SnapImage variant={last} />
          </div>
        </m.div>
        <m.p className="absolute bottom-[1.2em] left-[9.4em] flex items-center gap-[0.5em] font-semibold" style={{ opacity: ready }}>
          <span className="size-[0.6em] rounded-full bg-ok" />
          Ready to send
        </m.p>
      </div>

      <m.div className="absolute top-[4.1em] right-[2em] h-[6.6em] w-[10em]" style={{ opacity: flying }}>
        {Array.from({ length: STRIPS }, (_, i) => (
          <Strip key={i} index={i} p={p} />
        ))}
      </m.div>
      <Cursor x={cx} y={cy} opacity={cursor} />
    </div>
  );
}
