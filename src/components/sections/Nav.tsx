import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { links, product } from "@/lib/site";

const anchors = [
  { href: "#capture", label: "How it works" },
  { href: "#shelf", label: "Shelf" },
  { href: "#editor", label: "Editor" },
  { href: "#privacy", label: "Privacy" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="pointer-events-none sticky top-3 z-50 px-3">
      <nav aria-label="Main" className="glass pointer-events-auto nav-in mx-auto flex h-12 max-w-[1000px] items-center justify-between gap-4 rounded-[34px] pr-2 pl-5">
        <a href="#top" className="flex items-center gap-2 text-callout font-semibold">
          <Logo height={28} />
          <span className="sr-only">{product.name}</span>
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
