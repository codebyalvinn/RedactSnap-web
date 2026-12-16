import { Kbd } from "@/components/ui/Kbd";
import { Section } from "@/components/ui/Section";
import { SFIcon, type SFIconName } from "@/components/ui/SFIcon";
import { history, product } from "@/lib/site";

// Every statement here traces to "Arsitektur privasi" in the app README. Do not add claims.
const cards: { icon: SFIconName; title: string; body: string; wide?: boolean }[] = [
  {
    icon: "network.slash",
    title: "0 network requests during capture",
    body: "There is no server and no cloud model. The only request the app ever makes is license activation, when you press Activate. It sends your license key and your Mac’s name, and nothing after that.",
    wide: true,
  },
  { icon: "person.slash", title: "No account. No analytics.", body: "No analytics SDK, no third-party crash reporter, no phoning home." },
  { icon: "checkmark.shield", title: "Hardened Runtime, no entitlements", body: "The app runs with Apple’s Hardened Runtime and asks for no special entitlements. It isn’t notarized, so macOS asks you to confirm the first launch." },
  { icon: "lock.fill", title: "Only Screen Recording permission", body: "No Accessibility access, no Full Disk Access, no incoming network connections." },
  { icon: "rectangle.dashed", title: "Local history, encrypted", body: `Snap Shelf keeps redacted results only, encrypted with ${history.encryption} and a key in your Mac’s Keychain. They delete themselves after ${history.defaultRetention} unless you change it, and you can turn history off. The original is never written to disk.` },
];

export function PrivacyBento() {
  return (
    <Section id="privacy-facts" tone="surface">
      <h2 className="max-w-[34ch] text-title">What that means in practice.</h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <li key={card.title} className={`rounded-card bg-surface-2 p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card ${card.wide ? "md:col-span-2" : ""}`}>
            <SFIcon name={card.icon} className="size-7 text-accent" />
            <h3 className="mt-4 text-lead font-semibold">{card.title}</h3>
            <p className="mt-2 max-w-[60ch] text-body text-ink-2">{card.body}</p>
          </li>
        ))}
        <li className="rounded-card bg-surface-2 p-6 md:col-span-3">
          <h3 className="text-lead font-semibold">Don’t take our word for it</h3>
          <p className="mt-2 max-w-[60ch] text-body text-ink-2">
            Watch it with Little Snitch or LuLu, or run this in Terminal while you press <Kbd />. Traffic appears
            only when you activate.
          </p>
          <code className="mt-4 inline-block rounded-control bg-canvas px-3 py-2 font-mono text-callout shadow-hairline">
            nettop -p {product.name}
          </code>
        </li>
      </ul>
    </Section>
  );
}
