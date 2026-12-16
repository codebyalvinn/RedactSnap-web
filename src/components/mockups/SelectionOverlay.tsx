"use client";

import { m, useTransform, type MotionValue } from "motion/react";
import { selection, selectionSize } from "@/lib/demo-data";

const { x0, y0, x1, y1 } = selection;
const w = x1 - x0;
const h = y1 - y0;

type SelectionOverlayProps = {
  /** 0 → 1: the drag from the top-left to the bottom-right corner. */
  drag: MotionValue<number>;
  /** Overlay visibility. */
  dim: MotionValue<number>;
};

/**
 * Dimmed screen with a clear selection rectangle. Built from four dim panels and four edges so the
 * drag only ever animates transform (never width or height).
 */
export function SelectionOverlay({ drag, dim }: SelectionOverlayProps) {
  // Percentages are relative to the moving element itself.
  const rightX = useTransform(drag, (k) => `${((k * w) / (100 - x0)) * 100}%`);
  const bottomY = useTransform(drag, (k) => `${((k * h) / (100 - y0)) * 100}%`);
  const cursorX = useTransform(drag, (k) => `${x0 + k * w}%`);
  const cursorY = useTransform(drag, (k) => `${y0 + k * h}%`);
  const edgeX = useTransform(drag, (k) => `${k * w}%`);
  const edgeY = useTransform(drag, (k) => `${k * h}%`);
  const label = useTransform(
    drag,
    (k) => `${Math.round(k * selectionSize.width)} × ${Math.round(k * selectionSize.height)}`,
  );

  return (
    <m.div className="pointer-events-none absolute inset-0" style={{ opacity: dim }}>
      <div className="absolute inset-x-0 top-0 bg-ink/25" style={{ height: `${y0}%` }} />
      <div className="absolute bottom-0 left-0 bg-ink/25" style={{ top: `${y0}%`, width: `${x0}%` }} />
      <m.div className="absolute right-0 bottom-0 bg-ink/25 will-change-transform" style={{ top: `${y0}%`, left: `${x0}%`, x: rightX }} />
      <m.div
        className="absolute bottom-0 origin-left bg-ink/25 will-change-transform"
        style={{ top: `${y0}%`, left: `${x0}%`, width: `${w}%`, scaleX: drag, y: bottomY }}
      />
      <m.div className="absolute h-px origin-left bg-white" style={{ top: `${y0}%`, left: `${x0}%`, width: `${w}%`, scaleX: drag }} />
      <m.div className="absolute w-px origin-top bg-white" style={{ top: `${y0}%`, left: `${x0}%`, height: `${h}%`, scaleY: drag }} />
      <m.div className="absolute inset-0" style={{ y: edgeY }}>
        <m.div className="absolute h-px origin-left bg-white" style={{ top: `${y0}%`, left: `${x0}%`, width: `${w}%`, scaleX: drag }} />
      </m.div>
      <m.div className="absolute inset-0" style={{ x: edgeX }}>
        <m.div className="absolute w-px origin-top bg-white" style={{ top: `${y0}%`, left: `${x0}%`, height: `${h}%`, scaleY: drag }} />
      </m.div>
      <m.div className="absolute inset-0" style={{ x: cursorX, y: cursorY }}>
        <span className="absolute -top-2 left-0 h-4 w-px bg-ink" />
        <span className="absolute top-0 -left-2 h-px w-4 bg-ink" />
        <span className="absolute top-1.5 left-0 flex w-0 justify-end">
          <m.span className="mr-1.5 w-[8.5em] shrink-0 text-center rounded-[4px] bg-ink px-1.5 py-0.5 font-mono text-[10px] whitespace-nowrap text-white">
            {label}
          </m.span>
        </span>
      </m.div>
    </m.div>
  );
}
