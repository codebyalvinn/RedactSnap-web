import type { Transition } from "motion/react";

// Motion physics. Spec: web/CLAUDE.md §2.5. Use these, never inline magic numbers.
export const spring = {
  /** Default UI spring: buttons, toggles, HUD box state. */
  snappy: { type: "spring", stiffness: 400, damping: 32, mass: 0.8 } satisfies Transition,
  /** Panels/popovers entering (HUD slide 8pt, menu drop-down). */
  panel: { type: "spring", stiffness: 260, damping: 28, mass: 1 } satisfies Transition,
  /** Large, soft movements (window mockups, drag-out flight). */
  gentle: { type: "spring", stiffness: 140, damping: 22, mass: 1 } satisfies Transition,
} as const;

export const ease = {
  mac: [0.25, 0.1, 0.25, 1] as const,
  outExpo: [0.16, 1, 0.3, 1] as const,
};

export const duration = {
  /** BLUEPRINT §1: HUD fade + slide 8pt in 0.18s */
  hud: 0.18,
  fast: 0.2,
  base: 0.35,
  slow: 0.6,
} as const;

/** Scroll-scrubbed values: map with useScroll + useTransform, then smooth with useSpring(scrollSpring). */
export const scrollSpring = { stiffness: 120, damping: 30, restDelta: 0.001 } as const;
