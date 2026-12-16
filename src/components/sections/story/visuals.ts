import type { ComponentType } from "react";

type Visual = {
  load: () => Promise<ComponentType>;
  /** Drawing size in em: [wide, high] from 768px, then [wide, high] on phones. */
  size: readonly [number, number, number, number];
  /** Length of the one-time run on phones, in seconds. */
  seconds: number;
};

/** Every lazily loaded scene drawing. Each import becomes its own chunk. */
export const visuals = {
  shortcut: {
    load: () => import("@/components/sections/story/ShortcutVisual").then((mod) => mod.ShortcutVisual),
    size: [66, 34, 34, 69.6],
    seconds: 4,
  },
} satisfies Record<string, Visual>;

export type VisualName = keyof typeof visuals;
