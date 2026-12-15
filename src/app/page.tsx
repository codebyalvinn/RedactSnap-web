import { links, product } from "@/lib/site";
import { ScaffoldCheck } from "@/components/ui/ScaffoldCheck";

// Phase 1 placeholder. Replaced by Nav + Hero in M1.
export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-surface px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-br from-accent/20 to-indigo/20 blur-3xl"
      />
      <ScaffoldCheck>
        <p className="text-caption font-medium uppercase text-ink-3">Phase 1 scaffold</p>
        <h1 className="mt-2 text-title text-ink">{product.name}</h1>
        <p className="mt-2 text-body text-ink-2">{product.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3 text-callout">
          <a className="rounded-pill bg-accent px-5 py-2.5 font-medium text-white hover:bg-accent-hover" href={links.download}>
            Download Free Trial · {product.minMacOSShort}
          </a>
          <a className="rounded-pill px-5 py-2.5 font-medium text-accent shadow-hairline hover:bg-white" href={links.checkout}>
            Buy Lifetime License
          </a>
        </div>
      </ScaffoldCheck>
    </main>
  );
}
