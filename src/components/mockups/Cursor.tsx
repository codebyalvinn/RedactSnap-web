import { m, type MotionValue } from "motion/react";

type CursorProps = {
  x: MotionValue<string>;
  y: MotionValue<string>;
  opacity?: MotionValue<number>;
  scale?: MotionValue<number>;
};

/** Mouse pointer. It fills its parent, so x and y in percent are percent of the parent. */
export function Cursor({ x, y, opacity, scale }: CursorProps) {
  return (
    <m.div aria-hidden className="pointer-events-none absolute inset-0" style={{ x, y, opacity }}>
      <m.svg viewBox="0 0 16 16" className="size-[1.9em] drop-shadow" style={{ scale, originX: 0, originY: 0 }}>
        <path d="M2 1l11 6-5 1.5L6 14z" fill="#111" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
      </m.svg>
    </m.div>
  );
}
