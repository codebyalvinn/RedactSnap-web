"use client";

import { m, useMotionValue } from "motion/react";
import { DemoStage } from "@/components/mockups/DemoStage";
import { demoSteps } from "@/components/sections/steps/demoSteps";
import type { Redactions } from "@/lib/demo-data";
import { spring } from "@/lib/motion";

type StaticStepProps = {
  index: number;
  redacted: Redactions;
  onToggle: (id: string) => void;
};

/** One finished frame of the demo, for small screens and reduced motion. */
export function StaticStep({ index, redacted, onToggle }: StaticStepProps) {
  const select = useMotionValue(1);
  const blur = useMotionValue(index >= 1 ? 1 : 0);
  const hud = useMotionValue(index >= 2 ? 1 : 0);
  const drag = useMotionValue(index >= 3 ? 1 : 0);
  const step = demoSteps[index];

  return (
    <m.li
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={spring.gentle}
      className="mx-auto w-full max-w-[560px]"
    >
      <p className="text-caption font-semibold text-accent">Step {index + 1}</p>
      <h3 className="mt-1 text-lead font-semibold">{step.title}</h3>
      <p className="mt-2 text-body text-ink-2">{step.body}</p>
      <p className="sr-only">{step.summary}</p>
      <div className="mt-4">
        <DemoStage progress={{ select, blur, hud, drag }} redacted={redacted} onToggle={onToggle} hudActive={index === 2} />
      </div>
    </m.li>
  );
}
