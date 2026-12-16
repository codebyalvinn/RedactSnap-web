"use client";

import { Button } from "@/components/ui/Button";
import { loadCheckoutDialog, openCheckout } from "@/lib/checkout";
import { links } from "@/lib/site";

type BuyButtonProps = Omit<React.ComponentProps<typeof Button>, "href" | "onClick">;

/**
 * Opens the checkout sheet. The href stays a real link, so middle-click, copy-link and no-JS
 * visitors still reach the hosted Polar checkout. While no checkout URL exists the sheet says so.
 */
export function BuyButton(props: BuyButtonProps) {
  return (
    <Button
      {...props}
      href={links.checkout}
      onPointerEnter={loadCheckoutDialog}
      onFocus={loadCheckoutDialog}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        openCheckout();
      }}
    />
  );
}
