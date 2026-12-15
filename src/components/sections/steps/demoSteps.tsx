import { Kbd } from "@/components/ui/Kbd";
import { product } from "@/lib/site";

export const demoSteps = [
  {
    title: "Press and drag",
    body: (
      <>
        Hit <Kbd /> from any app. The screen dims and you drag over what you want to share. Esc cancels.
      </>
    ),
    summary: `Pressing ${product.shortcut} dims the screen and you drag a rectangle around a log window.`,
  },
  {
    title: "Secrets blur themselves",
    body: (
      <>
        Apple Vision reads the text on your Mac and blurs what matches: {product.categories.join(", ")}. The
        result is already on your clipboard.
      </>
    ),
    summary: "The email address, API key, phone number, card number and IP address in the window are blurred.",
  },
  {
    title: "Fix anything with a click",
    body: <>A Quick-HUD appears in the corner. Click any box to blur or unblur it, and the clipboard updates.</>,
    summary: "The Quick-HUD shows a preview where each line can be blurred or unblurred.",
  },
  {
    title: "Drag it where it’s going",
    body: (
      <>
        Drag the preview into {product.dragTargets}. Or just press <Kbd keys={["⌘", "V"]} />.
      </>
    ),
    summary: "The redacted image is dragged into a chat composer as an attachment.",
  },
] as const;
