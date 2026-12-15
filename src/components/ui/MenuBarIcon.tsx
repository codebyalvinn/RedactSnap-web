import { product } from "@/lib/site";

/** The real menu bar template icon, drawn as a mask so it takes the surrounding text colour. */
export function MenuBarIcon({ className = "size-[18px]" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block bg-current ${className}`}
      style={{
        maskImage: `url(${product.menuBarIcon})`,
        WebkitMaskImage: `url(${product.menuBarIcon})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
