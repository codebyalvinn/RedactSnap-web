export const CHECKOUT_EVENT = "redactsnap:open-checkout";

/** The button that opened the sheet, so focus can go back to it once Polar closes. */
export type CheckoutOpenEvent = CustomEvent<{ trigger: HTMLElement }>;

/** Shared import of the sheet. Buttons call it on hover or focus, so a click rarely waits. */
export const loadCheckoutSheet = () =>
  import("@/components/checkout/CheckoutSheet").then((mod) => mod.CheckoutSheet);

/** Opens the checkout sheet from anywhere on the page. */
export function openCheckout(trigger: HTMLElement) {
  window.dispatchEvent(new CustomEvent(CHECKOUT_EVENT, { detail: { trigger } }));
}

/** The hosted checkout in the light theme, keeping any query the link already has. */
export function withTheme(url: string) {
  if (url.startsWith("#")) return url;
  const themed = new URL(url);
  themed.searchParams.set("theme", "light");
  return themed.toString();
}
