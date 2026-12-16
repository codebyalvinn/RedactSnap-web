/* eslint-disable @next/next/no-img-element -- static export */
"use client";

import { useEffect, useRef, useState } from "react";
import { SFIcon } from "@/components/ui/SFIcon";
import { CHECKOUT_EVENT, loadPolarEmbed } from "@/lib/checkout";
import { links, product } from "@/lib/site";

const trust = [
  { icon: "lock.fill", title: "Card details never touch this site", body: `You pay on ${product.paymentProvider}’s secure page, opened on top of this one.` },
  { icon: "checkmark.shield", title: `${product.paymentProvider} is the seller of record`, body: "As Merchant of Record it handles the payment and your receipt." },
  { icon: "person.slash", title: "No account needed", body: "You get a license key and paste it into the app." },
] as const;

const perks = [
  "One-time purchase, no subscription",
  `Use on up to ${product.maxMacs} Macs`,
  product.updates,
  `Try ${product.trialRedactions} redactions free first`,
];

/** Soft blue light bars rising from the bottom of the dark panel. Transform only. */
function Glow() {
  const bars = [
    { left: "4%", w: "17%", h: "46%", d: "0s" },
    { left: "22%", w: "15%", h: "62%", d: "-1.2s" },
    { left: "38%", w: "19%", h: "38%", d: "-2.4s" },
    { left: "58%", w: "16%", h: "54%", d: "-0.6s" },
    { left: "75%", w: "21%", h: "42%", d: "-1.8s" },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 overflow-hidden">
      {bars.map((bar) => (
        <span
          key={bar.left}
          className="glow-bar absolute bottom-[-12%] origin-bottom rounded-t-full bg-linear-to-t from-[#cfe3ff] via-[#5b9bf0] to-[#3c85e2]/0 blur-xl"
          style={{ left: bar.left, width: bar.w, height: bar.h, animationDelay: bar.d }}
        />
      ))}
    </div>
  );
}

/** Pre-payment sheet: a horizontal split card, then hand-off to Polar’s embedded checkout. */
export function CheckoutDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [starting, setStarting] = useState(false);
  const [failed, setFailed] = useState(false);
  const receiptRef = useRef<HTMLDialogElement>(null);
  const [paidAt, setPaidAt] = useState<Date | null>(null);

  useEffect(() => {
    const open = () => {
      setFailed(false);
      setPaidAt(null);
      ref.current?.showModal();
    };
    // The first press is what mounted this component (CheckoutLoader), so open right away.
    ref.current?.showModal();
    window.addEventListener(CHECKOUT_EVENT, open);
    return () => window.removeEventListener(CHECKOUT_EVENT, open);
  }, []);

  const close = () => ref.current?.close();

  const pay = async () => {
    setStarting(true);
    setFailed(false);
    try {
      const { EmbedCheckout } = await loadPolarEmbed();
      // Polar draws its own overlay, spinner and success screen (with the license key). A modal
      // <dialog> sits in the top layer above it, so step aside first.
      close();
      const checkout = await EmbedCheckout.create(links.checkout, { theme: "light" });
      checkout.addEventListener("close", () => setStarting(false));
      // Polar keeps its own confirmation (with the license key) underneath; our receipt sits on top
      // of it in the top layer, and closing the receipt reveals the key.
      checkout.addEventListener("success", () => {
        setPaidAt(new Date());
        receiptRef.current?.showModal();
      });
    } catch {
      // Embed blocked or offline: the hosted checkout page works the same way.
      setFailed(true);
      if (!ref.current?.open) ref.current?.showModal();
      window.open(links.checkout, "_blank", "noopener");
    }
    setStarting(false);
  };

  const closeReceipt = () => receiptRef.current?.close();
  const when = paidAt
    ? `${paidAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · ${paidAt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`
    : "";

  return (
    <>
    <dialog
      ref={ref}
      aria-labelledby="checkout-title"
      onClick={(event) => event.target === ref.current && close()}
      className="sheet fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[min(58rem,calc(100vw-1rem))] overflow-y-auto rounded-[28px] bg-canvas p-2 text-ink shadow-popover backdrop:bg-[#0b1220]/50 backdrop:backdrop-blur-sm md:p-3"
    >
      <div className="grid gap-2 md:grid-cols-[0.95fr_1.1fr] md:gap-3">
        <section className="relative isolate flex min-h-40 flex-col overflow-hidden rounded-[22px] bg-[#0b1220] p-6 text-white md:min-h-[32rem] md:p-8">
          <p className="text-callout font-semibold text-white/60">{product.name}</p>
          <h2 id="checkout-title" className="mt-2 max-w-[14ch] text-[1.6rem] leading-[1.1] font-semibold tracking-tight md:text-[2.1rem]">
            Share screenshots. Not secrets.
          </h2>
          <p className="mt-3 hidden max-w-[28ch] text-callout text-white/60 md:block">
            One license, yours for good. Works offline once activated and keeps every screenshot on your Mac.
          </p>
          <Glow />
        </section>

        <section className="flex flex-col p-4 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <img src="/brand/icon-192.png" alt="" width={44} height={44} className="size-11" />
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-mt-1 -mr-1 grid size-9 cursor-pointer place-items-center rounded-full bg-surface-2 text-ink-2 transition-colors hover:text-ink"
            >
              <span aria-hidden className="text-lead leading-none">×</span>
            </button>
          </div>

          <h3 className="mt-4 text-title">Lifetime License</h3>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="text-headline">{product.price.label}</span>
            <span className="text-callout text-ink-2">{product.price.currency}, {product.price.note}</span>
          </p>

          <ul className="mt-4 grid gap-x-4 gap-y-2 border-y border-hairline py-4 text-callout sm:grid-cols-2">
            {perks.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <SFIcon name="checkmark" className="mt-0.5 size-4 shrink-0 text-ok" />
                {item}
              </li>
            ))}
          </ul>

          <ul className="mt-4 space-y-3">
            {trust.map((item) => (
              <li key={item.title} className="flex gap-3">
                <SFIcon name={item.icon} className="mt-0.5 size-[18px] shrink-0 text-accent" />
                <p className="text-callout text-ink-2">
                  <span className="font-semibold text-ink">{item.title}.</span> {item.body}
                </p>
              </li>
            ))}
          </ul>

          <div className="sticky bottom-0 -mx-4 mt-4 bg-canvas px-4 pt-2 pb-1 md:static md:mx-0 md:mt-6 md:p-0">
          <button
            type="button"
            onClick={pay}
            disabled={starting}
            className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-control bg-accent text-body font-medium text-white shadow-[0_1px_0_rgb(255_255_255/0.25)_inset] transition-[background-color,transform] hover:bg-accent-hover active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
          >
            {starting ? (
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
          </div>
        </section>
      </div>
    </dialog>

    <dialog
      ref={receiptRef}
      aria-labelledby="receipt-title"
      onClick={(event) => event.target === receiptRef.current && closeReceipt()}
      className="sheet fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[min(26rem,calc(100vw-1rem))] overflow-visible bg-transparent p-0 text-ink backdrop:bg-[#0b1220]/55 backdrop:backdrop-blur-sm"
    >
      <div className="ticket-shadow max-h-[calc(100dvh-1rem)] overflow-y-auto overscroll-contain">
        <div className="ticket-top rounded-t-[26px] bg-canvas px-7 pt-8 pb-7 text-center">
          <span className="ticket-pop mx-auto grid size-16 place-items-center rounded-full bg-ok/12">
            <SFIcon name="checkmark" className="size-8 text-ok" />
          </span>
          <h2 id="receipt-title" className="ticket-rise mt-4 text-title">Thank you!</h2>
          <p className="ticket-rise mt-1 text-callout text-ink-2" style={{ animationDelay: "80ms" }}>
            Your payment went through and your license is ready.
          </p>
        </div>
        <div className="ticket-scallop">
          <div className="ticket-bottom relative bg-canvas px-7 pt-7 pb-9">
            <span aria-hidden className="absolute inset-x-7 top-0 border-t-2 border-dashed border-hairline-strong" />
            <dl className="ticket-rise grid grid-cols-[1fr_auto] gap-x-4 gap-y-5" style={{ animationDelay: "160ms" }}>
              <div>
                <dt className="text-caption font-medium tracking-wide text-ink-2 uppercase">Order</dt>
                <dd className="mt-1 text-body font-semibold">Lifetime License</dd>
              </div>
              <div className="text-right">
                <dt className="text-caption font-medium tracking-wide text-ink-2 uppercase">Amount</dt>
                <dd className="mt-1 text-body font-semibold">{product.price.currency === "USD" ? `$${product.price.amount.toFixed(2)}` : product.price.label}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-caption font-medium tracking-wide text-ink-2 uppercase">Date &amp; time</dt>
                <dd className="mt-1 text-body font-semibold">{when}</dd>
              </div>
            </dl>
            <div className="ticket-rise mt-5 flex items-center gap-3 rounded-hud bg-surface-2 px-4 py-3" style={{ animationDelay: "240ms" }}>
              <SFIcon name="lock.fill" className="size-5 shrink-0 text-accent" />
              <div>
                <p className="text-callout font-semibold">Paid securely</p>
                <p className="text-caption text-ink-2">Processed by {product.paymentProvider}, Merchant of Record</p>
              </div>
            </div>
            <div className="ticket-rise mt-3 flex items-start gap-3 rounded-hud border border-dashed border-hairline-strong px-4 py-3" style={{ animationDelay: "320ms" }}>
              <SFIcon name="checkmark.shield" className="mt-0.5 size-5 shrink-0 text-ok" />
              <p className="text-callout text-ink-2">
                <span className="font-semibold text-ink">Your license key</span> is on the next screen. Copy it, then
                click the menu bar icon and choose <span className="font-semibold text-ink">{product.licenseMenuPath}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={closeReceipt}
              className="ticket-rise mt-5 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-control bg-accent text-body font-medium text-white transition-[background-color,transform] hover:bg-accent-hover active:scale-[0.98]"
              style={{ animationDelay: "400ms" }}
            >
              Show my license key
            </button>
          </div>
        </div>
      </div>
    </dialog>
    </>
  );
}
