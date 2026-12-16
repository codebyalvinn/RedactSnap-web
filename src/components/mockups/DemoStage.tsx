"use client";

import { m, useTransform, type MotionValue } from "motion/react";
import { Desktop } from "@/components/mockups/Desktop";
import { MacWindow } from "@/components/mockups/MacWindow";
import { QuickHUD } from "@/components/mockups/QuickHUD";
import { SelectionOverlay } from "@/components/mockups/SelectionOverlay";
import { SlackComposer } from "@/components/mockups/SlackComposer";
import { Thumbnail } from "@/components/mockups/Thumbnail";
import { Kbd } from "@/components/ui/Kbd";
import type { Redactions } from "@/lib/demo-data";

export type DemoProgress = {
  select: MotionValue<number>;
  blur: MotionValue<number>;
  hud: MotionValue<number>;
  drag: MotionValue<number>;
};

export type DemoStageProps = {
  progress: DemoProgress;
  redacted: Redactions;
  onToggle: (id: string) => void;
  /** The HUD only takes focus and clicks while it is the current step. */
  hudActive: boolean;
};

/** The whole fake screen, driven entirely by the four progress values. */
export function DemoStage({ progress, redacted, onToggle, hudActive }: DemoStageProps) {
  const { select, blur, hud, drag } = progress;

  const keyLit = useTransform(select, [0.05, 0.2], [0, 1]);
  const keyShown = useTransform(select, [0.35, 0.5], [1, 0]);
  const dragRect = useTransform(select, [0.25, 0.95], [0, 1]);
  const overlayIn = useTransform(select, [0.12, 0.25], [0, 1]);
  const overlayOut = useTransform(blur, [0, 0.12], [1, 0]);
  const dim = useTransform(() => overlayIn.get() * overlayOut.get());
  const badge = useTransform(() => Math.min(1, blur.get() * 5) * (1 - hud.get()));

  const hudOut = useTransform(drag, [0, 0.25], [1, 0]);
  const hudOpacity = useTransform(() => hud.get() * hudOut.get());
  const hudY = useTransform(hud, [0, 1], [8, 0]);
  const slack = useTransform(drag, [0, 0.25], [0, 1]);

  // The card starts over the HUD preview and arcs into the composer.
  const cardOpacity = useTransform(drag, [0.02, 0.12], [0, 1]);
  const cardX = useTransform(drag, [0.1, 1], ["48%", "0%"]);
  const cardY = useTransform(drag, [0.1, 0.55, 1], ["-22%", "-30%", "0%"]);
  const cardScale = useTransform(drag, [0.1, 0.55, 1], [1.15, 1.1, 1]);

  return (
    <Desktop>
      <div aria-hidden>
        <MacWindow progress={blur} />
        <SelectionOverlay drag={dragRect} dim={dim} />
        <m.div className="absolute inset-x-0 bottom-[5%] flex justify-center" style={{ opacity: keyShown }}>
          <span className="glass relative rounded-hud px-3 py-2">
            <Kbd />
            <m.span className="absolute inset-0 flex items-center justify-center" style={{ opacity: keyLit }}>
              <Kbd active />
            </m.span>
          </span>
        </m.div>
        <m.p className="absolute inset-x-0 bottom-[5%] flex justify-center" style={{ opacity: badge }}>
          <span className="rounded-pill bg-ink px-3 py-1 text-caption font-semibold text-white">On-device Vision OCR</span>
        </m.p>
        <m.div className="absolute inset-0" style={{ opacity: slack }}>
          <SlackComposer />
        </m.div>
      </div>

      <m.div
        className={`absolute right-[3%] bottom-[3%] ${hudActive ? "" : "pointer-events-none"}`}
        style={{ opacity: hudOpacity, y: hudY }}
        inert={!hudActive}
      >
        <QuickHUD redacted={redacted} onToggle={onToggle} />
      </m.div>

      <m.div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: cardOpacity, x: cardX, y: cardY }}>
        <m.div className="absolute bottom-[8%] left-[7%] origin-bottom-left" style={{ scale: cardScale }}>
          <Thumbnail redacted={redacted} />
        </m.div>
      </m.div>
    </Desktop>
  );
}
