"use client";

import { m } from "motion/react";
import { useScene } from "@/components/sections/story/StoryScene";
import { Kbd } from "@/components/ui/Kbd";
import { useSeg } from "@/lib/scroll/useSeg";

/** The shortcut under the headline. It lights up as the hero ends and hands over to the demo. */
export function HeroShortcut() {
  const lit = useSeg(useScene(), 0.65, 0.85);
  return (
    <p className="relative inline-flex">
      <Kbd />
      <m.span aria-hidden className="scene-late absolute inset-0 inline-flex" style={{ opacity: lit }}>
        <Kbd active />
      </m.span>
    </p>
  );
}
