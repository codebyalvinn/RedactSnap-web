import { Scene } from "@/components/sections/story/Scene";
import { product } from "@/lib/site";

export function RedactScene() {
  return (
    <Scene
      id="detect"
      pin={2.2}
      text="right"
      visual="redact"
      title="Secrets blur themselves."
      body="Apple Vision reads the text on your Mac. What matches a pattern gets blurred, and the result goes straight to your clipboard."
      summary="A scan line passes over the log window. The email address, API key, phone number, card number and IP address are outlined and blurred one after another."
    >
      <ul className="mt-6 space-y-2 text-callout font-semibold">
        {product.categories.map((label) => (
          <li key={label} className="flex items-center gap-2">
            <span aria-hidden className="size-2 rounded-full bg-redact" />
            {label}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-caption text-ink-2">
        Text recognition is set up for English. Detection can miss things, so look before you share.
      </p>
    </Scene>
  );
}
