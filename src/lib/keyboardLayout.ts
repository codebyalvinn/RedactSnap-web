// Left half of a MacBook ANSI keyboard, in key units (1u = one letter key, gaps included).
// Every drawing and every distance on the page comes from this data, never from typed-in numbers.

export type KeyId =
  | "esc" | "F1" | "F2" | "F3" | "F4" | "F5" | "F6"
  | "`" | "1" | "2" | "3" | "4" | "5" | "6"
  | "tab" | "Q" | "W" | "E" | "R" | "T" | "Y"
  | "caps" | "A" | "S" | "D" | "F" | "G" | "H"
  | "shift" | "Z" | "X" | "C" | "V" | "B"
  | "fn" | "control" | "option" | "command" | "space";

/** Space between two neighbouring keycaps. */
export const KEY_GAP = 0.1;

/** x, y, w and h include the gap on the right and below. */
export type KeyShape = { id: KeyId; x: number; y: number; w: number; h: number };

/** Each row starts at the left edge; a bare id is 1u wide. */
const rows: readonly (readonly (KeyId | readonly [KeyId, number])[])[] = [
  [["esc", 1.5], "F1", "F2", "F3", "F4", "F5", "F6"],
  ["`", "1", "2", "3", "4", "5", "6"],
  [["tab", 1.5], "Q", "W", "E", "R", "T", "Y"],
  [["caps", 1.75], "A", "S", "D", "F", "G", "H"],
  [["shift", 2.25], "Z", "X", "C", "V", "B"],
  ["fn", "control", "option", ["command", 1.25], ["space", 5]],
];

/** The function row is half as tall as the others. */
const FUNCTION_ROW = 0.5 + KEY_GAP;

export const keys: readonly KeyShape[] = rows.flatMap((row, index) => {
  let x = 0;
  const y = index === 0 ? 0 : FUNCTION_ROW + index - 1;
  const h = index === 0 ? FUNCTION_ROW : 1;
  return row.map((entry) => {
    const [id, w] = typeof entry === "string" ? [entry, 1] : entry;
    const shape = { id, x, y, w, h };
    x += w;
    return shape;
  });
});

export function keyShape(id: KeyId) {
  const key = keys.find((k) => k.id === id);
  if (!key) throw new Error(`Unknown key ${id}`);
  return key;
}

export function keyCenter(id: KeyId) {
  const key = keyShape(id);
  return { x: key.x + key.w / 2, y: key.y + key.h / 2 };
}

/** Straight-line distance between two key centers, in key units. */
export function keyDistance(a: KeyId, b: KeyId) {
  const from = keyCenter(a);
  const to = keyCenter(b);
  return Math.hypot(from.x - to.x, from.y - to.y);
}
