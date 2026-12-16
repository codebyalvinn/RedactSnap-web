export const CHECKOUT_EVENT = "redactsnap:open-checkout";

/** Shared import of the sheet. Buttons call it on hover or focus, so a click rarely waits. */
export const loadCheckoutDialog = () =>
  import("@/components/sections/CheckoutDialog").then((mod) => mod.CheckoutDialog);

/** Opens the checkout sheet from anywhere on the page. */
export function openCheckout() {
  window.dispatchEvent(new Event(CHECKOUT_EVENT));
}

// Official Polar embed, pinned. It is loaded only when a visitor starts paying, never on page load.
const EMBED_SRC = "https://cdn.jsdelivr.net/npm/@polar-sh/checkout@0.1/dist/embed.global.js";

type PolarCheckout = {
  addEventListener: (type: "loaded" | "close" | "confirmed" | "success", listener: (event: Event) => void) => void;
  close: () => void;
};
type PolarGlobal = {
  EmbedCheckout: { create: (url: string, options?: { theme?: "light" | "dark"; onLoaded?: () => void }) => Promise<PolarCheckout> };
};
declare global {
  interface Window {
    Polar?: PolarGlobal;
  }
}

let loading: Promise<PolarGlobal> | null = null;

export function loadPolarEmbed(): Promise<PolarGlobal> {
  if (window.Polar) return Promise.resolve(window.Polar);
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = EMBED_SRC;
    script.async = true;
    script.onload = () => (window.Polar ? resolve(window.Polar) : reject(new Error("Polar embed missing")));
    script.onerror = () => {
      loading = null;
      reject(new Error("Polar embed failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

export type { PolarCheckout };
