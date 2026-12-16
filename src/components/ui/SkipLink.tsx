/** First stop for keyboard users: jumps past the whole scroll story. */
export function SkipLink() {
  return (
    <a
      href="#pricing"
      className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-pill bg-accent px-5 py-3 text-callout font-semibold text-white focus:translate-y-0"
    >
      Skip the demo
    </a>
  );
}
