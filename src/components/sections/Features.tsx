import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kbd } from "@/components/ui/Kbd";
import { Section } from "@/components/ui/Section";
import { editorTools, features } from "@/lib/site";

/** What ships besides the main shortcut: the shelf, the Recall HUD and the editor. */
export function Features() {
  return (
    <Section id="features">
      <Eyebrow>After the shortcut</Eyebrow>
      <h2 className="mt-2 max-w-[34ch] text-title md:text-headline">Find it again. Fix it up.</h2>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {features.map((feature) => (
          <li key={feature.name} className="rounded-card bg-surface-2 p-6">
            <div className="flex min-h-6 items-center justify-between gap-4">
              <h3 className="text-lead font-semibold">{feature.name}</h3>
              {feature.keys && <Kbd keys={feature.keys} />}
            </div>
            <p className="mt-2 max-w-[60ch] text-body text-ink-2">{feature.body}</p>
          </li>
        ))}
        <li className="rounded-card bg-surface-2 p-6 md:col-span-2">
          <div className="flex min-h-6 items-center justify-between gap-4">
            <h3 className="text-lead font-semibold">Editor</h3>
            <Kbd keys={editorTools.keys} />
          </div>
          <p className="mt-2 max-w-[60ch] text-body text-ink-2">{editorTools.body}</p>
          <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {editorTools.tools.map((tool) => (
              <div key={tool.name}>
                <dt className="text-callout font-semibold">{tool.name}</dt>
                <dd className="text-callout text-ink-2">{tool.body}</dd>
              </div>
            ))}
          </dl>
        </li>
      </ul>
    </Section>
  );
}
