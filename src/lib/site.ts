// Single source of truth for product facts and outbound links.
// Facts mirror ../CLAUDE.md, ../README.md and ../docs/BLUEPRINT.md. Change them there first.

const env = (value: string | undefined, fallback: string) =>
  value && value.trim().length > 0 ? value.trim() : fallback;

export const links = {
  /** Polar.sh checkout link (public by design). Override with NEXT_PUBLIC_POLAR_CHECKOUT_URL. */
  checkout: env(
    process.env.NEXT_PUBLIC_POLAR_CHECKOUT_URL,
    "https://buy.polar.sh/polar_cl_AgbkQiPqhvQhOnAIZLP9HMbtBb8Iyq4sPjWVD1PF41r",
  ),
  /** Notarized DMG. Falls back to #download until the release exists. */
  download: env(process.env.NEXT_PUBLIC_DMG_DOWNLOAD_URL, "#download"),
  site: env(process.env.NEXT_PUBLIC_SITE_URL, "https://redactsnap.app"),
} as const;

/** False while a link is still the in-page fallback, so the page can say so instead of pretending. */
export const available = {
  checkout: !links.checkout.startsWith("#"),
  download: !links.download.startsWith("#"),
} as const;

export const product = {
  name: "RedactSnap",
  tagline: "Screenshots that are safe to share, in one shortcut.",
  shortcut: "⌘⇧X",
  shortcutKeys: ["⌘", "⇧", "X"],
  menuBarIcon: "/brand/menubar-template.svg",
  minMacOS: "macOS 13 Ventura",
  minMacOSShort: "macOS 13+",
  architectures: "Universal (Apple Silicon & Intel)",
  trialRedactions: 20,
  /** Final price, set by the owner on 2026-12-15 (was a $12 placeholder). Keep in sync with the Polar product. */
  price: { amount: 9.99, currency: "USD", label: "$9.99", note: "one-time" },
  maxMacs: 3,
  updates: "Free v1.x updates",
  paymentProvider: "Polar",
  copyrightYear: 2026,
  categories: [
    "Email addresses",
    "API keys & tokens",
    "Phone numbers",
    "Card numbers (Luhn-checked)",
    "IPv4 addresses",
  ],
  hudAutoDismissSeconds: 8,
  dragTargets: "Slack, Chrome, Discord, WhatsApp or Finder",
} as const;
