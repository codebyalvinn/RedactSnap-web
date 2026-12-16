import { Scene } from "@/components/sections/story/Scene";
import { Kbd } from "@/components/ui/Kbd";

export function CaptureScene() {
  return (
    <Scene
      id="capture"
      pin={2}
      text="left"
      visual="capture"
      title="Drag over what you want to share."
      body={
        <>
          Press <Kbd /> in any app. The screen dims, and you drag a box. Only that area is captured. Esc cancels.
        </>
      }
      summary="The screen dims and a crosshair drags a rectangle around a log window."
    />
  );
}
