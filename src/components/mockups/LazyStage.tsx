"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { DemoStage } from "@/components/mockups/DemoStage";

/**
 * Mounts the fake screen only when it comes near the viewport, to keep hydration cheap.
 * The box reserves the same 4:3 space, and a display:none variant never mounts at all.
 */
export function LazyStage(props: React.ComponentProps<typeof DemoStage>) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  return (
    <div ref={ref} className="aspect-[4/3] max-[359px]:aspect-[6/5] w-full">
      {near && <DemoStage {...props} />}
    </div>
  );
}
