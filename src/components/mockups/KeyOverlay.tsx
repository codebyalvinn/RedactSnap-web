import { m, type MotionValue } from "motion/react";
import { keyFace } from "@/components/mockups/hand/handRig";
import { KeyLabel } from "@/components/mockups/MacKeyboard";
import type { KeyId } from "@/lib/keyboardLayout";

type KeyOverlayProps = { pressed: Partial<Record<KeyId, MotionValue<number>>> };

/** Rings and labels of the pressed keys, drawn again above the hand so it can never hide them. */
export function KeyOverlay({ pressed }: KeyOverlayProps) {
  return (Object.entries(pressed) as [KeyId, MotionValue<number>][]).map(([id, press]) => {
    const { x, y, w, h } = keyFace(id);
    return (
      <m.span
        key={id}
        aria-hidden
        className="pointer-events-none absolute rounded-[0.16em] text-white outline-[0.07em] outline-accent outline-solid"
        style={{ left: `${x}em`, top: `${y + 0.06}em`, width: `${w}em`, height: `${h}em`, opacity: press }}
      >
        <KeyLabel id={id} />
      </m.span>
    );
  });
}
