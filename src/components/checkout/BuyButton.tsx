"use client";

import { Button } from "@/components/ui/Button";
import { loadCheckoutSheet, openCheckout, withTheme } from "@/lib/checkout";
import { available, links } from "@/lib/site";

type BuyButtonProps = Omit<React.ComponentProps<typeof Button>, "href" | "onClick">;

/**
 * Opens the checkout sheet. The href stays a real link, so middle-click, copy-link and no-JS visitors
 * still reach the hosted Polar checkout. While no checkout URL exists it is a plain anchor to Pricing.
 */
export function BuyButton(props: BuyButtonProps) {
  if (!available.checkout) return <Button {...props} href={links.checkout} />;
  return (
    <Button
      {...props}
      href={withTheme(links.checkout)}
      onPointerEnter={loadCheckoutSheet}
      onFocus={loadCheckoutSheet}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        openCheckout(event.currentTarget);
      }}
    />
  );
}
