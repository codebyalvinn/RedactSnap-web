"use client";

import { m, useMotionValueEvent, useTransform } from "motion/react";
import { useState } from "react";
import { MenuBar } from "@/components/mockups/MenuBar";
import { RedactBox } from "@/components/mockups/RedactBox";
import { demoSecrets } from "@/lib/demo-data";
import { useLoop } from "@/lib/useLoop";

/** Small fake desktop under the hero copy: menu bar plus one blur box you can toggle. */
export function HeroMiniPreview() {
  const [redacted, setRedacted] = useState(true);
  const [touched, setTouched] = useState(false);
  const { ref, t } = useLoop<HTMLDivElement>(7, 0);

  // A ghost cursor un-blurs and re-blurs the key until the visitor takes over.
  useMotionValueEvent(t, "change", (v) => {
    if (touched) return;
    const next = !(v > 0.3 && v < 0.62);
    setRedacted((prev) => (prev === next ? prev : next));
  });
  const cursorX = useTransform(t, [0, 0.18, 0.7, 0.9], ["120%", "0%", "0%", "120%"]);
  const cursorY = useTransform(t, [0, 0.18, 0.7, 0.9], ["160%", "0%", "0%", "160%"]);
  const cursorOpacity = useTransform(t, [0, 0.05, 0.85, 0.92], [0, 1, 1, 0]);
  const press = useTransform(t, [0.26, 0.3, 0.34, 0.58, 0.62, 0.66], [1, 0.8, 1, 1, 0.8, 1]);
  const interact = (fn: () => void) => () => {
    setTouched(true);
    fn();
  };

  return (
    <div ref={ref} className="wallpaper mx-auto w-full max-w-[720px] rounded-window text-left shadow-window">
      <MenuBar onRedact={interact(() => setRedacted(true))} />
      <div className="flex h-44 flex-col items-center justify-center gap-3 px-4 md:h-64">
        <div className="w-full max-w-md overflow-hidden rounded-window bg-canvas shadow-window">
          <div aria-hidden className="flex h-7 items-center gap-1.5 border-b border-hairline bg-surface-2 px-3">
            <span className="size-2.5 rounded-full bg-redact" />
            <span className="size-2.5 rounded-full bg-warn" />
            <span className="size-2.5 rounded-full bg-ok" />
            <span className="ml-2 text-caption text-ink-2">.env</span>
          </div>
          <div className="relative px-4 py-4 font-mono text-caption md:text-callout">
            <span aria-hidden className="text-ink-2">API_KEY=</span>
            <RedactBox text={demoSecrets.apiKey} label="API key" redacted={redacted} onToggle={interact(() => setRedacted((v) => !v))} />
            {!touched && (
              <m.svg
                aria-hidden
                viewBox="0 0 16 16"
                className="pointer-events-none absolute top-1/2 left-[62%] size-5 drop-shadow"
                style={{ x: cursorX, y: cursorY, opacity: cursorOpacity, scale: press }}
              >
                <path d="M2 1l11 6-5 1.5L6 14z" fill="#111" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
              </m.svg>
            )}
          </div>
        </div>
        <p role="status" aria-live={touched ? "polite" : "off"} className="glass flex items-center gap-2 rounded-pill px-3 py-1 text-caption font-semibold">
          <span aria-hidden className="size-2 rounded-full bg-ok" />
          {redacted ? "1 redacted · Copied ✓" : "0 redacted · Copied ✓"}
        </p>
      </div>
    </div>
  );
}
