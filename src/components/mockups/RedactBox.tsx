import { RedactText } from "@/components/mockups/RedactText";

type RedactBoxProps = {
  text: string;
  /** Accessible name of what is being redacted, e.g. "API key". */
  label: string;
  redacted: boolean;
  onToggle: () => void;
  /** Plain (undetected) text shows its outline only on hover or focus. */
  detected?: boolean;
};

/** A clickable text box: red outline = redacted, dashed grey = revealed. */
export function RedactBox({ text, label, redacted, onToggle, detected = true }: RedactBoxProps) {
  const outline = redacted
    ? "outline-redact outline-solid"
    : detected
      ? "outline-ink-3 outline-dashed"
      : "outline-transparent outline-dashed hover:outline-ink-3";
  return (
    <button
      type="button"
      aria-pressed={redacted}
      aria-label={`Blur ${label}`}
      onClick={onToggle}
      className={`inline-block cursor-pointer whitespace-nowrap rounded-[4px] px-1 font-mono outline-[1.5px] ${outline}`}
    >
      <span aria-hidden>
        <RedactText text={text} redacted={redacted} />
      </span>
    </button>
  );
}
