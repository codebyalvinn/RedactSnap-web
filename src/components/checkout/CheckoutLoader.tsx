"use client";

import { useEffect, useState, type ComponentType } from "react";
import { CHECKOUT_EVENT, loadCheckoutSheet, type CheckoutOpenEvent } from "@/lib/checkout";

type Loaded = { Sheet: ComponentType<{ firstTrigger: HTMLElement }>; trigger: HTMLElement };

/** Mounts the checkout sheet the first time someone presses Buy, so its code stays out of the first load. */
export function CheckoutLoader() {
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    if (loaded) return;
    const open = (event: Event) => {
      const { trigger } = (event as CheckoutOpenEvent).detail;
      // If the code can’t load, the button still works as the plain link it is.
      loadCheckoutSheet().then(
        (Sheet) => setLoaded({ Sheet, trigger }),
        () => window.location.assign((trigger as HTMLAnchorElement).href),
      );
    };
    window.addEventListener(CHECKOUT_EVENT, open, { once: true });
    return () => window.removeEventListener(CHECKOUT_EVENT, open);
  }, [loaded]);

  return loaded && <loaded.Sheet firstTrigger={loaded.trigger} />;
}
