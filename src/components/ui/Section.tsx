type SectionProps = React.ComponentPropsWithoutRef<"section"> & {
  /** Alternate background. */
  tone?: "canvas" | "surface";
};

/** Standard vertical rhythm and centered container. */
export function Section({ tone = "canvas", className = "", children, ...props }: SectionProps) {
  return (
    <section className={`scroll-mt-20 py-16 md:py-32 ${tone === "surface" ? "bg-linear-to-b from-transparent via-surface/70 to-transparent" : ""}`} {...props}>
      <div className={`mx-auto max-w-[1120px] px-6 ${className}`}>{children}</div>
    </section>
  );
}
