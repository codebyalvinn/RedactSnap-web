import { m } from "motion/react";
import { RedactBox } from "@/components/mockups/RedactBox";
import { SFIcon } from "@/components/ui/SFIcon";
import { demoLines, type Redactions } from "@/lib/demo-data";

type QuickHUDProps = {
  redacted: Redactions;
  onToggle: (id: string) => void;
};

/** The floating Quick-HUD, in em. Every box in the preview is a real toggle. */
export function QuickHUD({ redacted, onToggle }: QuickHUDProps) {
  const status = `${Object.values(redacted).filter(Boolean).length} redacted · Copied ✓`;
  return (
    <div role="group" aria-label="Quick-HUD preview" className="glass rounded-[1.1em] p-[0.7em]">
      <div className="flex h-[2em] items-center justify-between px-[0.4em] font-semibold">
        <p role="status" className="flex items-center gap-[0.5em]">
          <span aria-hidden className="size-[0.6em] rounded-full bg-ok" />
          {/* Re-keyed on change so the header flashes. */}
          <m.span key={JSON.stringify(redacted)} initial={{ opacity: 0.2 }} animate={{ opacity: 1 }}>
            {status}
          </m.span>
        </p>
        <SFIcon name="xmark" className="size-[1em] text-ink-2" />
      </div>
      <ul className="mt-[0.3em] rounded-[0.6em] bg-canvas px-[0.9em] py-[0.5em] whitespace-nowrap">
        {demoLines.map((line) => (
          <li key={line.id} className="flex h-[2.5em] items-center font-mono">
            <span aria-hidden className="whitespace-pre text-ink-2">{line.prefix}</span>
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
      <p className="px-[0.4em] pt-[0.6em] text-[0.9em] text-ink-2">Click a box to blur/unblur · Drag to app</p>
    </div>
  );
}
