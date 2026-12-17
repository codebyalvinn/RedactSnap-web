import { Scene } from "@/components/sections/story/Scene";
import { builtInScreenshot, product } from "@/lib/site";

export function ShortcutScene() {
  return (
    <Scene
      id="demo"
      pin={3}
      visual="shortcut"
      title="One hand. Nothing to clean up after."
      body={
        <>
          <strong className="font-semibold text-ink">{product.shortcut}</strong> sits on the bottom two rows, and the result is
          already blurred and copied. <strong className="font-semibold text-ink">{builtInScreenshot.shortcut}</strong> reaches
          for the number row, then leaves the redacting to you. It saves to the Desktop unless you add{" "}
          {builtInScreenshot.clipboardKey}.
        </>
      }
      note={
        <>
          Illustration. Distances measured on this diagram (MacBook ANSI layout). Built-in behavior{" "}
          <a className="underline underline-offset-2" href={builtInScreenshot.source}>per Apple Support</a>.
        </>
      }
      summary={`Two MacBook keyboards side by side, each with a triangle drawn between the three keys. For ${product.shortcut} the triangle is small and stays on the bottom two rows, and the selected text is blurred and copied. For ${builtInScreenshot.shortcut} it stretches up to the 4 key, and the screenshot lands on the Desktop with its text still readable.`}
    />
  );
}
