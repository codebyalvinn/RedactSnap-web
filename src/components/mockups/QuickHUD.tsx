import { m } from "motion/react";
import { RedactBox } from "@/components/mockups/RedactBox";
import { SFIcon } from "@/components/ui/SFIcon";
import { demoLines, type Redactions } from "@/lib/demo-data";

type QuickHUDProps = {
  redacted: Redactions;
  onToggle: (id: string) => void;
};

/** The floating Quick-HUD (BLUEPRINT §1). Every box in the preview is a real toggle. */
export function QuickHUD({ redacted, onToggle }: QuickHUDProps) {
  const count = Object.values(redacted).filter(Boolean).length;
  const status = `${count} redacted · Copied ✓`;

  return (
    <div role="group" aria-label="Quick-HUD preview" className="glass rounded-hud p-1.5 sm:p-2">
      <div className="flex h-6 items-center justify-between gap-2 px-1 text-caption font-semibold">
        <p role="status" className="flex items-center gap-1.5">
          <span aria-hidden className="size-2 rounded-full bg-ok" />
          {/* Re-keyed on change so the header flashes. */}
          <m.span key={status + JSON.stringify(redacted)} initial={{ opacity: 0.2 }} animate={{ opacity: 1 }}>
            {status}
          </m.span>
        </p>
        <span aria-hidden>
          <SFIcon name="xmark" className="size-3 text-ink-2" />
        </span>
      </div>
      <ul className="mt-1 space-y-2.5 rounded-control bg-canvas px-2 py-2 text-[10px] whitespace-nowrap sm:space-y-1.5 sm:text-caption">
        {demoLines.map((line) => (
          <li key={line.id} className="font-mono">
            <span aria-hidden className="text-ink-2">{line.prefix}</span>
            <RedactBox
              text={line.text}
              label={line.label}
              detected={line.detected}
              redacted={redacted[line.id]}
              onToggle={() => onToggle(line.id)}
            />
          </li>
        ))}
      </ul>
      <p className="px-1 pt-1 text-[10px] text-ink-2 sm:text-caption">Click a box to blur/unblur · Drag to app</p>
    </div>
  );
}
