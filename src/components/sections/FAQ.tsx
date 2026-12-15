import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { SFIcon } from "@/components/ui/SFIcon";
import { product } from "@/lib/site";

const questions = [
  {
    q: "Are my screenshots uploaded anywhere?",
    a: "No. Text recognition runs on your Mac with Apple Vision, and there is no server to upload to.",
  },
  {
    q: "What does it detect?",
    a: `${product.categories.join(", ")}. Text recognition is set up for English. Detection is automatic but not infallible, so check the preview before you share. You can click any line to blur it.`,
  },
  {
    q: "How does the free trial work?",
    a: `You get ${product.trialRedactions} free redactions. After that, ${product.name} asks for a license key.`,
  },
  {
    q: "How do I activate?",
    a: `Choose Enter License Key… from the menu bar, paste the key from your purchase email and press Activate. That sends one request with your key and your Mac’s name. After that the app stays offline.`,
  },
  {
    q: "How many Macs can I use it on?",
    a: `One license covers up to ${product.maxMacs} Macs.`,
  },
  {
    q: "Which versions of macOS are supported?",
    a: `${product.minMacOS} or later.`,
  },
  {
    q: "Does it run on Intel Macs?",
    a: `Yes. It is a ${product.architectures} app.`,
  },
  {
    q: "Which permissions does it need?",
    a: "Only Screen Recording, so it can see the area you select. No Accessibility access.",
  },
];

export function FAQ() {
  return (
    <Section id="faq" tone="surface">
      <div className="mx-auto max-w-[720px]">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="mt-2 text-title md:text-headline">Questions, answered.</h2>
        <div className="mt-10 divide-y divide-hairline-strong border-y border-hairline-strong">
          {questions.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-2 py-5 text-body font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <SFIcon name="plus" className="size-4 text-ink-2 transition-transform group-open:rotate-45" />
              </summary>
              <div className="group-open:disclosure-body">
                <div className="overflow-hidden">
                  <p className="max-w-[60ch] px-2 pb-5 text-body text-ink-2">{item.a}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
