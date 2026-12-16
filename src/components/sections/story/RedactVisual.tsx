"use client";

import { m, useTransform, type MotionValue } from "motion/react";
import { LogWindow } from "@/components/mockups/LogWindow";
import { useScene } from "@/components/sections/story/StoryScene";
import { demoLines, type DemoLine } from "@/lib/demo-data";
import { useSeg } from "@/lib/scroll/useSeg";
import { useStep } from "@/lib/scroll/useStep";

const found = demoLines.filter((line) => line.detected).length;
const startOf = (index: number) => 0.26 + index * 0.1;
const corners = ["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "right-0 bottom-0 border-r border-b"];

function FoundToken({ line, index, p }: { line: DemoLine; index: number; p: MotionValue<number> }) {
  const start = startOf(index);
  const bracket = useTransform(p, [start, start + 0.025, start + 0.06, start + 0.08], [0, 1, 1, 0]);
  const bracketScale = useTransform(p, [start, start + 0.03], [1.12, 1]);
  const blurred = useSeg(p, start + 0.02, start + 0.06);
  const sharp = useTransform(blurred, [0, 1], [1, 0]);
  const chip = useSeg(p, start + 0.03, start + 0.07);
  const chipY = useTransform(chip, [0, 1], ["0.5em", "0em"]);
  return (
    <>
      <span className="relative px-[0.3em]">
        <m.span style={{ opacity: sharp }}>{line.text}</m.span>
        <m.span className="absolute inset-x-0 inset-y-[-0.15em] rounded-[0.25em] px-[0.3em] outline-[1.5px] outline-redact outline-solid" style={{ opacity: blurred }}>
          <span className="blur-[0.38em]">{line.text}</span>
        </m.span>
        <m.span className="absolute inset-x-[-0.2em] inset-y-[-0.35em]" style={{ opacity: bracket, scale: bracketScale }}>
          {corners.map((corner) => (
            <span key={corner} className={`absolute size-[0.6em] border-accent ${corner}`} />
          ))}
        </m.span>
      </span>
      <m.span className="ml-[1em] rounded-full bg-redact/10 px-[0.7em] py-[0.15em] font-sans font-semibold text-ink" style={{ opacity: chip, y: chipY }}>
        <span className="text-[0.85em]">{line.chip}</span>
      </m.span>
    </>
  );
}

/** A scan line reads the window, then each match gets its blur, one after another. */
export function RedactVisual() {
  const p = useScene();
  const scan = useTransform(p, [0.02, 0.25], ["-100%", "0%"]);
  const scanOpacity = useTransform(p, [0, 0.03, 0.23, 0.27], [0, 1, 1, 0]);
  const zoom = useTransform(p, [0.8, 0.87, 0.93, 1], [1, 2.1, 2.1, 1]);
  const count = useStep(p, (value) => demoLines.filter((line, i) => line.detected && value >= startOf(i) + 0.04).length);
  return (
    <div aria-hidden className="wallpaper relative overflow-hidden rounded-[1.2em] shadow-window">
      <m.div className="absolute inset-0" style={{ scale: zoom, originX: 0.1, originY: 0.35 }}>
        <LogWindow
          className="top-[2.2em] inset-x-[1.2em] md:inset-x-[3em]"
          value={(line, index) => (line.detected ? <FoundToken line={line} index={index} p={p} /> : line.text)}
        >
          <m.span className="absolute inset-0" style={{ y: scan, opacity: scanOpacity }}>
            <span className="absolute inset-x-0 bottom-0 h-[40%] bg-linear-to-b from-transparent to-accent/20" />
            <span className="absolute inset-x-0 bottom-0 h-[0.15em] bg-accent/60" />
          </m.span>
        </LogWindow>
      </m.div>
      <p className="glass absolute bottom-[1.2em] left-1/2 flex -translate-x-1/2 items-center gap-[0.5em] rounded-full px-[1em] py-[0.4em] font-semibold whitespace-nowrap">
        <span className={`size-[0.6em] rounded-full ${count === found ? "bg-ok" : "bg-warn"}`} />
        {count === found ? `${count} redacted · Copied ✓` : `${count} of ${found} found`}
      </p>
    </div>
  );
}
