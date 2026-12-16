import { m, type MotionValue } from "motion/react";
import { keyCenter, keyDistance, type KeyId } from "@/lib/keyboardLayout";

type ReachLineProps = {
  from: KeyId;
  to: KeyId;
  /** Which side of the two keys is free of fingers. */
  side: "left" | "right";
  show: MotionValue<number>;
};

/** Dashed line between two keys with its length, both computed from the keyboard geometry. */
export function ReachLine({ from, to, side, show }: ReachLineProps) {
  const a = keyCenter(from);
  const b = keyCenter(to);
  // Drawn beside the two centers, not through them, so it crosses neither label nor finger.
  const aside = side === "right" ? 0.42 : -0.46;
  const angle = Math.atan2(b.y - a.y, b.x - a.x);
  const start = { x: a.x + 0.15 - Math.sin(angle) * aside, y: a.y + 0.2 + Math.cos(angle) * aside };
  const keysApart = Math.round(keyDistance(from, to) * 10) / 10;
  return (
    <m.div className="absolute inset-0" style={{ opacity: show }}>
      <span
        className="absolute h-0 origin-left border-t-[0.07em] border-dashed border-accent"
        style={{
          left: `${start.x}em`,
          top: `${start.y}em`,
          width: `${keyDistance(from, to)}em`,
          transform: `rotate(${angle}rad)`,
        }}
      />
      <span
        className="absolute -translate-y-1/2 rounded-[0.5em] bg-ink px-[0.25em] py-[0.12em] whitespace-nowrap text-white"
        style={{ left: `${Math.max(a.x, b.x) + 1}em`, top: `${(a.y + b.y) / 2 + 0.2}em` }}
      >
        <span className="block text-[0.34em] font-semibold">
          ≈ {keysApart} {keysApart === 1 ? "key" : "keys"} apart
        </span>
      </span>
    </m.div>
  );
}
