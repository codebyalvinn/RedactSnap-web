"use client";

import { useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { DemoStage } from "@/components/mockups/DemoStage";
import { demoSteps } from "@/components/sections/steps/demoSteps";
import { StaticStep } from "@/components/sections/steps/StaticStep";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { initialRedactions } from "@/lib/demo-data";
import { scrollSpring } from "@/lib/motion";

const count = demoSteps.length;

function Heading() {
  return (
    <>
      <Eyebrow>How it works</Eyebrow>
      <h2 className="mt-2 text-title">One shortcut, then paste.</h2>
    </>
  );
}

/**
 * Sticky, scroll-scrubbed four-step demo. Below md, or with reduced motion, the same steps are
 * stacked as static cards. CSS picks the variant, so there is no layout shift on load.
 */
export function ScrollDemo() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [redacted, setRedacted] = useState(initialRedactions);
  const toggle = (id: string) => setRedacted((current) => ({ ...current, [id]: !current[id] }));

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, scrollSpring);
  const select = useTransform(p, [0, 0.22], [0, 1]);
  const blur = useTransform(p, [0.25, 0.46], [0, 1]);
  const hud = useTransform(p, [0.5, 0.56], [0, 1]);
  const drag = useTransform(p, [0.75, 0.95], [0, 1]);

  useMotionValueEvent(p, "change", (value) => {
    setActive(Math.max(0, Math.min(count - 1, Math.floor(value * count))));
  });

  /** Scrolls to the point where a step has finished animating. */
  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const length = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((index + 0.9) / count) * length, behavior: "smooth" });
  };

  return (
    <section id="demo" aria-label="Demo" className="scroll-mt-12 bg-canvas">
      <div ref={trackRef} className="relative hidden h-[400vh] md:motion-safe:block">
        <div className="sticky top-0 flex h-screen items-center pt-12">
          <div className="mx-auto grid w-full max-w-[1120px] grid-cols-[1.9fr_1fr] items-center gap-8 px-6 lg:gap-12">
            <div className="mx-auto w-full max-w-[calc((100vh-8rem)*4/3)]">
              <DemoStage progress={{ select, blur, hud, drag }} redacted={redacted} onToggle={toggle} hudActive={active === 2} />
            </div>
            <div>
              <Heading />
              <ol className="mt-6 space-y-1">
                {demoSteps.map((step, index) => (
                  <li key={step.title}>
                    <button
                      type="button"
                      onClick={() => goTo(index)}
                      aria-current={index === active ? "step" : undefined}
                      className={`w-full cursor-pointer rounded-control px-3 py-2 text-left text-body font-semibold transition-colors ${index === active ? "bg-surface-2" : "text-ink-2"}`}
                    >
                      <span className="mr-2">{index + 1}</span>
                      {step.title}
                    </button>
                  </li>
                ))}
              </ol>
              {/* Every body shares one grid cell, so the tallest reserves the height and nothing shifts. */}
              <div className="mt-4 grid px-3">
                {demoSteps.map((step, index) => (
                  <p
                    key={step.title}
                    aria-hidden={index !== active}
                    className={`col-start-1 row-start-1 text-callout text-ink-2 transition-opacity ${index === active ? "opacity-100" : "invisible opacity-0"}`}
                  >
                    {step.body}
                  </p>
                ))}
              </div>
              <p role="status" className="sr-only">
                {demoSteps[active].summary}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-24 md:motion-safe:hidden">
        <div className="mx-auto max-w-[560px]">
          <Heading />
        </div>
        <ol className="mt-10 space-y-16">
          {demoSteps.map((step, index) => (
            <StaticStep key={step.title} index={index} redacted={redacted} onToggle={toggle} />
          ))}
        </ol>
      </div>
    </section>
  );
}
