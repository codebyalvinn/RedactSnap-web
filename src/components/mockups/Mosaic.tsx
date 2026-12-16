const tones = ["bg-[#c9ced8]", "bg-[#9aa2b1]", "bg-[#dfe2e9]", "bg-[#7f8899]", "bg-[#b4bac7]"];

/** Pixelate stand-in: opaque blocks built once, unrelated to whatever is underneath. */
export function Mosaic({ columns = 14, rows = 3 }: { columns?: number; rows?: number }) {
  return (
    <span className="grid size-full overflow-hidden" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {Array.from({ length: columns * rows }, (_, i) => (
        <span key={i} className={tones[(i * 7 + Math.floor(i / columns) * 3) % tones.length]} />
      ))}
    </span>
  );
}
