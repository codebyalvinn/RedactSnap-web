"use client";

import { useState } from "react";
import { MenuBar } from "@/components/mockups/MenuBar";
import { RedactBox } from "@/components/mockups/RedactBox";
import { demoSecrets } from "@/lib/demo-data";

/** Small fake desktop under the hero copy: menu bar plus one blur box you can toggle. */
export function HeroMiniPreview() {
  const [redacted, setRedacted] = useState(true);

  return (
    <div className="wallpaper mx-auto w-full max-w-[720px] rounded-window text-left shadow-window">
      <MenuBar onRedact={() => setRedacted(true)} />
      <div className="flex h-44 flex-col items-center justify-center gap-3 px-4 md:h-64">
        <div className="w-full max-w-md overflow-hidden rounded-window bg-canvas shadow-window">
          <div aria-hidden className="flex h-7 items-center gap-1.5 border-b border-hairline bg-surface-2 px-3">
            <span className="size-2.5 rounded-full bg-redact" />
            <span className="size-2.5 rounded-full bg-warn" />
            <span className="size-2.5 rounded-full bg-ok" />
            <span className="ml-2 text-caption text-ink-2">.env</span>
          </div>
          <div className="px-4 py-4 font-mono text-caption md:text-callout">
            <span aria-hidden className="text-ink-2">API_KEY=</span>
            <RedactBox text={demoSecrets.apiKey} label="API key" redacted={redacted} onToggle={() => setRedacted((v) => !v)} />
          </div>
        </div>
        <p role="status" className="glass flex items-center gap-2 rounded-pill px-3 py-1 text-caption font-semibold">
          <span aria-hidden className="size-2 rounded-full bg-ok" />
          {redacted ? "1 redacted · Copied ✓" : "0 redacted · Copied ✓"}
        </p>
      </div>
    </div>
  );
}
