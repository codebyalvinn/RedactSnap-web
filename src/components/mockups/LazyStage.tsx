"use client";

import { LazyScene } from "@/components/ui/LazyScene";
import type { DemoStageProps } from "@/components/mockups/DemoStage";

const load = () => import("@/components/mockups/DemoStage").then((mod) => mod.DemoStage);

/** The four-step demo screen, loaded on approach. The box reserves its 4:3 space meanwhile. */
export function LazyStage(props: DemoStageProps) {
  return <LazyScene load={load} sceneProps={props} className="aspect-[4/3] max-[359px]:aspect-[6/5] w-full" />;
}
