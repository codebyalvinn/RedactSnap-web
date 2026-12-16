"use client";

import { useSyncExternalStore } from "react";

/** Keep these queries identical to the `story` and `story-full` variants in globals.css. */
const MOTION = "(prefers-reduced-motion: no-preference)";
const STORY = `(min-width: 768px) and (min-height: 600px) and ${MOTION} and (scripting: enabled)`;
const FULL = `${STORY} and (min-width: 1024px)`;

/**
 * full = long pins, short = half-length pins (tablet), play = stacked scenes that run once when they
 * come into view (phones), static = finished frames only (reduced motion).
 */
export type StoryMode = "full" | "short" | "play" | "static";

function subscribe(onChange: () => void) {
  const lists = [MOTION, STORY, FULL].map((query) => window.matchMedia(query));
  lists.forEach((list) => list.addEventListener("change", onChange));
  return () => lists.forEach((list) => list.removeEventListener("change", onChange));
}

function read(): StoryMode {
  const matches = (query: string) => window.matchMedia(query).matches;
  if (matches(FULL)) return "full";
  if (matches(STORY)) return "short";
  return matches(MOTION) ? "play" : "static";
}

/** Null until hydrated, because the server can’t know the screen. */
export function useStoryMode(): StoryMode | null {
  return useSyncExternalStore<StoryMode | null>(subscribe, read, () => null);
}
