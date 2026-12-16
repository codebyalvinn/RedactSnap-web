import { Scene } from "@/components/sections/story/Scene";
import { editorTools } from "@/lib/site";

export function EditorScene() {
  return (
    <Scene
      id="editor"
      pin={3.4}
      visual="editor"
      title="Cover what patterns can’t know."
      body={`A name, an order number, a face in a photo: those are yours to judge. ${editorTools.body}`}
      summary="An editor window goes through its tools: crop, a redaction box as blur, pixelate and solid bar, redacting selected words, copying the remaining text, an arrow, a highlight and the color picker."
    />
  );
}
