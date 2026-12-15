/* eslint-disable @next/next/no-img-element -- static export, SVG asset */
type LogoProps = { className?: string; dark?: boolean; height?: number };

/** RedactSnap horizontal logo (457:120). Use `dark` on dark backgrounds. */
export function Logo({ className = "", dark = false, height = 28 }: LogoProps) {
  return (
    <img
      src={dark ? "/brand/logo-horizontal-dark.svg" : "/brand/logo-horizontal.svg"}
      alt="RedactSnap"
      width={Math.round((height * 457) / 120)}
      height={height}
      className={className}
    />
  );
}
