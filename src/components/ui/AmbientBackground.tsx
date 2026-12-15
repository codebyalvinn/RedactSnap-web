/** Fixed, slowly drifting light-blue glow so the white space feels alive. Purely decorative. */
export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-blob top-[-15%] left-[-10%] size-[70vmax]" style={{ "--ambient": "ambient-a", "--ambient-speed": "10s" } as React.CSSProperties} />
      <div className="ambient-blob top-[10%] right-[-20%] size-[60vmax] opacity-80" style={{ "--ambient": "ambient-b", "--ambient-speed": "13s" } as React.CSSProperties} />
      <div className="ambient-blob bottom-[-25%] left-[15%] size-[65vmax] opacity-70" style={{ "--ambient": "ambient-c", "--ambient-speed": "16s" } as React.CSSProperties} />
    </div>
  );
}
