import type { Metadata } from "next";
import Link from "next/link";
import { OrderReference } from "@/components/checkout/OrderReference";
import { Footer } from "@/components/sections/Footer";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { available, links, product } from "@/lib/site";

export const metadata: Metadata = {
  title: `Thank you · ${product.name}`,
  description: `How to activate your ${product.name} license.`,
  alternates: { canonical: "/thanks/" },
  robots: { index: false, follow: false },
};

const steps = [
  `Open the email from ${product.paymentProvider}.`,
  "Copy your license key.",
  `Click the ${product.name} icon in the menu bar, choose ${product.licenseMenuPath}, paste the key and click Activate.`,
];

/** Where Polar sends the buyer after payment (Success URL of the checkout link). */
export default function Thanks() {
  return (
    <div className="flex min-h-dvh flex-col">
      <AmbientBackground />
      <header className="flex justify-center px-6 pt-8">
        <Link href="/" aria-label={`${product.name} home`}>
          <Logo height={28} />
        </Link>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12">
        <div className="glass w-full max-w-[460px] rounded-hud p-6 sm:p-8">
          <h1 className="flex items-center justify-center gap-2 text-body font-semibold">
            <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-ok" />
            License sent · Check your email ✓
          </h1>
          <ol className="mt-6 space-y-4 text-callout">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-caption font-semibold text-white">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
          <Button href={available.download ? links.download : `/${links.download}`} className="mt-8 w-full">
            Download {product.name}
          </Button>
          <p className="mt-4 text-center text-callout">
            <Link href="/" className="font-semibold text-accent underline-offset-4 hover:underline">Back to site</Link>
          </p>
          <div className="text-center"><OrderReference /></div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
