"use client";

import { m, useTransform, type MotionValue } from "motion/react";
import { useScene } from "@/components/sections/story/StoryScene";
import { useSeg } from "@/lib/scroll/useSeg";
import { pipeline } from "@/lib/site";

const startOf = (index: number) => 0.04 + index * 0.09;

function Node({ index, p }: { index: number; p: MotionValue<number> }) {
  const on = useSeg(p, startOf(index), startOf(index) + 0.07);
  const scale = useTransform(on, [0, 1], [0.96, 1]);
  const link = useSeg(p, startOf(index) + 0.05, startOf(index) + 0.1);
  const rowEnd = index % 3 === 2;
  return (
    <li className="relative">
      <m.div className="relative rounded-[0.8em] bg-canvas p-[0.9em] shadow-card" style={{ scale }}>
        <p className="font-semibold whitespace-nowrap">{pipeline[index].name}</p>
        <p className="text-[0.85em] text-ink-2">{pipeline[index].note}</p>
        <m.span className="absolute inset-0 rounded-[0.8em] outline-[0.13em] outline-accent outline-solid" style={{ opacity: on }} />
      </m.div>
      {!rowEnd && (
        <m.span className="absolute top-1/2 left-full hidden h-[0.15em] w-[1.6em] origin-left bg-accent md:block" style={{ scaleX: link }} />
      )}
    </li>
  );
}

/** Six steps inside the Mac, a flat network meter, and a packet that never gets out. */
export function PrivacyVisual() {
  const p = useScene();
  const packetX = useTransform(p, [0.66, 0.86], ["0em", "8em"]);
  const packet = useTransform(p, [0.64, 0.68, 0.78, 0.86], [0, 1, 1, 0]);
  const cloud = useSeg(p, 0.6, 0.68);
  return (
    <div aria-hidden className="flex flex-col gap-[1.4em] md:flex-row md:items-stretch">
      <div className="wallpaper relative flex-1 rounded-[1.4em] p-[1.4em] shadow-window outline-[0.15em] outline-hairline-strong outline-solid">
        <p className="font-semibold">Your Mac</p>
        <ol className="mt-[0.9em] grid grid-cols-2 gap-[0.8em] md:grid-cols-3 md:gap-[1.6em]">
          {pipeline.map((step, i) => (
            <Node key={step.name} index={i} p={p} />
          ))}
        </ol>
        <div className="relative mt-[1.4em] rounded-[0.8em] bg-canvas p-[0.9em] shadow-card">
          <p className="flex justify-between font-semibold">
            <span>Network during capture</span>
            <span>0 requests</span>
          </p>
          <span className="mt-[1.5em] block h-[0.15em] rounded-full bg-ok" />
        </div>
        <m.span className="absolute right-[9.5em] bottom-[2em] size-[1em] rounded-[0.25em] bg-redact" style={{ x: packetX, opacity: packet }} />
      </div>
      <m.div className="flex items-center justify-center gap-[0.8em] text-ink-2 md:w-[11em] md:flex-col" style={{ opacity: cloud }}>
        <svg viewBox="0 0 64 44" className="w-[5em] md:w-[8em]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 5">
          <path d="M18 40h30a12 12 0 0 0 2-23.800A17 17 0 0 0 17.500 14 13 13 0 0 0 18 40Z" />
        </svg>
        <span className="font-semibold">No server</span>
      </m.div>
    </div>
  );
}
