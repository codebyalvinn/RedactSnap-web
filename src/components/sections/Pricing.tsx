import { BuyButton } from "@/components/ui/BuyButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kbd } from "@/components/ui/Kbd";
import { Section } from "@/components/ui/Section";
import { SFIcon } from "@/components/ui/SFIcon";
import { available, product } from "@/lib/site";

const included = [
  `${product.trialRedactions} free redactions before you pay`,
  "One-time purchase, no subscription",
  `Use on up to ${product.maxMacs} Macs`,
  product.updates,
];

export function Pricing() {
  return (
    <Section id="pricing" className="flex flex-col items-center text-center">
      <Eyebrow>Pricing</Eyebrow>
      <h2 className="mt-2 text-title md:text-headline">Pay once. Keep it.</h2>
      <div className="reveal-me reveal-tilt mt-12 w-full max-w-sm rounded-card bg-canvas p-6 text-left sm:p-8 shadow-popover">
        <h3 className="text-callout font-semibold text-ink-2">Lifetime License</h3>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="text-headline sm:text-display">{product.price.label}</span>
          <span className="text-body text-ink-2">
            {product.price.currency}, {product.price.note}
          </span>
        </p>
        <ul className="mt-6 space-y-3 text-body">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <SFIcon name="checkmark" className="mt-1 size-4 text-accent" />
              {item}
            </li>
          ))}
        </ul>
        <BuyButton className="mt-8 w-full">Buy Lifetime License</BuyButton>
        <p className="mt-3 text-center text-caption text-ink-2">
          {available.checkout ? "" : "Checkout isn’t open yet. "}
          Payments by {product.paymentProvider} (Merchant of Record).
        </p>
      </div>
      <p className="mt-8 text-callout text-ink-2">
        Not sure yet? <a href="#download" className="font-semibold text-accent underline-offset-4 hover:underline">Download it</a> and press <Kbd />{". "}
        {product.trialRedactions} free redactions to try.
      </p>
    </Section>
  );
}
