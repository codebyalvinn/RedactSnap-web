// Fake demo content only: example.com, sk_test_ prefix, 555 numbers, test card, documentation IPs.
// Never put anything that looks like a live credential here.

export const demoSecrets = {
  email: "jamie@example.com",
  apiKey: "sk_test_FAKE0000demo0000",
  phone: "+1 (555) 010-4477",
  card: "4111 1111 1111 1111",
  ip: "203.0.113.42",
} as const;

export type DemoLine = {
  id: string;
  prefix: string;
  text: string;
  /** Accessible name of the token. */
  label: string;
  /** Short category name shown next to a match. */
  chip?: string;
  /** True when auto-detection would blur it. Plain lines can still be blurred by hand. */
  detected: boolean;
};

export const demoLines: readonly DemoLine[] = [
  { id: "email", prefix: "owner: ", text: demoSecrets.email, label: "email address", chip: "Email", detected: true },
  { id: "apiKey", prefix: "key: ", text: demoSecrets.apiKey, label: "API key", chip: "API key", detected: true },
  { id: "phone", prefix: "phone: ", text: demoSecrets.phone, label: "phone number", chip: "Phone", detected: true },
  { id: "card", prefix: "card: ", text: demoSecrets.card, label: "card number", chip: "Card", detected: true },
  { id: "ip", prefix: "server: ", text: demoSecrets.ip, label: "IP address", chip: "IP address", detected: true },
  { id: "status", prefix: "", text: "deploy finished", label: "status line", detected: false },
];

export type Redactions = Record<string, boolean>;

export const initialRedactions: Redactions = Object.fromEntries(
  demoLines.map((line) => [line.id, line.detected]),
);

/** Selection rectangle on the demo stage, in percent of the stage. */
export const selection = { x0: 4, y0: 10, x1: 88, y1: 84 } as const;
/** Size shown in the W × H label when the drag completes, in points. */
export const selectionSize = { width: 540, height: 344 } as const;

export type HeroSecret = { id: string; text: string; label: string };

/** Hero dashboard. Eight secrets, blurred in this order while the visitor scrolls. */
export const heroFacts: readonly (HeroSecret & { title: string; wide?: boolean })[] = [
  { id: "key", title: "API key", text: demoSecrets.apiKey, label: "API key", wide: true },
  { id: "card", title: "Card", text: demoSecrets.card, label: "card number" },
  { id: "server", title: "Server", text: demoSecrets.ip, label: "IP address" },
];

export const heroCustomers: readonly { name: string; email: HeroSecret; phone?: HeroSecret }[] = [
  {
    name: "Jamie Doe",
    email: { id: "email-1", text: demoSecrets.email, label: "Jamie’s email" },
    phone: { id: "phone-1", text: demoSecrets.phone, label: "Jamie’s phone number" },
  },
  {
    name: "Robin Roe",
    email: { id: "email-2", text: "robin@example.com", label: "Robin’s email" },
    phone: { id: "phone-2", text: "+1 (555) 010-2290", label: "Robin’s phone number" },
  },
  { name: "Sam Poe", email: { id: "email-3", text: "sam@example.com", label: "Sam’s email" } },
];

export const heroSecretIds: readonly string[] = [
  ...heroFacts.map((fact) => fact.id),
  ...heroCustomers.flatMap((customer) => [customer.email.id, ...(customer.phone ? [customer.phone.id] : [])]),
];
