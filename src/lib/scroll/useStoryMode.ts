"use client";

import { useSyncExternalStore } from "react";

/** Keep both queries identical to the `story` and `story-full` variants in globals.css. */
const STORY = "(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) and (scripting: enabled)";
const FULL = `${STORY} and (min-width: 1024px)`;

/** full = long pins, short = half-length pins (tablet), static = finished frames, nothing pinned. */
export type StoryMode = "full" | "short" | "static";

function subscribe(onChange: () => void) {
  const lists = [window.matchMedia(STORY), window.matchMedia(FULL)];
  lists.forEach((list) => list.addEventListener("change", onChange));
  return () => lists.forEach((list) => list.removeEventListener("change", onChange));
}

const read = (): StoryMode =>
  window.matchMedia(FULL).matches ? "full" : window.matchMedia(STORY).matches ? "short" : "static";

/** Null until hydrated, because the server can’t know the screen. */
export function useStoryMode(): StoryMode | null {
  return useSyncExternalStore<StoryMode | null>(subscribe, read, () => null);
}
