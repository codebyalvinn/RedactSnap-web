import { m, type MotionValue } from "motion/react";
import { keyCenter, keyDistance, type KeyId } from "@/lib/keyboardLayout";

/** Dashed line between two keys with its length, both computed from the keyboard geometry. */
export function ReachLine({ from, to, show }: { from: KeyId; to: KeyId; show: MotionValue<number> }) {
  const a = keyCenter(from);
  const b = keyCenter(to);
  const keysApart = Math.round(keyDistance(from, to) * 10) / 10;
  return (
    <m.div className="absolute inset-0" style={{ opacity: show }}>
      <span
        className="absolute h-0 origin-left border-t-[0.07em] border-dashed border-accent"
        style={{
          left: `${a.x + 0.15}em`,
          top: `${a.y + 0.2}em`,
          width: `${keyDistance(from, to)}em`,
          transform: `rotate(${Math.atan2(b.y - a.y, b.x - a.x)}rad)`,
        }}
      />
      <span
        className="absolute -translate-y-1/2 rounded-[0.5em] bg-ink px-[0.25em] py-[0.12em] whitespace-nowrap text-white"
        style={{ left: `${Math.max(a.x, b.x) + 0.8}em`, top: `${(a.y + b.y) / 2 + 0.2}em` }}
      >
        <span className="block text-[0.34em] font-semibold">
          ≈ {keysApart} {keysApart === 1 ? "key" : "keys"} apart
        </span>
      </span>
    </m.div>
  );
}
