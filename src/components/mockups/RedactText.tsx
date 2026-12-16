/** Sharp text with a statically blurred copy on top. Only opacity changes, never the radius. */
export function RedactText({ text, redacted }: { text: string; redacted: boolean }) {
  return (
    <span className="relative inline-block">
      <span className={`redact-sharp transition-opacity ${redacted ? "opacity-0" : "opacity-100"}`}>{text}</span>
      <span
        className={`redact-blur absolute inset-0 blur-[0.36em] transition-opacity select-none ${redacted ? "opacity-100" : "opacity-0"}`}
      >
        {text}
      </span>
    </span>
  );
}
