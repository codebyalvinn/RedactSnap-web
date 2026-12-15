/** Fixed-ratio fake screen. Children are positioned in percent of it, so nothing shifts. */
export function Desktop({ children }: { children: React.ReactNode }) {
  return (
    <div className="wallpaper relative aspect-[4/3] w-full overflow-hidden rounded-window text-left shadow-window">
      {children}
    </div>
  );
}
