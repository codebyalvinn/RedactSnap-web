/* eslint-disable @next/next/no-img-element -- static export */
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { available, firstLaunch, links, product } from "@/lib/site";

const requirements = [
  { term: "Version", detail: product.version },
  { term: "System", detail: `${product.minMacOS} or later` },
  { term: "Mac", detail: product.architectures },
  { term: "Permission", detail: "Screen Recording, requested the first time you capture" },
];

/** Download button, requirements and, while the app is not notarized, how to open it. */
export function Download() {
  return (
    <Section id="download">
      <div className="flex flex-col items-center text-center">
        <img src="/brand/icon-192.png" alt="" width={64} height={64} className="size-16" />
        <h2 className="mt-4 text-title md:text-headline">Try it on your next screenshot.</h2>
        <p className="mt-3 text-body text-ink-2">{product.trialRedactions} free redactions. No account.</p>
        {available.download ? (
          <Button href={links.download} className="mt-6">
            Download Free Trial · {product.minMacOSShort}
          </Button>
        ) : (
          <p className="mt-6 rounded-pill bg-surface-2 px-5 py-3 text-callout font-semibold">
            The download isn’t available yet.
          </p>
        )}
      </div>

      <div className={`mx-auto mt-12 grid gap-4 ${product.notarized ? "max-w-[560px]" : "md:grid-cols-[1fr_1.6fr]"}`}>
        <div className="rounded-card bg-surface-2 p-6">
          <h3 className="text-lead font-semibold">What you need</h3>
          <dl className="mt-4 space-y-4 text-callout">
            {requirements.map((item) => (
              <div key={item.term}>
                <dt className="text-ink-2">{item.term}</dt>
                <dd className="font-semibold">{item.detail}</dd>
              </div>
            ))}
            {links.sha256 && (
              <div>
                <dt className="text-ink-2">SHA-256 of the DMG</dt>
                <dd className="mt-1 font-mono text-caption break-all select-all">{links.sha256}</dd>
              </div>
            )}
          </dl>
        </div>

        {!product.notarized && (
          <div className="rounded-card bg-surface-2 p-6">
            <h3 className="text-lead font-semibold">macOS will ask you to allow it</h3>
            <p className="mt-2 max-w-[60ch] text-body text-ink-2">
              {product.name} isn’t notarized, so Apple hasn’t checked this build for malware. If you trust the source,
              you can open it yourself in about a minute:
            </p>
            <ol className="mt-4 list-decimal space-y-2 pl-6 text-body marker:text-ink-2">
              {firstLaunch.steps.map((step) => (
                <li key={step} className="pl-1">{step}</li>
              ))}
            </ol>
            <h4 className="mt-6 text-body font-semibold">Why the warning, and what you can check</h4>
            <p className="mt-2 max-w-[60ch] text-callout text-ink-2">{firstLaunch.why}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-6 text-callout text-ink-2 marker:text-ink-3">
              {firstLaunch.checks.map((check) => (
                <li key={check} className="pl-1">{check}</li>
              ))}
              <li className="pl-1">
                To check that your download is the file published here, run{" "}
                <code className="font-mono text-caption break-all select-all">{firstLaunch.verifyCommand}</code> in
                Terminal and compare the result with the SHA-256 on this page.
              </li>
            </ul>
            <p className="mt-4 text-callout text-ink-2">
              You do this for each new download, updates included. Wording checked on {firstLaunch.testedOn}; other versions may differ.{" "}
              <a className="text-accent underline underline-offset-2 hover:text-accent-hover" href={firstLaunch.appleGuide}>
                Apple’s guide to opening apps from unknown developers
              </a>
            </p>
          </div>
        )}
      </div>
    </Section>
  );
}
