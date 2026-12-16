import { Scene } from "@/components/sections/story/Scene";
import { product } from "@/lib/site";

export function HudScene() {
  return (
    <Scene
      id="review"
      pin={1.6}
      text="left"
      visual="hud"
      title="Fix anything with a click."
      body={`A Quick-HUD shows what was blurred. Click a box to blur or unblur it, and the clipboard updates. Drag the preview into ${product.dragTargets}, or just paste.`}
      summary="The Quick-HUD preview. Every line is a button that blurs or unblurs its text."
    >
      <p className="mt-4 text-callout font-semibold">Go on, try the boxes. They work.</p>
    </Scene>
  );
}
