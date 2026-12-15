type RedactBoxProps = {
  text: string;
  /** Accessible name of what is being redacted, e.g. "API key". */
  label: string;
  redacted: boolean;
  onToggle?: () => void;
  tabIndex?: number;
};

/**
 * A detected token. Two stacked copies of the text (sharp and statically blurred) crossfade,
 * so the blur radius itself is never animated. Red outline = redacted, dashed grey = revealed.
 */
export function RedactBox({ text, label, redacted, onToggle, tabIndex }: RedactBoxProps) {
  return (
    <button
      type="button"
      aria-pressed={redacted}
      aria-label={`Blur ${label}`}
      onClick={onToggle}
      tabIndex={tabIndex}
      className={`relative inline-block cursor-pointer whitespace-nowrap rounded-[4px] px-1 font-mono outline-[1.5px] ${
        redacted ? "outline-redact outline-solid" : "outline-ink-3 outline-dashed"
      }`}
    >
      <span aria-hidden className={`transition-opacity ${redacted ? "opacity-0" : "opacity-100"}`}>
        {text}
      </span>
      <span
        aria-hidden
        className={`absolute inset-0 px-1 blur-[5px] transition-opacity select-none ${redacted ? "opacity-100" : "opacity-0"}`}
      >
        {text}
      </span>
    </button>
  );
}
