// Pure state for the editor sandbox. Everything is in fractions (0–1) of the page it draws on.

export type Rect = { x: number; y: number; w: number; h: number };
export type Point = { x: number; y: number };
export const styles = ["Blur", "Pixelate", "Solid Bar"] as const;
export type RedactStyle = (typeof styles)[number];

export type Op =
  | { type: "box"; rect: Rect; style: RedactStyle }
  | { type: "word"; id: string }
  | { type: "arrow"; from: Point; to: Point }
  | { type: "crop"; rect: Rect };

export type ToolId = "crop" | "box" | "text" | "copy" | "arrow";

/** Names and keys as in the app. */
export const tools: readonly { id: ToolId; name: string; key: string; hint: string }[] = [
  { id: "crop", name: "Crop", key: "C", hint: "Drag over the part to keep." },
  { id: "box", name: "Redact box", key: "B", hint: "Drag a box over anything. ⇧B changes the style." },
  { id: "text", name: "Redact text", key: "S", hint: "Click words to cover or uncover them." },
  { id: "copy", name: "Copy text", key: "T", hint: "Covered words are left out of the copy." },
  { id: "arrow", name: "Arrow", key: "A", hint: "Drag from the tail to the tip." },
];

export const page: readonly (readonly string[])[] = [
  ["Refund", "2041"],
  ["Name", "Jamie", "Doe"],
  ["Email", "jamie@example.com"],
  ["Order", "RX-20-4417-88"],
  ["Note", "Pay", "out", "by", "Friday"],
];
export const wordId = (line: number, index: number) => `${line}-${index}`;
/** Detection already covered the email address before the editor opened. */
export const initialOps: readonly Op[] = [{ type: "word", id: wordId(2, 1) }];

export const rectFrom = (a: Point, b: Point): Rect => ({
  x: Math.min(a.x, b.x),
  y: Math.min(a.y, b.y),
  w: Math.abs(a.x - b.x),
  h: Math.abs(a.y - b.y),
});

const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** A word toggles: covered an odd number of times means covered. */
export const isWordCovered = (ops: readonly Op[], id: string) =>
  ops.filter((op) => op.type === "word" && op.id === id).length % 2 === 1;

export const currentCrop = (ops: readonly Op[]): Rect =>
  ops.findLast((op) => op.type === "crop")?.rect ?? { x: 0, y: 0, w: 1, h: 1 };

/** The text a copy would give: no covered words, nothing under a box, nothing cropped away. */
export function copyText(ops: readonly Op[], place: (id: string) => Rect | null) {
  const crop = currentCrop(ops);
  const boxes = ops.filter((op) => op.type === "box");
  return page
    .map((words, line) =>
      words
        .filter((_, index) => {
          const id = wordId(line, index);
          const at = place(id);
          if (!at || isWordCovered(ops, id)) return false;
          return overlaps(at, crop) && !boxes.some((op) => overlaps(at, op.rect));
        })
        .join(" "),
    )
    .filter((line) => line.length > 0)
    .join("\n");
}
