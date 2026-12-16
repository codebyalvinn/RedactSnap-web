type ChapterBreakProps = { number: number; name: string; line: string };

/** Editorial pause between groups of scenes. Words rise one by one (RevealOnScroll). */
export function ChapterBreak({ number, name, line }: ChapterBreakProps) {
  return (
    <div className="mx-auto max-w-[1120px] px-6 py-24 md:py-40">
      <p className="text-caption font-semibold text-accent uppercase">
        {number} · {name}
      </p>
      <p className="mt-3 max-w-[18ch] text-headline md:text-display">
        <span className="sr-only">{line}</span>
        <span aria-hidden>
          {line.split(" ").map((word, i) => (
            <span key={i} className="reveal-word inline-block" style={{ "--word": i } as React.CSSProperties}>
              {word}&nbsp;
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}
