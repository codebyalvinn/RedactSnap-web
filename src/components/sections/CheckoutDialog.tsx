"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SFIcon } from "@/components/ui/SFIcon";
import { CHECKOUT_EVENT, embedUrl } from "@/lib/checkout";
import { available, links, product } from "@/lib/site";

const steps = [
  { title: "Pay securely", body: `${product.paymentProvider} handles the payment as Merchant of Record.` },
  { title: "Get your license key", body: "Issued as soon as the payment goes through." },
  { title: "Paste it in the app", body: "Menu bar icon, then Enter License Key…" },
];

/** Payment sheet: order summary on the left, the embedded Polar checkout on the right. */
export function CheckoutDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const open = () => {
      if (available.checkout) setSrc((current) => current ?? embedUrl(links.checkout, window.location.origin));
      setLoaded(false);
      ref.current?.showModal();
    };
    window.addEventListener(CHECKOUT_EVENT, open);
    return () => window.removeEventListener(CHECKOUT_EVENT, open);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="checkout-title"
      onClick={(event) => event.target === ref.current && close()}
      className="sheet fixed inset-0 m-auto h-[min(40rem,calc(100dvh-1.5rem))] w-[min(60rem,calc(100vw-1.5rem))] overflow-hidden rounded-window bg-canvas p-0 text-ink shadow-popover backdrop:bg-black/30 backdrop:backdrop-blur-sm"
    >
      <div className="grid h-full md:grid-cols-[1fr_1.25fr]">
        <aside className="hidden flex-col bg-surface-2 p-8 md:flex">
          <p className="text-callout font-semibold text-ink-2">{product.name}</p>
          <h2 id="checkout-title" className="mt-1 text-title">
            Lifetime License
          </h2>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="text-display">{product.price.label}</span>
            <span className="text-body text-ink-2">
              {product.price.currency}, {product.price.note}
            </span>
          </p>
          <ol className="mt-8 space-y-5">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-caption font-semibold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="text-callout font-semibold">{step.title}</p>
                  <p className="text-callout text-ink-2">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className="mt-auto space-y-2 pt-8 text-callout text-ink-2">
            <li className="flex items-center gap-2">
              <SFIcon name="checkmark" className="size-4 text-ok" />
              Use on up to {product.maxMacs} Macs
            </li>
            <li className="flex items-center gap-2">
              <SFIcon name="checkmark" className="size-4 text-ok" />
              {product.updates}
            </li>
            <li className="flex items-center gap-2">
              <SFIcon name="lock.fill" className="size-4 text-ok" />
              Card details go to {product.paymentProvider}, never to us
            </li>
          </ul>
        </aside>

        <div className="relative flex min-h-0 flex-col">
          <button
            type="button"
            onClick={close}
            aria-label="Close checkout"
            className="absolute top-3 right-3 z-10 grid size-9 cursor-pointer place-items-center rounded-full bg-surface-2 text-ink-2 transition-colors hover:text-ink"
          >
            <span aria-hidden className="text-lead leading-none">×</span>
          </button>
          {src ? (
            <>
              {!loaded && (
                <div role="status" className="absolute inset-0 grid place-items-center text-callout text-ink-2">
                  <span className="flex items-center gap-3">
                    <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-hairline-strong border-t-accent" />
                    Loading secure checkout…
                  </span>
                </div>
              )}
              <iframe
                title={`${product.name} checkout`}
                src={src}
                onLoad={() => setLoaded(true)}
                allow="payment"
                className={`h-full w-full border-0 transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
              />
            </>
          ) : (
            <div className="grid h-full place-items-center p-8 text-center">
              <div className="max-w-xs">
                <SFIcon name="lock.fill" className="mx-auto size-8 text-accent" />
                <h3 className="mt-4 text-lead font-semibold">Checkout isn’t open yet</h3>
                <p className="mt-2 text-body text-ink-2">
                  Payments by {product.paymentProvider} will appear here. Try the free trial in the meantime.
                </p>
                <Button href={links.download} className="mt-6" onClick={close}>
                  Download Free Trial
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
