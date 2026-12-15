import { RedactText } from "@/components/mockups/RedactText";
import { demoLines, type Redactions } from "@/lib/demo-data";

/** Miniature of the redacted PNG. Mirrors the HUD toggles. */
export function Thumbnail({ redacted }: { redacted: Redactions }) {
  return (
    <div className="w-fit space-y-0.5 overflow-hidden rounded-control border border-hairline-strong bg-canvas p-2 font-mono text-[6px] leading-tight whitespace-nowrap shadow-card lg:text-[10px] sm:text-[8px]">
      {demoLines.map((line) => (
        <div key={line.id}>
          <span className="text-ink-2">{line.prefix}</span>
          <RedactText text={line.text} redacted={redacted[line.id]} />
        </div>
      ))}
    </div>
  );
}
