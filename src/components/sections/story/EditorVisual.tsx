"use client";

import { m, useTransform, type MotionValue } from "motion/react";
import { Cursor } from "@/components/mockups/Cursor";
import { Mosaic } from "@/components/mockups/Mosaic";
import { useScene } from "@/components/sections/story/StoryScene";
import { useSeg } from "@/lib/scroll/useSeg";
import { useStep } from "@/lib/scroll/useStep";
import { demoSecrets } from "@/lib/demo-data";

/** Tool order, names and keys as in the app’s toolbar (EditorToolbar.swift). */
const steps = [
  { at: 0, key: "E", name: "Open the editor" },
  { at: 0.1, key: "C", name: "Crop" },
  { at: 0.25, key: "B", name: "Redact box · Blur" },
  { at: 0.32, key: "⇧B", name: "Redact box · Pixelate" },
  { at: 0.38, key: "⇧B", name: "Redact box · Solid Bar" },
  { at: 0.45, key: "S", name: "Redact text" },
  { at: 0.58, key: "T", name: "Copy text" },
  { at: 0.71, key: "A", name: "Arrow" },
  { at: 0.78, key: "H", name: "Highlight" },
  { at: 0.85, key: "I", name: "Color picker" },
] as const;
const order = "RX-20-4417-88";
const toolbar = ["V", "C", "B", "X", "S", "P", "M", "A", "R", "H", "T", "I"];

/** Visible between two scroll positions, with a short fade on both ends. */
function useWindow(p: MotionValue<number>, inAt: number, outAt: number) {
  return useTransform(p, [inAt, inAt + 0.02, outAt, outAt + 0.02], [0, 1, 1, 0]);
}

/** A value that ends up hidden: sharp text and its statically blurred copy, crossfaded. */
function Hidden({ text, on, picked }: { text: string; on: MotionValue<number>; picked?: MotionValue<number> }) {
  const sharp = useTransform(on, [0, 1], [1, 0]);
  return (
    <span className="relative">
      {picked && <m.span className="absolute inset-x-[-0.15em] inset-y-[-0.1em] rounded-[0.2em] bg-accent/25" style={{ opacity: picked }} />}
      <m.span className="relative" style={{ opacity: sharp }}>{text}</m.span>
      <m.span className="absolute inset-x-[-0.2em] inset-y-[-0.1em] rounded-[0.25em] px-[0.2em] outline-[1.5px] outline-redact outline-solid" style={{ opacity: on }}>
        <span className="blur-[0.36em]">{text}</span>
      </m.span>
    </span>
  );
}

/** Each editor tool gets its moment, in the order people use them. */
export function EditorVisual() {
  const p = useScene();
  const active = useStep(p, (value) => steps.findLastIndex((step) => value >= step.at));
  const step = steps[Math.max(0, active)];

  const open = useSeg(p, 0.01, 0.08);
  const openScale = useTransform(open, [0, 1], [0.92, 1]);
  const always = useTransform<number, number>(p, () => 1);

  const frameScale = useTransform(p, [0.11, 0.18], [1, 0.84]);
  const frame = useWindow(p, 0.1, 0.2);
  const cropped = useTransform(p, [0.2, 0.24], [1, 1 / 0.84]);

  const grow = useSeg(p, 0.26, 0.29);
  const boxOn = useTransform(p, [0.25, 0.26], [0, 1]);
  const orderBlur = useSeg(p, 0.285, 0.3);
  const orderSharp = useTransform(orderBlur, [0, 1], [1, 0]);
  const pixel = useSeg(p, 0.32, 0.335);
  const solid = useSeg(p, 0.38, 0.395);

  const picked = useWindow(p, 0.48, 0.53);
  const word = useSeg(p, 0.53, 0.55);

  const clip = useWindow(p, 0.6, 0.69);
  const clipX = useTransform(p, [0.59, 0.63], ["2em", "0em"]);

  const arrow = useSeg(p, 0.72, 0.76);
  const arrowOn = useSeg(p, 0.715, 0.725);
  const mark = useSeg(p, 0.79, 0.83);

  const loupe = useWindow(p, 0.86, 0.975);
  const loupeX = useTransform(p, [0.86, 0.92], ["-9em", "0em"]);
  const loupeY = useTransform(p, [0.86, 0.92], ["6em", "0em"]);
  const chip = useWindow(p, 0.93, 0.975);

  const cx = useTransform(p, [0.1, 0.18, 0.26, 0.29, 0.44, 0.48, 0.53, 0.57], ["94%", "86%", "var(--ox)", "var(--oe)", "var(--oe)", "var(--nx)", "var(--ne)", "var(--ne)"]);
  const cy = useTransform(p, [0.1, 0.18, 0.26, 0.29, 0.44, 0.48, 0.53, 0.57], ["94%", "86%", "60%", "69%", "69%", "36%", "39%", "39%"]);
  const cursor = useWindow(p, 0.1, 0.55);

  return (
    <div aria-hidden className="relative [--ne:35%] [--nx:15%] [--oe:47%] [--ox:16%] md:[--ne:25%] md:[--nx:12%] md:[--oe:33%] md:[--ox:12%]">
      <m.div className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.2em] bg-surface shadow-window" style={{ opacity: open, scale: openScale }}>
        <div className="flex h-[3.4em] shrink-0 items-center justify-between border-b border-hairline px-[1.1em]">
          <span className="flex items-center gap-[0.45em]">
            <span className="size-[0.75em] rounded-full bg-redact" />
            <span className="size-[0.75em] rounded-full bg-warn" />
            <span className="size-[0.75em] rounded-full bg-ok" />
          </span>
          <span className="flex gap-[0.15em] font-mono md:gap-[0.5em]">
            {toolbar.map((key) => (
              <span key={key} className={`grid size-[1.7em] place-items-center rounded-[0.45em] ${step.key.endsWith(key) ? "bg-accent text-white" : "text-ink-2"}`}>
                {key}
              </span>
            ))}
          </span>
          <span className="hidden rounded-full bg-accent px-[1em] py-[0.3em] font-semibold text-white md:block">Done</span>
        </div>

        <div className="relative flex-1 overflow-hidden bg-surface-2">
          <m.div className="absolute inset-x-[4%] inset-y-[7%] bg-canvas shadow-card" style={{ scale: cropped }}>
            <div className="absolute inset-[8%] flex flex-col justify-center gap-[1.1em] font-mono text-[1.05em] md:text-[1.25em]">
              <p className="flex items-center justify-between font-sans text-[1.3em] font-semibold">
                Refund 2041
                <span className="rounded-full bg-[#3c85e2] px-[0.8em] py-[0.15em] text-[0.6em] text-white">Open</span>
              </p>
              <p><span className="text-ink-2">Name  </span><Hidden text="Jamie Doe" on={word} picked={picked} /></p>
              <p><span className="text-ink-2">Email </span><Hidden text={demoSecrets.email} on={always} /></p>
              <p className="relative">
                <span className="text-ink-2">Order </span>
                <span className="relative">
                  <m.span style={{ opacity: orderSharp }}>{order}</m.span>
                  <m.span className="absolute inset-0" style={{ opacity: orderBlur }}>
                    <span className="blur-[0.36em]">{order}</span>
                  </m.span>
                  <m.span className="absolute inset-x-[-0.3em] inset-y-[-0.25em] origin-left" style={{ opacity: boxOn, scaleX: grow }}>
                    <span className="absolute inset-0 rounded-[0.25em] outline-[1.5px] outline-redact outline-solid" />
                    <m.span className="absolute inset-0" style={{ opacity: pixel }}><Mosaic /></m.span>
                    <m.span className="absolute inset-0 rounded-[0.15em] bg-[#262629]" style={{ opacity: solid }} />
                  </m.span>
                </span>
              </p>
              <p>
                <span className="text-ink-2">Note  </span>
                <span className="relative">
                  <m.span className="absolute inset-x-[-0.2em] inset-y-[-0.1em] origin-left bg-[#ffd60a]/60 mix-blend-multiply" style={{ scaleX: mark }} />
                  <span className="relative">Pay out by Friday</span>
                </span>
              </p>
            </div>
            <m.svg viewBox="0 0 100 60" className="absolute right-[6%] bottom-[8%] h-[6em] w-[10em]" style={{ opacity: arrowOn, scale: arrow, originX: 0.95, originY: 0.1 }}>
              <path d="M95 6 12 46M12 46l20-1M12 46l12-16" fill="none" stroke="var(--color-redact)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </m.svg>
            <m.div className="absolute inset-0 outline-[0.2em] outline-white outline-solid shadow-[0_0_0_60em_rgb(0_0_0/0.45)]" style={{ scale: frameScale, opacity: frame }} />
          </m.div>

          <m.div className="glass absolute top-[2em] right-[1.6em] w-[17em] rounded-[1em] p-[1em]" style={{ opacity: clip, x: clipX }}>
            <p className="font-semibold">Clipboard</p>
            <p className="mt-[0.5em] font-mono leading-[1.7] whitespace-pre-line">{"Refund 2041 Open\nName\nEmail\nOrder\nNote Pay out by Friday"}</p>
          </m.div>

          <m.div className="absolute top-[6%] right-[10%] md:right-[13%]" style={{ opacity: loupe, x: loupeX, y: loupeY }}>
            <span className="grid size-[6em] grid-cols-5 overflow-hidden rounded-full border-[0.25em] border-white shadow-popover">
              {Array.from({ length: 25 }, (_, i) => (
                <span key={i} className={i % 5 > 0 && i > 4 ? "bg-[#3c85e2]" : "bg-canvas"} />
              ))}
            </span>
            <m.span className="absolute top-[6.6em] left-1/2 rounded-[0.6em] bg-ink px-[0.8em] py-[0.35em] font-mono whitespace-nowrap text-white" style={{ opacity: chip, x: "-50%" }}>
              #3C85E2 · Copied ✓
            </m.span>
          </m.div>
          <Cursor x={cx} y={cy} opacity={cursor} />
        </div>

        <div className="flex h-[3em] shrink-0 items-center gap-[0.7em] border-t border-hairline px-[1.1em] font-semibold">
          <span className="grid h-[1.8em] min-w-[1.8em] place-items-center rounded-[0.45em] bg-canvas px-[0.4em] font-mono shadow-hairline">{step.key}</span>
          {step.name}
        </div>
      </m.div>
    </div>
  );
}
