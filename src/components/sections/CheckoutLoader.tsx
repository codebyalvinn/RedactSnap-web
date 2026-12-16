"use client";

import { useEffect, useState, type ComponentType } from "react";
import { CHECKOUT_EVENT, loadCheckoutDialog } from "@/lib/checkout";

/** Mounts the checkout sheet the first time someone presses Buy, so its code stays out of the first load. */
export function CheckoutLoader() {
  const [Dialog, setDialog] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (Dialog) return;
    const open = () => loadCheckoutDialog().then((component) => setDialog(() => component));
    window.addEventListener(CHECKOUT_EVENT, open, { once: true });
    return () => window.removeEventListener(CHECKOUT_EVENT, open);
  }, [Dialog]);

  return Dialog && <Dialog />;
}
