import type { DemoLine } from "@/lib/demo-data";
import { demoLines } from "@/lib/demo-data";

type LogWindowProps = {
  className?: string;
  /** Draws the value of a line. Defaults to plain text. */
  value?: (line: DemoLine, index: number) => React.ReactNode;
  /** Extra layers over the lines, such as the scan line. */
  children?: React.ReactNode;
};

/** Fake log window full of sensitive values, in em so it scales with its stage. */
export function LogWindow({ className = "", value, children }: LogWindowProps) {
  return (
    <div className={`absolute overflow-hidden rounded-[0.8em] bg-canvas shadow-window ${className}`}>
      <div className="flex h-[2.4em] items-center gap-[0.45em] border-b border-hairline bg-surface-2 px-[1em]">
        <span className="size-[0.75em] rounded-full bg-redact" />
        <span className="size-[0.75em] rounded-full bg-warn" />
        <span className="size-[0.75em] rounded-full bg-ok" />
        <span className="ml-[0.5em] text-[0.9em] text-ink-2">deploy.log</span>
      </div>
      <div className="relative overflow-hidden px-[1.4em] py-[0.6em]">
        {demoLines.map((line, index) => (
          <p key={line.id} className="relative flex h-[3.1em] items-center font-mono whitespace-pre">
            <span className="text-ink-2">{line.prefix}</span>
            {value ? value(line, index) : line.text}
          </p>
        ))}
        {children}
      </div>
    </div>
  );
}
