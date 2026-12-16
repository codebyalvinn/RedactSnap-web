// Left half of a MacBook ANSI keyboard, in key units (1u = one letter key, gaps included).
// Every drawing and every distance on the page comes from this data, never from typed-in numbers.

export type KeyId =
  | "`" | "1" | "2" | "3" | "4" | "5" | "6"
  | "tab" | "Q" | "W" | "E" | "R" | "T" | "Y"
  | "caps" | "A" | "S" | "D" | "F" | "G" | "H"
  | "shift" | "Z" | "X" | "C" | "V" | "B"
  | "fn" | "control" | "option" | "command" | "space";

export type KeyShape = { id: KeyId; x: number; y: number; w: number };

/** Each row starts at the left edge; a bare id is 1u wide. */
const rows: readonly (readonly (KeyId | readonly [KeyId, number])[])[] = [
  ["`", "1", "2", "3", "4", "5", "6"],
  [["tab", 1.5], "Q", "W", "E", "R", "T", "Y"],
  [["caps", 1.75], "A", "S", "D", "F", "G", "H"],
  [["shift", 2.25], "Z", "X", "C", "V", "B"],
  ["fn", "control", "option", ["command", 1.25], ["space", 5]],
];

export const keys: readonly KeyShape[] = rows.flatMap((row, y) => {
  let x = 0;
  return row.map((entry) => {
    const [id, w] = typeof entry === "string" ? [entry, 1] : entry;
    const shape = { id, x, y, w };
    x += w;
    return shape;
  });
});

export function keyCenter(id: KeyId) {
  const key = keys.find((k) => k.id === id);
  if (!key) throw new Error(`Unknown key ${id}`);
  return { x: key.x + key.w / 2, y: key.y + 0.5 };
}

/** Straight-line distance between two key centers, in key units. */
export function keyDistance(a: KeyId, b: KeyId) {
  const from = keyCenter(a);
  const to = keyCenter(b);
  return Math.hypot(from.x - to.x, from.y - to.y);
}
