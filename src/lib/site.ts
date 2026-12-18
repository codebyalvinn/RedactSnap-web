// Single source of truth for product facts and outbound links.
// Facts mirror ../RedactSnap/CLAUDE.md, ../RedactSnap/README.md and ../RedactSnap/docs/FEATURES.md. Change them there first.

const env = (value: string | undefined, fallback: string) =>
  value && value.trim().length > 0 ? value.trim() : fallback;

export const links = {
  /** Polar.sh checkout link (public by design). Override with NEXT_PUBLIC_POLAR_CHECKOUT_URL. */
  checkout: env(
    process.env.NEXT_PUBLIC_POLAR_CHECKOUT_URL,
    "https://buy.polar.sh/polar_cl_AgbkQiPqhvQhOnAIZLP9HMbtBb8Iyq4sPjWVD1PF41r",
  ),
  /** DMG of the current version (not notarized, see product.notarized). Update together with sha256 and product.version. */
  download: env(
    process.env.NEXT_PUBLIC_DMG_DOWNLOAD_URL,
    "https://github.com/codebyalvinn/RedactSnap/releases/download/v1.1.1/RedactSnap-1.1.1.dmg",
  ),
  site: env(process.env.NEXT_PUBLIC_SITE_URL, "https://redactsnap.getnimbus.cloud"),
  /** SHA-256 of that exact DMG. The page hides the row when this is empty. */
  sha256: env(process.env.NEXT_PUBLIC_DMG_SHA256, "9e01f48eec63808f00c6d9dab659511b3b5a878cd47403ce7a3ecac6b1202702"),
} as const;

/** False while a link is still the in-page fallback, so the page can say so instead of pretending. */
export const available = {
  checkout: !links.checkout.startsWith("#"),
  download: !links.download.startsWith("#"),
} as const;

export const product = {
  name: "RedactSnap",
  licenseName: "Lifetime License",
  version: "1.1.1",
  /** True only once `spctl` reports "source=Notarized Developer ID" for the published DMG. */
  notarized: false,
  tagline: "Screenshots that are safe to share, in one shortcut.",
  shortcut: "⌘⇧X",
  shortcutKeys: ["⌘", "⇧", "X"],
  recallShortcut: "⌥⌘X",
  recallShortcutKeys: ["⌥", "⌘", "X"],
  /** Where the license field lives in the app. */
  licenseMenuPath: "menu › Enter License Key…",
  menuBarIcon: "/brand/menubar-template.svg",
  minMacOS: "macOS 13 Ventura",
  minMacOSShort: "macOS 13+",
  architectures: "Universal (Apple Silicon & Intel)",
  trialRedactions: 20,
  /** Final price, set by the owner on 2026-12-15 (was a $12 placeholder). Keep in sync with the Polar product. */
  price: { amount: 9.99, currency: "USD", label: "$9.99", note: "one-time" },
  maxMacs: 3,
  /** Confirmed by the owner on 2026-12-16: the license never expires and covers every update. */
  updates: "Every future update included",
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

/** What the license includes. Shown on the pricing card and in the checkout sheet. */
export const licensePerks = [
  `${product.trialRedactions} free redactions before you pay`,
  "One-time purchase, no subscription",
  `Use on up to ${product.maxMacs} Macs`,
  product.updates,
] as const;

/**
 * Selection released → clipboard ready. Source: ../RedactSnap/docs/PERF-H6.md (2026-12-16): 10 runs each,
 * "light" = 4 matches, "dense" = 144 lines that all match.
 */
export const perf = {
  runs: 10,
  area: "1440 × 900 pt",
  machine: "MacBook Air with M1",
  typical: { median: "376 ms" },
  dense: { median: "1.6 seconds" },
} as const;

/** The macOS shortcut we compare with. Facts from Apple’s page only; never add speed claims. */
export const builtInScreenshot = {
  keys: ["⇧", "⌘", "4"],
  shortcut: "⇧⌘4",
  clipboardKey: "⌃",
  source: "https://support.apple.com/102646",
} as const;

export const editorTools = {
  keys: ["E"],
  body: "Press E on a snap in the shelf or the Recall HUD, or use the Edit button. Everything can be undone.",
  tools: [
    { name: "Crop", body: "Cut away what nobody needs to see." },
    { name: "Blur, Pixelate, Solid Bar", body: "Draw a box over anything detection missed." },
    { name: "Privacy pen", body: "Paint over shapes a box can’t follow." },
    { name: "Redact text", body: "Select recognized words to cover them." },
    { name: "Copy text", body: "Copy the text in the image. Redacted words are left out." },
    { name: "Annotate", body: "Pen, marker, arrow, outline box and highlight in five colors." },
    { name: "Color picker", body: "Copy any pixel as HEX or RGB." },
    { name: "Zoom", body: "From fit to 800% for small details." },
  ],
} as const;

/** Local history, from the app's SnapHistory and SnapRetention. */
export const history = {
  encryption: "AES-256-GCM",
  defaultRetention: "1 hour",
} as const;

/**
 * Opening a build that is not notarized. Steps 1–3 were checked on macOS 26.2 with ad-hoc signed and
 * development-signed test apps (same wording); step 4 comes from Apple's guide. Do not add wording for versions nobody has checked.
 */
export const firstLaunch = {
  testedOn: "macOS 26.2",
  appleGuide: "https://support.apple.com/guide/mac-help/open-a-mac-app-from-an-unknown-developer-mh40616/mac",
  steps: [
    `Drag ${product.name} to Applications and double-click it. macOS says “${product.name}” Not Opened. Click Done.`,
    "Open System Settings › Privacy & Security and scroll down to Security.",
    `Next to “${product.name}” was blocked to protect your Mac, click Open Anyway. The button stays for about an hour after you try to open the app.`,
    "Confirm, and enter your Mac password if asked.",
  ],
} as const;

/** What happens to a capture, in order. Source: "Arsitektur privasi" in the app README. */
export const pipeline = [
  { name: product.shortcut, note: "You pick the area" },
  { name: "ScreenCaptureKit", note: "Only that area" },
  { name: "Vision OCR", note: "On your Mac" },
  { name: "Regex + Luhn", note: "In memory" },
  { name: "Core Image blur", note: "Local GPU" },
  { name: "Clipboard", note: "Ready to paste" },
] as const;

/**
 * Where Download buttons outside the Download section lead. While macOS blocks the first launch, they go to
 * the section first, so nobody gets the DMG without seeing how to open it.
 */
export const downloadEntry = product.notarized ? links.download : "#download";
