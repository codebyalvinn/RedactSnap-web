"use client";

import { m } from "motion/react";
import { perf } from "@/lib/site";

const stages = ["Capture", "Read text", "Find matches", "Blur and copy"];

/** How long the whole run takes. The bars are an animation; only the sentence holds numbers. */
export function Latency() {
  return (
    <section id="speed" aria-label="Speed" className="mx-auto max-w-[1120px] px-6 py-16 md:py-24">
      <div className="rounded-card bg-surface-2 p-6 md:p-10">
        <h2 className="max-w-[34ch] text-title">Usually done before you reach for <span className="whitespace-nowrap">⌘V.</span></h2>
        <ol className="mt-8 grid grid-cols-2 gap-x-2 gap-y-4 md:grid-cols-4">
          {stages.map((stage, i) => (
            <li key={stage}>
              <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-hairline">
                <m.span
                  className="block h-full origin-left rounded-full bg-accent"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.2, delay: i * 0.2, ease: "linear" }}
                />
              </span>
              <span className="mt-2 block text-callout font-semibold">{stage}</span>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[72ch] text-body text-ink-2">
          <strong className="font-semibold text-ink">{perf.typical.median}</strong> from letting go of the mouse to a ready
          clipboard, median of {perf.runs} runs on a {perf.area} window with a few matches. Measured on a {perf.machine}. A
          page packed with text takes longer, about {perf.dense.median}.
        </p>
      </div>
    </section>
  );
}
