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
    size: [66, 34, 34, 76.8],
    seconds: 4,
  },
  capture: {
    load: () => import("@/components/sections/story/CaptureVisual").then((mod) => mod.CaptureVisual),
    size: [44, 31, 34, 31],
    seconds: 2,
  },
  redact: {
    load: () => import("@/components/sections/story/RedactVisual").then((mod) => mod.RedactVisual),
    size: [44, 31, 34, 31],
    seconds: 2.5,
  },
  hud: {
    load: () => import("@/components/sections/story/HudVisual").then((mod) => mod.HudVisual),
    size: [46, 31, 34, 27],
    seconds: 2.5,
  },
  shelf: {
    load: () => import("@/components/sections/story/ShelfVisual").then((mod) => mod.ShelfVisual),
    size: [60, 31, 34, 31],
    seconds: 3,
  },
  recall: {
    load: () => import("@/components/sections/story/RecallVisual").then((mod) => mod.RecallVisual),
    size: [44, 33, 34, 33],
    seconds: 3,
  },
  editor: {
    load: () => import("@/components/sections/story/EditorVisual").then((mod) => mod.EditorVisual),
    size: [60, 33, 34, 34],
    seconds: 9,
  },
  privacy: {
    load: () => import("@/components/sections/story/PrivacyVisual").then((mod) => mod.PrivacyVisual),
    size: [60, 27, 34, 36],
    seconds: 3,
  },
} satisfies Record<string, Visual>;

export type VisualName = keyof typeof visuals;
