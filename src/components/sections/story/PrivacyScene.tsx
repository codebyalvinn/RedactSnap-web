import { Scene } from "@/components/sections/story/Scene";
import { pipeline } from "@/lib/site";

export function PrivacyScene() {
  return (
    <Scene
      id="privacy"
      pin={1.5}
      visual="privacy"
      title="Your screenshot never leaves your Mac."
      body="Capture, text recognition and blurring all happen locally. There is no server to send anything to."
      summary={`Six steps run inside your Mac: ${pipeline.map((step) => step.name).join(", ")}. The network meter stays at 0 requests.`}
    />
  );
}
