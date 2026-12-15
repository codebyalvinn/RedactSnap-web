import { Button } from "@/components/ui/Button";
import { SFIcon } from "@/components/ui/SFIcon";
import { links, product } from "@/lib/site";

const anchors = [
  { href: "#demo", label: "Demo" },
  { href: "#detect", label: "Detection" },
  { href: "#privacy", label: "Privacy" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="glass-thin sticky top-0 z-50">
      <nav aria-label="Main" className="mx-auto flex h-12 max-w-[1120px] items-center justify-between gap-4 px-6">
        <a href="#top" className="flex items-center gap-2 text-callout font-semibold">
          <SFIcon name={product.menuBarSymbol} />
          {product.name}
        </a>
        <ul className="hidden items-center gap-8 text-caption text-ink-2 md:flex">
          {anchors.map((anchor) => (
            <li key={anchor.href}>
              <a className="py-2 hover:text-ink" href={anchor.href}>
                {anchor.label}
              </a>
            </li>
          ))}
        </ul>
        <Button size="sm" href={links.download}>
          Download
        </Button>
      </nav>
    </header>
  );
}
