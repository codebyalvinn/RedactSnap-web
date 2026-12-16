import { rig, rotate, type Chain, type FingerId, type Point, type Skeleton } from "@/components/mockups/hand/handRig";

// Skin over the skeleton: every function turns joints into an SVG path, in key units.

/** Illustration colors. Neutral warm skin, muted sleeve, so the blue keys stay the loudest thing. */
export const handColors = {
  skinLight: "#f0d2bb",
  skin: "#e3bb9f",
  skinDeep: "#cd9c7e",
  line: "#a87457",
  nail: "#f8e3d8",
  nailTip: "#fffaf6",
  sleeve: "#8b95a7",
  sleeveDeep: "#6f7a8d",
} as const;

const n = (value: number) => value.toFixed(2);
const pt = (p: Point) => `${n(p.x)} ${n(p.y)}`;

/** Smooth curve through the points (Catmull-Rom as cubic Béziers). */
function curve(points: readonly Point[], closed: boolean) {
  const count = points.length;
  const get = (i: number) => (closed ? points[(i + count) % count] : points[Math.max(0, Math.min(count - 1, i))]);
  let d = `M${pt(points[0])}`;
  for (let i = 0; i < (closed ? count : count - 1); i++) {
    const [a, b, c, e] = [get(i - 1), get(i), get(i + 1), get(i + 2)];
    d += `C${pt({ x: b.x + (c.x - a.x) / 6, y: b.y + (c.y - a.y) / 6 })} ${pt({ x: c.x - (e.x - b.x) / 6, y: c.y - (e.y - b.y) / 6 })} ${pt(c)}`;
  }
  return closed ? `${d}Z` : d;
}

const unit = (a: Point, b: Point): Point => {
  const size = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { x: (b.x - a.x) / size, y: (b.y - a.y) / size };
};

/** Half widths along a finger: wide knuckle, slightly waisted bones, fuller joints, narrow tip. */
function halfWidths(id: FingerId) {
  const half = rig[id].width / 2;
  return id === "thumb" ? [half, half * 0.9, half * 0.74] : [half * 1.02, half * 0.98, half * 0.88, half * 0.74];
}

export type FingerShape = { outline: string; shine: string; nail: string; nailTip: string; crease: string };

function finger(id: FingerId, { points, stretch }: Chain): FingerShape {
  const half = halfWidths(id);
  const last = points.length - 1;
  const left: Point[] = [];
  const right: Point[] = [];
  points.forEach((p, i) => {
    const along = unit(points[Math.max(0, i - 1)], points[Math.min(last, i + 1)]);
    const side = { x: -along.y, y: along.x };
    // The first pair starts a little inside the palm, so the finger grows out of it without a step.
    const back = i === 0 ? 0.22 : 0;
    const w0 = i === 0 ? half[0] * 0.82 : half[i];
    const from = { x: p.x - along.x * back, y: p.y - along.y * back };
    left.push({ x: from.x - side.x * w0, y: from.y - side.y * w0 });
    right.push({ x: from.x + side.x * w0, y: from.y + side.y * w0 });
    const next = points[i + 1];
    if (!next) return;
    // The bone between two joints is a touch slimmer than the joints.
    const w = ((half[i] + half[i + 1]) / 2) * (stretch > 0.5 ? 0.94 : 1);
    const mid = { x: (p.x + next.x) / 2, y: (p.y + next.y) / 2 };
    const dir = unit(p, next);
    left.push({ x: mid.x + dir.y * w, y: mid.y - dir.x * w });
    right.push({ x: mid.x - dir.y * w, y: mid.y + dir.x * w });
  });
  const tip = points[last];
  const end = unit(points[last - 1], tip);
  const side = { x: -end.y, y: end.x };
  const r = half[last];
  const local = (forward: number, across: number): Point => ({
    x: tip.x + end.x * forward + side.x * across,
    y: tip.y + end.y * forward + side.y * across,
  });
  // Round, slightly flattened finger tip.
  const cap = [local(r * 0.62, -r * 0.76), local(r * 0.94, 0), local(r * 0.62, r * 0.76)];
  const outline = curve([...left, ...cap, ...right.reverse()], true);

  const nailHalf = r * 0.6;
  const nail = curve(
    [local(-r * 0.62, 0), local(-r * 0.42, nailHalf), local(r * 0.34, nailHalf), local(r * 0.62, 0), local(r * 0.34, -nailHalf), local(-r * 0.42, -nailHalf)],
    true,
  );
  const nailTip = curve([local(r * 0.36, -nailHalf * 0.86), local(r * 0.6, 0), local(r * 0.36, nailHalf * 0.86)], false);

  // Two short folds over each joint of a stretched finger, one over the bent joint of a folded one.
  const crease = (id === "thumb" ? [1] : stretch > 0.4 ? [1, 2] : [1])
    .flatMap((i) => {
      const along = unit(points[i - 1], points[Math.min(last, i + 1)]);
      const across = { x: -along.y, y: along.x };
      const w = half[i] * 0.5;
      return [-0.05, 0.06].map((shift) => {
        const c = { x: points[i].x + along.x * shift, y: points[i].y + along.y * shift };
        const bend = shift * 1.2;
        return `M${pt({ x: c.x - across.x * w, y: c.y - across.y * w })}Q${pt({ x: c.x + along.x * bend, y: c.y + along.y * bend })} ${pt({ x: c.x + across.x * w, y: c.y + across.y * w })}`;
      });
    })
    .join("");
  // A folded finger points down at the desk: from above there is no nail to see.
  if (stretch < 0.3) return { outline, shine: curve(points, false), nail: "M0 0", nailTip: "M0 0", crease: "M0 0" };
  return { outline, shine: curve(points, false), nail, nailTip, crease };
}

/** Back of the hand, wrist to knuckles, with the thumb's muscle on the right. */
const palm: readonly Point[] = [
  { x: -0.98, y: 0.5 },
  { x: -1.3, y: -0.31 },
  { x: -1.66, y: -1.01 },
  { x: -1.63, y: -1.63 },
  { x: -1.0, y: -1.94 },
  { x: -0.45, y: -2.11 },
  { x: 0.4, y: -2.25 },
  { x: 1.2, y: -2.11 },
  { x: 1.65, y: -1.8 },
  { x: 1.68, y: -1.23 },
  { x: 1.5, y: -0.62 },
  { x: 1.08, y: -0.09 },
  { x: 0.98, y: 0.5 },
];
const cuff: readonly Point[] = [
  { x: -1.24, y: -0.22 }, { x: 0, y: -0.36 }, { x: 1.24, y: -0.22 }, { x: 1.36, y: 0.3 }, { x: 1.6, y: 4 }, { x: -1.6, y: 4 }, { x: -1.36, y: 0.3 },
];

export type HandShape = { fingers: Record<FingerId, FingerShape>; palm: string; cuff: string; folds: string; tendons: string; knuckles: Point[] };

export function shapeOf({ wrist, fingers }: Skeleton): HandShape {
  const place = (p: Point): Point => {
    const turned = rotate(p, wrist.rot);
    return { x: wrist.x + turned.x, y: wrist.y + turned.y };
  };
  const line = (...points: Point[]) => curve(points.map(place), false);
  return {
    fingers: {
      pinky: finger("pinky", fingers.pinky),
      ring: finger("ring", fingers.ring),
      middle: finger("middle", fingers.middle),
      index: finger("index", fingers.index),
      thumb: finger("thumb", fingers.thumb),
    },
    palm: curve(palm.map(place), true),
    cuff: curve(cuff.map(place), true),
    folds: line({ x: -1.24, y: 0.06 }, { x: 0, y: -0.08 }, { x: 1.24, y: 0.06 }) + line({ x: -0.5, y: 0.7 }, { x: 0.2, y: 0.46 }, { x: 1.1, y: 0.5 }),
    tendons: (["ring", "middle", "index"] as const)
      .map((id) => line({ x: rig[id].base.x * 0.94, y: rig[id].base.y + 0.5 }, { x: rig[id].base.x * 0.6, y: -0.9 }))
      .join(""),
    knuckles: (["pinky", "ring", "middle", "index"] as const).map((id) => place({ x: rig[id].base.x, y: rig[id].base.y + 0.06 })),
  };
}
