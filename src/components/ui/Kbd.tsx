import { product } from "@/lib/site";

type KbdProps = {
  keys?: readonly string[];
  /** Lights the keycaps up (scroll demo step 1). */
  active?: boolean;
};

/** macOS keycaps. Defaults to the global shortcut. */
export function Kbd({ keys = product.shortcutKeys, active = false }: KbdProps) {
  return (
    <kbd className="inline-flex items-center gap-1 align-middle font-mono">
      {keys.map((key) => (
        <span
          key={key}
          className={`inline-flex h-6 min-w-6 items-center justify-center rounded-control px-1.5 text-callout shadow-hairline transition-colors ${
            active ? "bg-accent text-white" : "bg-canvas text-ink"
          }`}
        >
          {key}
        </span>
      ))}
    </kbd>
  );
}
