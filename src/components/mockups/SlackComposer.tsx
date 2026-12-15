/** Fake chat composer that receives the dragged image. Decorative. */
export function SlackComposer() {
  return (
    <div className="absolute bottom-[5%] left-[4%] h-[60%] w-[60%] sm:h-[44%] overflow-hidden rounded-window bg-canvas shadow-window">
      <div className="flex h-7 items-center border-b border-hairline bg-surface-2 px-3 text-caption font-semibold">
        # engineering
      </div>
      <p className="truncate px-3 pt-2 text-caption text-ink-2">Here’s the failing deploy</p>
    </div>
  );
}
