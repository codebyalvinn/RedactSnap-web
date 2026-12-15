type SectionProps = React.ComponentPropsWithoutRef<"section"> & {
  /** Alternate background. */
  tone?: "canvas" | "surface";
};

/** Standard vertical rhythm and centered container. */
export function Section({ tone = "canvas", className = "", children, ...props }: SectionProps) {
  return (
    <section className={`scroll-mt-12 py-24 md:py-32 ${tone === "surface" ? "bg-surface" : "bg-canvas"}`} {...props}>
      <div className={`mx-auto max-w-[1120px] px-6 ${className}`}>{children}</div>
    </section>
  );
}
