import { HeroShortcut } from "@/components/sections/story/HeroShortcut";
import { HeroStage } from "@/components/sections/story/HeroStage";
import { StoryScene } from "@/components/sections/story/StoryScene";
import { BuyButton } from "@/components/checkout/BuyButton";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { downloadEntry, product } from "@/lib/site";

/** The headline never starts hidden: it is the largest paint. Only the secondary parts ease in. */
export function Hero() {
  return (
    // Clipped sideways: the stage’s glow is wider than a phone. Clip, unlike hidden, keeps the pinning.
    <div className="-mt-12 overflow-x-clip">
      <StoryScene id="top" pin={1.6} className="pt-20 pb-16 text-center md:pt-24 story:pb-0">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center px-6">
          <div className="hero-ease">
            <Eyebrow>Menu bar app for {product.minMacOSShort}</Eyebrow>
          </div>
          <h1 className="mt-3 max-w-[34ch] text-balance text-headline md:text-display story:[@media(max-height:780px)]:text-headline">
            Share screenshots. Not secrets.
          </h1>
          <p className="mt-3 max-w-[60ch] text-balance text-body text-ink-2 md:text-lead story:[@media(max-height:780px)]:text-body">
            Select an area and {product.name} blurs emails, API keys, phone numbers, card numbers and IPs, then copies
            it. All on your Mac.
          </p>
          <div className="hero-ease mt-5 flex flex-col items-center gap-3 [animation-delay:60ms] sm:flex-row">
            <Button href={downloadEntry}>Download Free Trial · {product.minMacOSShort}</Button>
            <BuyButton variant="secondary">Buy Lifetime License</BuyButton>
            <HeroShortcut />
          </div>
          <div className="mt-8 w-full">
            <HeroStage />
          </div>
        </div>
      </StoryScene>
    </div>
  );
}
