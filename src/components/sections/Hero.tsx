import { HeroMiniPreview } from "@/components/mockups/HeroMiniPreview";
import { BuyButton } from "@/components/ui/BuyButton";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kbd } from "@/components/ui/Kbd";
import { links, product } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="overflow-hidden pt-6 pb-16 text-center md:pt-12 md:pb-24">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center px-6">
        <Eyebrow>Menu bar app for {product.minMacOSShort}</Eyebrow>
        <h1 className="mt-3 max-w-[34ch] text-headline md:text-display">Share screenshots. Not secrets.</h1>
        <p className="mt-3 max-w-[60ch] text-body text-ink-2 md:mt-4 md:text-lead">
          Press <Kbd />, select an area, and {product.name} blurs emails, API keys, phone numbers, card
          numbers and IPs, then copies it. All on your Mac.
        </p>
        <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row md:mt-8">
          <Button href={links.download}>Download Free Trial · {product.minMacOSShort}</Button>
          <BuyButton variant="secondary">Buy Lifetime License</BuyButton>
        </div>
        <div className="mt-6 w-full md:mt-10">
          <HeroMiniPreview />
        </div>
      </div>
    </section>
  );
}
