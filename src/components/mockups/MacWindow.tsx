"use client";

import { m, useTransform, type MotionValue } from "motion/react";
import { demoLines, type DemoLine } from "@/lib/demo-data";

/** One token on the captured screen: its blur layer fades in at its turn. */
function WindowToken({ line, index, progress }: { line: DemoLine; index: number; progress: MotionValue<number> }) {
  const total = demoLines.filter((item) => item.detected).length;
  const blurred = useTransform(progress, [index / total, (index + 0.8) / total], [0, 1]);
  const sharp = useTransform(blurred, (value) => 1 - value);

  if (!line.detected) return <span>{line.text}</span>;
  return (
    <span className="relative inline-block px-1">
      <m.span style={{ opacity: sharp }}>{line.text}</m.span>
      <m.span style={{ opacity: blurred }} className="absolute inset-0 rounded-[4px] px-1 outline-[1.5px] outline-redact outline-solid">
        <span className="blur-[5px]">{line.text}</span>
      </m.span>
    </span>
  );
}

/** Fake app window full of sensitive values. Decorative. */
export function MacWindow({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="absolute top-[14%] left-[7%] w-[78%] sm:w-[68%] overflow-hidden rounded-window bg-canvas shadow-window">
      <div className="flex h-7 items-center gap-1.5 border-b border-hairline bg-surface-2 px-3">
        <span className="size-2.5 rounded-full bg-redact" />
        <span className="size-2.5 rounded-full bg-warn" />
        <span className="size-2.5 rounded-full bg-ok" />
        <span className="ml-2 text-caption text-ink-2">deploy.log</span>
      </div>
      <ul className="space-y-1.5 px-3 py-3 font-mono text-[10px] whitespace-nowrap sm:text-caption">
        {demoLines.map((line, index) => (
          <li key={line.id}>
            <span className="text-ink-2">{line.prefix}</span>
            <WindowToken line={line} index={index} progress={progress} />
          </li>
        ))}
      </ul>
    </div>
  );
}
