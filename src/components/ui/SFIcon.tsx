/** Hand-drawn SF Symbols-style icons (no icon package, no Apple assets). */
const paths = {
  "eye.slash.fill": (
    <>
      <path d="M12 5.5c4.6 0 8.2 2.9 9.8 6.5a11 11 0 0 1-3.1 4.1l-3.2-3.2a3.6 3.6 0 0 0-4.4-4.4L8.8 6.2A10.5 10.5 0 0 1 12 5.5Z" />
      <path d="M5.3 7.9 8.6 11.2a3.6 3.6 0 0 0 4.2 4.2l2.4 2.4c-1 .4-2.1.7-3.2.7-4.6 0-8.2-2.9-9.8-6.5a11 11 0 0 1 3.1-4.1Z" />
      <path d="M4 3.2 20.8 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  checkmark: <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />,
  xmark: <path d="m7 7 10 10M17 7 7 17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />,
  plus: <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  "lock.fill": <path d="M8 10V8a4 4 0 0 1 8 0v2h.5a1.5 1.5 0 0 1 1.500 1.500v7a1.500 1.500 0 0 1-1.500 1.500h-9A1.500 1.500 0 0 1 6 18.500v-7A1.500 1.500 0 0 1 7.500 10H8Zm2 0h4V8a2 2 0 1 0-4 0v2Z" />,
  "checkmark.shield": (
    <path d="M12 3 5 6v5c0 4.500 3 8.300 7 10 4-1.700 7-5.500 7-10V6l-7-3Zm-3.500 9 2.500 2.500 4.500-5" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" />
  ),
  "network.slash": (
    <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18ZM4 4l16 16" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" />
  ),
  "person.slash": (
    <path d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM5 20c.500-3.500 3.500-5.500 7-5.500s6.500 2 7 5.500M4 4l16 16" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />
  ),
  "rectangle.dashed": (
    <path d="M4 8V6.500A1.500 1.500 0 0 1 5.500 5H8m3 0h2m3 0h2.500A1.500 1.500 0 0 1 20 6.500V8m0 3v2m0 3v1.500a1.500 1.500 0 0 1-1.500 1.500H16m-3 0h-2m-3 0H5.500A1.500 1.500 0 0 1 4 17.500V16m0-3v-2" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />
  ),
  magnifyingglass: <path d="M10.500 4a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13Zm5 11.500L20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  wifi: <path d="M3 9.500a13 13 0 0 1 18 0M6 13a8.500 8.500 0 0 1 12 0M9.200 16.400a4 4 0 0 1 5.600 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
} as const;

export type SFIconName = keyof typeof paths;

export function SFIcon({ name, className = "size-4" }: { name: SFIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`shrink-0 ${className}`} aria-hidden focusable="false">
      {paths[name]}
    </svg>
  );
}
