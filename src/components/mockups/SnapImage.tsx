/** Stand-in for a redacted screenshot: grey text bars and blurred red boxes. No real text. */
const layouts = [
  [["w-[55%]"], ["w-[25%]", "x w-[45%]"], ["w-[70%]"], ["w-[20%]", "x w-[38%]"]],
  [["w-[40%]"], ["x w-[60%]"], ["w-[80%]"], ["w-[62%]"]],
  [["w-[30%]", "x w-[30%]"], ["w-[75%]"], ["w-[25%]", "x w-[52%]"], ["w-[50%]"]],
] as const;

export function SnapImage({ variant }: { variant: number }) {
  const rows = layouts[variant % layouts.length];
  return (
    <span className="flex size-full flex-col justify-center gap-[0.55em] bg-canvas px-[0.9em]">
      {rows.map((row, i) => (
        <span key={i} className="flex gap-[0.4em]">
          {row.map((bar) =>
            bar.startsWith("x ") ? (
              <span key={bar} className={`h-[0.75em] rounded-[0.15em] bg-linear-to-r from-ink-3/50 via-ink-3/25 to-ink-3/50 outline-[0.1em] outline-redact outline-solid ${bar.slice(2)}`} />
            ) : (
              <span key={bar} className={`h-[0.75em] rounded-[0.2em] ${i === 0 ? "bg-ink/70" : "bg-hairline-strong"} ${bar}`} />
            ),
          )}
        </span>
      ))}
    </span>
  );
}
