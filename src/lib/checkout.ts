export const CHECKOUT_EVENT = "redactsnap:open-checkout";

/** Opens the checkout sheet from anywhere on the page. */
export function openCheckout() {
  window.dispatchEvent(new Event(CHECKOUT_EVENT));
}

/** Polar's embed mode: same hosted checkout, rendered without its page chrome. */
export function embedUrl(checkout: string, origin: string) {
  const url = new URL(checkout);
  url.searchParams.set("embed", "true");
  url.searchParams.set("embed_origin", origin);
  return url.toString();
}
