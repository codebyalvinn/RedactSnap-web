import { EditorPlayground } from "@/components/sections/EditorPlayground";
import { Section } from "@/components/ui/Section";
import { editorTools } from "@/lib/site";

/** The editor sandbox, plus the full tool list as plain text. */
export function Features() {
  return (
    <Section id="features">
      <h2 className="text-title">Your turn.</h2>
      <p className="mt-3 max-w-[60ch] text-body text-ink-2">
        Five of the editor’s tools, working on a fake page. Cover something, then copy the text and see what’s missing.
      </p>
      <div className="mt-8">
        <EditorPlayground />
      </div>
      <dl className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {editorTools.tools.map((tool) => (
          <div key={tool.name}>
            <dt className="text-callout font-semibold">{tool.name}</dt>
            <dd className="text-callout text-ink-2">{tool.body}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
