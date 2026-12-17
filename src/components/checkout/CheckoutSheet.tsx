/* eslint-disable @next/next/no-img-element -- static export */
"use client";

import { m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SFIcon } from "@/components/ui/SFIcon";
import { CHECKOUT_EVENT, type CheckoutOpenEvent } from "@/lib/checkout";
import { spring } from "@/lib/motion";
import { openPolarCheckout } from "@/lib/polarCheckout";
import { licensePerks, links, product } from "@/lib/site";

/** Order summary in a macOS-style sheet. “Continue” hands over to Polar’s own payment overlay. */
export function CheckoutSheet({ firstTrigger }: { firstTrigger: HTMLElement }) {
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef(firstTrigger);
  const abandon = useRef<(() => void) | null>(null);
  const [busy, setBusy] = useState(false);
  // Changes on every opening, which replays the entrance.
  const [opening, setOpening] = useState(0);
  const still = useReducedMotion();

  useEffect(() => {
    const show = () => {
      ref.current?.removeAttribute("data-instant");
      if (!ref.current?.open) ref.current?.showModal();
    };
    const open = (event: Event) => {
      trigger.current = (event as CheckoutOpenEvent).detail.trigger;
      setOpening((count) => count + 1);
      show();
    };
    // Coming back from the hosted page with the Back button restores this page as it was left.
    const restored = (event: PageTransitionEvent) => {
      if (event.persisted) setBusy(false);
    };
    // The first press is what mounted this component (CheckoutLoader), so open right away.
    show();
    window.addEventListener(CHECKOUT_EVENT, open);
    window.addEventListener("pageshow", restored);
    return () => {
      window.removeEventListener(CHECKOUT_EVENT, open);
      window.removeEventListener("pageshow", restored);
    };
  }, []);

  const pay = () => {
    setBusy(true);
    abandon.current = openPolarCheckout(links.checkout, {
      onLoaded: () => {
        // Polar’s overlay is already drawn underneath: vanish at once, without a fade.
        ref.current?.setAttribute("data-instant", "");
        ref.current?.close();
      },
      onError: () => {
        // The browser is leaving for the hosted page, so the button keeps saying so.
      },
      onClose: () => trigger.current.focus(),
    });
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="checkout-title"
      onClick={(event) => event.target === ref.current && ref.current.close()}
      onClose={() => {
        abandon.current?.();
        abandon.current = null;
        setBusy(false);
      }}
      className="sheet fixed inset-x-0 top-0 mx-auto mt-4 mb-auto max-h-[calc(100dvh-2rem)] w-[min(420px,calc(100vw-2rem))] overflow-visible bg-transparent p-0 text-ink md:mt-20 md:max-h-[calc(100dvh-6rem)]"
    >
      <m.div
        key={opening}
        initial={still ? false : { y: -48, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={spring.panel}
        className="glass-thick max-h-[inherit] overflow-y-auto overscroll-contain rounded-card p-6"
      >
        <div className="text-center">
          <img src="/brand/icon-192.png" alt="" width={64} height={64} className="mx-auto size-16" />
          <h2 id="checkout-title" className="mt-3 text-lead font-semibold">{product.name}</h2>
          <p className="text-callout text-ink/70">{product.licenseName}</p>
        </div>

        <dl className="mt-5 flex items-baseline justify-between rounded-control bg-canvas/70 px-3 py-2.5 text-callout shadow-hairline">
          <dt>{product.licenseName}</dt>
          <dd className="font-semibold tabular-nums">{product.price.label}</dd>
        </dl>
        <p className="mt-2 px-3 text-caption text-ink/70">Taxes calculated at checkout by {product.paymentProvider}</p>

        <ul className="mt-4 space-y-2 px-3 text-callout">
          {licensePerks.map((perk) => (
            <li key={perk} className="flex items-start gap-2">
              <SFIcon name="checkmark" className="mt-0.5 size-4 text-ok" />
              {perk}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={pay}
          disabled={busy}
          aria-busy={busy}
          className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-pill bg-accent text-callout font-medium text-white transition-[background-color,transform] hover:bg-accent-hover active:scale-[0.98] disabled:cursor-wait"
        >
          {busy && <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
          {busy ? "Opening secure checkout…" : "Continue to secure payment"}
        </button>
        <p role="status" className="sr-only">{busy ? "Opening secure checkout" : ""}</p>

        <p className="mt-3 flex items-start justify-center gap-1.5 text-caption text-ink/70">
          <SFIcon name="lock.fill" className="mt-px size-3.5" />
          <span>Payments by {product.paymentProvider} (Merchant of Record). Card details never touch our site.</span>
        </p>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="mx-auto mt-2 block h-9 cursor-pointer px-4 text-callout font-medium text-accent hover:underline"
        >
          Cancel
        </button>
      </m.div>
    </dialog>
  );
}
