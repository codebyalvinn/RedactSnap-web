import { SFIcon } from "@/components/ui/SFIcon";

/** Required next to anything that moves by itself for more than five seconds (WCAG 2.2.2). */
export function PauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-pill bg-canvas px-4 text-callout font-semibold shadow-hairline transition-colors hover:bg-surface-2 motion-reduce:hidden"
    >
      <SFIcon name={paused ? "play.fill" : "pause.fill"} className="size-3" />
      {paused ? "Play" : "Pause"}
    </button>
  );
}
