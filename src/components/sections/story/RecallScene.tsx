import { Scene } from "@/components/sections/story/Scene";
import { Kbd } from "@/components/ui/Kbd";
import { product } from "@/lib/site";

export function RecallScene() {
  return (
    <Scene
      id="recall"
      pin={1.6}
      text="right"
      visual="recall"
      title="Back with one shortcut."
      body={
        <>
          <Kbd keys={product.recallShortcutKeys} /> brings your last snap back from any app. The arrow keys step through the
          ones before it.
        </>
      }
      summary={`Pressing ${product.recallShortcut} opens the Recall HUD. The right arrow key moves to earlier snaps.`}
    />
  );
}
