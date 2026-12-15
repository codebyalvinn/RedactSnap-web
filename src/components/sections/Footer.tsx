/* eslint-disable @next/next/no-img-element -- static export */
import { Button } from "@/components/ui/Button";
import { available, links, product } from "@/lib/site";

export function Footer() {
  return (
    <footer>
      <div id="download" className="mx-auto flex max-w-[1120px] scroll-mt-12 flex-col items-center px-6 py-16 md:py-24 text-center">
        <img src="/brand/icon-512.png" alt="" width={64} height={64} className="size-16" />
        <h2 className="mt-4 text-title">Try it on your next screenshot.</h2>
        <p className="mt-3 text-body text-ink-2">
          {product.trialRedactions} free redactions. {product.minMacOSShort}. {product.architectures}.
        </p>
        {available.download ? (
          <Button href={links.download} className="mt-6">
            Download Free Trial · {product.minMacOSShort}
          </Button>
        ) : (
          <p className="mt-6 rounded-pill bg-surface-2 px-5 py-3 text-callout font-semibold">
            The download isn’t available yet.
          </p>
        )}
      </div>
      <div className="border-t border-hairline">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-6 py-8 text-caption text-ink-2 md:flex-row md:justify-between">
          <p>This website uses no analytics and no cookies. It contacts {product.paymentProvider} only when you start a payment.</p>
          <p>
            © {product.copyrightYear} {product.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
