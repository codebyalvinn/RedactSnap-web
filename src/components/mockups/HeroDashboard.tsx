import { RedactBox } from "@/components/mockups/RedactBox";
import { heroCustomers, heroFacts, type HeroSecret } from "@/lib/demo-data";

type HeroDashboardProps = {
  isRedacted: (id: string) => boolean;
  onToggle: (id: string) => void;
};

/** Fake admin dashboard: the kind of window people screenshot without thinking. */
export function HeroDashboard({ isRedacted, onToggle }: HeroDashboardProps) {
  const box = (secret: HeroSecret) => (
    <RedactBox text={secret.text} label={secret.label} redacted={isRedacted(secret.id)} onToggle={() => onToggle(secret.id)} />
  );
  return (
    <div className="w-full max-w-[820px] overflow-hidden rounded-window bg-canvas shadow-window">
      <div aria-hidden className="flex h-7 items-center gap-1.5 border-b border-hairline bg-surface-2 px-3">
        <span className="size-2.5 rounded-full bg-redact" />
        <span className="size-2.5 rounded-full bg-warn" />
        <span className="size-2.5 rounded-full bg-ok" />
        <span className="ml-2 text-caption text-ink-2">Acme Admin</span>
      </div>
      <div className="flex">
        <ul aria-hidden className="hidden w-36 shrink-0 space-y-1 border-r border-hairline bg-surface p-2 text-caption text-ink-2 md:block">
          {["Overview", "Customers", "Billing", "API keys"].map((item) => (
            <li key={item} className={`rounded-control px-2 py-1 ${item === "Customers" ? "bg-hairline font-semibold text-ink" : ""}`}>
              {item}
            </li>
          ))}
        </ul>
        <div className="min-w-0 flex-1 p-3 text-[10px] md:p-4 md:text-caption tall:text-callout">
          <ul className="grid gap-2 md:grid-cols-2">
            {heroFacts.map((fact) => (
              <li key={fact.id} className={`flex items-center justify-between gap-2 rounded-control bg-surface-2 px-2.5 py-2 tall:py-3 ${fact.wide ? "md:col-span-2" : ""}`}>
                <span className="text-ink-2">{fact.title}</span>
                {box(fact)}
              </li>
            ))}
          </ul>
          <ul className="mt-3 divide-y divide-hairline border-t border-hairline">
            {heroCustomers.map((customer) => (
              <li key={customer.name} className="flex h-9 items-center tall:h-12 gap-2">
                <span className="hidden flex-1 font-semibold md:block">{customer.name}</span>
                <span className="flex-1">{box(customer.email)}</span>
                <span className="flex-1 text-right">{customer.phone ? box(customer.phone) : <span className="text-ink-2">No phone</span>}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
