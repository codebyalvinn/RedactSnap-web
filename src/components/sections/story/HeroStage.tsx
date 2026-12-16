"use client";

import { m, useMotionValueEvent, useTransform } from "motion/react";
import { useState } from "react";
import { HeroDashboard } from "@/components/mockups/HeroDashboard";
import { MenuBar } from "@/components/mockups/MenuBar";
import { useScene } from "@/components/sections/story/StoryScene";
import { heroSecretIds } from "@/lib/demo-data";
import { useSeg } from "@/lib/scroll/useSeg";

const total = heroSecretIds.length;

/** The hero object: a fake desktop the camera moves towards while its secrets blur one by one. */
export function HeroStage() {
  const p = useScene();
  const camera = useSeg(p, 0, 0.6);
  const rotateX = useTransform(camera, [0, 1], [22, 0]);
  const scale = useTransform(camera, [0, 1], [0.86, 1]);
  const y = useTransform(camera, [0, 1], [80, 0]);
  const pulse = useTransform(p, [0.62, 0.7, 0.78], [1, 1.15, 1]);
  const far = useTransform(p, [0, 1], [0, -60]);
  const near = useTransform(p, [0, 1], [0, -120]);

  // Scrolling blurs the first `auto` secrets. A click wins over the scroll from then on.
  const [auto, setAuto] = useState(total);
  const [chosen, setChosen] = useState<Record<string, boolean>>({});
  useMotionValueEvent(p, "change", (value) => {
    const next = Math.max(0, Math.min(total, Math.round(((value - 0.1) / 0.45) * total)));
    setAuto((current) => (current === next ? current : next));
  });

  const isRedacted = (id: string) => chosen[id] ?? heroSecretIds.indexOf(id) < auto;
  const count = heroSecretIds.filter(isRedacted).length;
  const touched = Object.keys(chosen).length > 0;

  return (
    <div className="relative mx-auto w-full max-w-[1040px] [perspective:1200px]">
      <m.div aria-hidden className="pointer-events-none absolute top-[10%] -left-[12%] size-[46%] rounded-full bg-radial from-accent/25 to-transparent to-70%" style={{ y: far }} />
      <m.div aria-hidden className="pointer-events-none absolute top-[35%] -right-[12%] size-[52%] rounded-full bg-radial from-accent/20 to-transparent to-70%" style={{ y: near }} />
      <m.div className="scene-camera wallpaper relative rounded-window text-left shadow-window" style={{ rotateX, scale, y }}>
        <MenuBar iconScale={pulse} onRedact={() => setChosen(Object.fromEntries(heroSecretIds.map((id) => [id, true])))} />
        <div className="flex flex-col items-center gap-3 px-3 py-4 md:px-8 md:py-6">
          <HeroDashboard isRedacted={isRedacted} onToggle={(id) => setChosen((current) => ({ ...current, [id]: !isRedacted(id) }))} />
          <p role="status" aria-live={touched ? "polite" : "off"} className="glass flex items-center gap-2 rounded-pill px-3 py-1 text-caption font-semibold">
            <span aria-hidden className={`size-2 rounded-full ${count > 0 ? "bg-ok" : "bg-warn"}`} />
            {count > 0 || touched ? `${count} redacted · Copied ✓` : "Nothing redacted yet"}
          </p>
        </div>
      </m.div>
    </div>
  );
}
