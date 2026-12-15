"use client";

import { useEffect, useRef, useState } from "react";
import { SFIcon } from "@/components/ui/SFIcon";
import { CHECKOUT_EVENT, loadPolarEmbed } from "@/lib/checkout";
import { links, product } from "@/lib/site";

type Phase = "review" | "starting" | "paid";

const trust = [
  { icon: "lock.fill", title: "Card details never touch this site", body: `You pay on ${product.paymentProvider}’s own secure page, opened on top of this one.` },
  { icon: "checkmark.shield", title: `${product.paymentProvider} is the seller of record`, body: "As Merchant of Record it handles the payment and your receipt." },
  { icon: "person.slash", title: "No account needed", body: `${product.name} has no sign-in. You get a license key and paste it in.` },
] as const;

const steps = ["Pay securely", "Receive your license key", "Paste it in the app"];

/** Pre-payment sheet: what you get, why it is safe, then hand-off to Polar’s embedded checkout. */
export function CheckoutDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [phase, setPhase] = useState<Phase>("review");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const open = () => {
      setPhase((current) => (current === "paid" ? "paid" : "review"));
      setFailed(false);
      ref.current?.showModal();
    };
    window.addEventListener(CHECKOUT_EVENT, open);
    return () => window.removeEventListener(CHECKOUT_EVENT, open);
  }, []);

  const close = () => ref.current?.close();

  const pay = async () => {
    setPhase("starting");
    setFailed(false);
    try {
      const { EmbedCheckout } = await loadPolarEmbed();
      // Polar draws its own overlay (with its own spinner). A modal <dialog> sits in the top layer
      // above it, so step aside first.
      close();
      const checkout = await EmbedCheckout.create(links.checkout, { theme: "light" });
      checkout.addEventListener("success", () => {
        setPhase("paid");
        ref.current?.showModal();
      });
      checkout.addEventListener("close", () => setPhase((p) => (p === "paid" ? p : "review")));
    } catch {
      // Embed blocked or offline: the hosted checkout page works the same way.
      setFailed(true);
      setPhase("review");
      if (!ref.current?.open) ref.current?.showModal();
      window.open(links.checkout, "_blank", "noopener");
    }
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="checkout-title"
      onClick={(event) => event.target === ref.current && close()}
      className="sheet fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[min(56rem,calc(100vw-1.5rem))] overflow-y-auto rounded-window bg-canvas p-0 text-ink shadow-popover backdrop:bg-black/30 backdrop:backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute top-3 right-3 z-10 grid size-9 cursor-pointer place-items-center rounded-full bg-surface-2 text-ink-2 transition-colors hover:text-ink"
      >
        <span aria-hidden className="text-lead leading-none">×</span>
      </button>

      {phase === "paid" ? (
        <div className="px-8 py-14 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-ok/15">
            <SFIcon name="checkmark" className="size-7 text-ok" />
          </span>
          <h2 id="checkout-title" className="mt-5 text-title">Thank you!</h2>
          <p className="mx-auto mt-3 max-w-[44ch] text-body text-ink-2">
            Your payment went through. Your license key arrives from {product.paymentProvider}. Open the menu bar icon,
            choose <strong className="text-ink">Enter License Key…</strong> and paste it.
          </p>
          <button type="button" onClick={close} className="mt-7 h-11 cursor-pointer rounded-pill bg-accent px-6 text-callout font-medium text-white hover:bg-accent-hover">
            Done
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-[1fr_1.1fr]">
          <section className="bg-surface-2 p-8">
            <p className="text-callout font-semibold text-ink-2">{product.name}</p>
            <h2 id="checkout-title" className="mt-1 text-title">Lifetime License</h2>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="text-display">{product.price.label}</span>
              <span className="text-body text-ink-2">{product.price.currency}, {product.price.note}</span>
            </p>
            <ul className="mt-6 space-y-3 text-callout">
              {[
                "One-time purchase, no subscription",
                `Use on up to ${product.maxMacs} Macs`,
                product.updates,
                `Try ${product.trialRedactions} redactions free before you pay`,
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <SFIcon name="checkmark" className="mt-0.5 size-4 shrink-0 text-ok" />
                  {item}
                </li>
              ))}
            </ul>
            <ol className="mt-8 flex flex-wrap gap-x-4 gap-y-1 text-caption text-ink-2">
              {steps.map((step, index) => (
                <li key={step}>
                  <span className="font-semibold text-ink">{index + 1}</span> {step}
                </li>
              ))}
            </ol>
          </section>

          <section className="flex flex-col p-8">
            <p className="flex items-center gap-2 text-callout font-semibold">
              <SFIcon name="lock.fill" className="size-4 text-ok" />
              Secure checkout
            </p>
            <ul className="mt-5 space-y-5">
              {trust.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <SFIcon name={item.icon} className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-callout font-semibold">{item.title}</p>
                    <p className="text-callout text-ink-2">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={pay}
              disabled={phase === "starting"}
              className="mt-8 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-pill bg-accent text-body font-medium text-white transition-[background-color,transform] hover:bg-accent-hover active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
            >
              {phase === "starting" ? (
                <>
                  <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Opening secure payment…
                </>
              ) : (
                <>
                  <SFIcon name="lock.fill" className="size-4" />
                  Continue to payment · {product.price.label}
                </>
              )}
            </button>
            <p role="status" className="mt-3 text-center text-caption text-ink-2">
              {failed
                ? "The embedded checkout couldn’t load, so we opened it in a new tab instead."
                : `Payments are processed by ${product.paymentProvider}, the Merchant of Record.`}
            </p>
          </section>
        </div>
      )}
    </dialog>
  );
}
