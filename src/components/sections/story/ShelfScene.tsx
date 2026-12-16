import { Scene } from "@/components/sections/story/Scene";
import { history } from "@/lib/site";

export function ShelfScene() {
  return (
    <Scene
      id="shelf"
      pin={2.6}
      visual="shelf"
      title="Pasted over it? It’s still here."
      body={`Snap Shelf keeps your recent redacted snaps under the menu bar icon, encrypted on your Mac. Click one to copy it again, or drag it straight into a chat. They delete themselves after ${history.defaultRetention} unless you change it.`}
      summary="The shelf opens below the menu bar icon, scrolls sideways through earlier snaps, and one of them is pulled into a chat window as an attachment."
    />
  );
}
