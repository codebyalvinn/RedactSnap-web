"use client";

import { m, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PauseButton } from "@/components/ui/PauseButton";
import { Section } from "@/components/ui/Section";
import { demoLines } from "@/lib/demo-data";
import { useLoop } from "@/lib/useLoop";
import { product } from "@/lib/site";

const rows = demoLines;
const count = rows.length;
const SCAN_FROM = 0.05;
const SCAN_TO = 0.85;
/** Loop progress at which the scan line crosses the middle of row i. */
const hitAt = (i: number) => SCAN_FROM + ((SCAN_TO - SCAN_FROM) * (i + 0.5)) / count;

function Row({ t, index }: { t: MotionValue<number>; index: number }) {
  const row = rows[index];
  const hit = hitAt(index);
  const blurred = useTransform(t, [hit - 0.01, hit + 0.04], [0, 1]);
  const sharp = useTransform(blurred, (v) => 1 - v);
  const flash = useTransform(t, [hit - 0.03, hit, hit + 0.1], [0, 1, 0]);
  return (
    <li className="relative flex h-11 items-center px-4 font-mono text-caption md:text-callout">
      {row.detected && (
        <m.span aria-hidden className="absolute inset-x-2 inset-y-1 rounded-control bg-accent/15" style={{ opacity: flash }} />
      )}
      <span className="relative mr-2 whitespace-pre text-ink-2">{row.prefix.trimEnd()}</span>
      <span className="relative inline-block">
        <m.span className="group-data-[original=true]:opacity-100!" style={{ opacity: row.detected ? sharp : 1 }}>
          {row.text}
        </m.span>
        {row.detected && (
          <m.span
            aria-hidden
            className="scan-blur absolute inset-0 select-none blur-[5px] group-data-[original=true]:opacity-0!"
            style={{ opacity: blurred }}
          >
            {row.text}
          </m.span>
        )}
      </span>
    </li>
  );
}

function Chip({ t, index, label }: { t: MotionValue<number>; index: number; label: string }) {
  const on = useTransform(t, [hitAt(index), hitAt(index) + 0.04], [0, 1]);
  return (
    <li className="relative flex items-center gap-3 rounded-hud bg-surface-2 px-4 py-3 text-callout font-semibold">
      <span className="relative size-2.5 rounded-full bg-hairline">
        <m.span className="absolute inset-0 rounded-full bg-ok" style={{ opacity: on, scale: on }} />
      </span>
      <span>{label}</span>
      <m.span aria-hidden className="ml-auto text-caption font-semibold text-ok" style={{ opacity: on }}>
        Blurred
      </m.span>
    </li>
  );
}

/** A looping scan over a fake log: Vision finds the matches one by one and each one blurs. */
export function DetectionScan() {
  const { ref, t, paused, togglePaused } = useLoop<HTMLDivElement>(6, 3);
  const [original, setOriginal] = useState(false);
  const [found, setFound] = useState(0);
  const beam = useTransform(t, [SCAN_FROM, SCAN_TO], ["-100%", "0%"]);
  const beamOpacity = useTransform(t, [0, SCAN_FROM, SCAN_TO, SCAN_TO + 0.04], [0, 1, 1, 0]);

  useMotionValueEvent(t, "change", (v) => {
    const n = rows.filter((row, i) => row.detected && v >= hitAt(i) + 0.02).length;
    setFound((prev) => (prev === n ? prev : n));
  });

  return (
    <Section id="detect" tone="surface">
      <Eyebrow>Detection</Eyebrow>
      <h2 className="mt-2 max-w-[34ch] text-title md:text-headline">It reads the screen so you don’t have to.</h2>
      <p className="mt-4 max-w-[60ch] text-body text-ink-2 md:text-lead">
        Text recognition runs on your Mac. Matches are blurred. Everything else stays sharp.
      </p>

      <div className="mt-12 grid items-start gap-8 md:grid-cols-[1.4fr_1fr] md:gap-12">
        <div ref={ref} data-original={original} className="group">
          <div className="rounded-window bg-canvas shadow-window">
            <div aria-hidden className="flex h-9 items-center gap-1.5 rounded-t-window border-b border-hairline bg-surface-2 px-3">
              <span className="size-2.5 rounded-full bg-redact" />
              <span className="size-2.5 rounded-full bg-warn" />
              <span className="size-2.5 rounded-full bg-ok" />
              <span className="ml-2 text-caption text-ink-2">deploy.log</span>
            </div>
            <div className="relative overflow-hidden rounded-b-window py-2">
              <ul data-no-reveal>
                {rows.map((row, i) => (
                  <Row key={row.id} t={t} index={i} />
                ))}
              </ul>
              <m.div aria-hidden className="pointer-events-none absolute inset-x-0 top-2 bottom-2" style={{ y: beam, opacity: beamOpacity }}>
                <div className="absolute inset-0 bg-linear-to-b from-transparent to-accent/20" />
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-accent" />
              </m.div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <p role="status" aria-live="off" className="mr-auto text-callout font-semibold text-ink-2">
              {found} of {product.categories.length} matches blurred
            </p>
            <PauseButton paused={paused} onToggle={togglePaused} />
            <button
              type="button"
              aria-pressed={original}
              onClick={() => setOriginal((v) => !v)}
              className="cursor-pointer rounded-pill bg-canvas px-4 py-2 text-callout font-semibold shadow-hairline transition-colors hover:bg-surface-2"
            >
              {original ? "Show blurred" : "Show original"}
            </button>
          </div>
        </div>

        <ul aria-label="What gets blurred" className="space-y-2">
          {product.categories.map((label, i) => (
            <Chip key={label} t={t} index={i} label={label} />
          ))}
          <li className="px-4 pt-2 text-callout text-ink-2">Missed something? Click any box in the Quick-HUD to blur it yourself.</li>
        </ul>
      </div>
    </Section>
  );
}
