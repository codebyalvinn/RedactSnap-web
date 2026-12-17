import { m, useTransform, type MotionValue } from "motion/react";
import { useId } from "react";
import { U } from "@/components/mockups/MacBookDeck";
import { keyCenter, keyDistance, keyShape, type KeyId } from "@/lib/keyboardLayout";

type Point = { x: number; y: number };
export type ReachCorner = { key: KeyId; finger: string };

type ReachTriangleProps = {
  /** In the order they are pressed. The measured side runs from the second to the third. */
  corners: readonly [ReachCorner, ReachCorner, ReachCorner];
  /** 0 → 1 per corner: its dot pops in. */
  dots: readonly [MotionValue<number>, MotionValue<number>, MotionValue<number>];
  /** 0 → 1 per side, starting with first → second: the side is drawn. */
  sides: readonly [MotionValue<number>, MotionValue<number>, MotionValue<number>];
  /** 0 → 1 for the fill, the distance and the finger names. */
  details: MotionValue<number>;
  /** Finger names and the distance. Off where the drawing is too small to read them. */
  labels?: boolean;
};

/**
 * Where the dot sits on a key: its center, unless a letter is printed there. Then it moves to the
 * lower third, so the label stays readable. On ⌥ it sits below the symbol, which the side towards X
 * would cross otherwise. Distances always use the real key centers.
 */
function dotOn(id: KeyId): Point {
  const center = keyCenter(id);
  if (id === "option") return { x: center.x * U + 28, y: center.y * U - 2 };
  const letter = id.length === 1;
  return { x: center.x * U - 5, y: letter ? (keyShape(id).y + 0.73) * U : center.y * U - 11 };
}

/**
 * Finger names sit in free areas. A thin line joins each to the edge of its key and runs through the
 * gaps between keys (fn|control, F3|F4) or below the letters, so it crosses no label.
 */
const spots: Partial<Record<KeyId, { pill: Point; line: string }>> = {
  shift: { pill: { x: 95, y: 605 }, line: "M95 450V590" },
  option: { pill: { x: 245, y: 605 }, line: "M245 550V590" },
  command: { pill: { x: 357, y: 605 }, line: "M357 550V590" },
  X: { pill: { x: 655, y: 433 }, line: "M415 433H625" },
  "4": { pill: { x: 445, y: -42 }, line: "M445 60V-30" },
};

function Dot({ at, show }: { at: Point; show: MotionValue<number> }) {
  // A small overshoot, so the dot lands like spring.snappy even while the scroll drives it.
  const scale = useTransform(show, [0, 0.7, 1], [0, 1.25, 1]);
  const opacity = useTransform(show, [0, 0.2], [0, 1]);
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <m.g style={{ scale, opacity }}>
        <circle r={14} fill="#fff" />
        <circle r={9} className="fill-accent" />
      </m.g>
    </g>
  );
}

function Side({ from, to, show }: { from: Point; to: Point; show: MotionValue<number> }) {
  const offset = useTransform(show, [0, 1], [1, 0]);
  return <m.line x1={from.x} y1={from.y} x2={to.x} y2={to.y} pathLength={1} strokeDasharray="1 2" stroke="#fff" strokeWidth={16} style={{ strokeDashoffset: offset }} />;
}

/** Dashed triangle between the three keys of a shortcut. Draw it inside MacBookDeck. */
export function ReachTriangle({ corners, dots, sides, details, labels = true }: ReachTriangleProps) {
  const id = useId();
  const [a, b, d] = corners.map((corner) => dotOn(corner.key));
  const lines = [[a, b], [b, d], [d, a]] as const;
  const [, from, to] = corners;
  const apart = Math.round(keyDistance(from.key, to.key) * 10) / 10;
  const far = apart > 2;
  const middle = { x: (b.x + d.x) / 2, y: (b.y + d.y) / 2 };
  // Near: on the blank space bar next to ⌘. Far: where the keyboard fades out.
  const value = `≈ ${apart}`;
  const unit = `${apart === 1 ? "key" : "keys"} apart`;
  const chip = far
    ? { x: 592, y: middle.y, width: 166, height: 88, rows: [value, unit] }
    : { x: 452, y: keyCenter("space").y * U - 5, width: 226, height: 52, rows: [`${value} ${unit}`] };
  return (
    <g>
      <defs>
        <mask id={`${id}draw`} maskUnits="userSpaceOnUse" x={-60} y={-60} width={900} height={720}>
          {lines.map(([start, end], i) => <Side key={i} from={start} to={end} show={sides[i]} />)}
        </mask>
      </defs>
      <m.path d={`M${a.x} ${a.y}L${b.x} ${b.y}L${d.x} ${d.y}Z`} className="fill-accent" style={{ opacity: useTransform(details, [0, 1], [0, 0.14]) }} />
      {/* A white edge keeps the dashes visible on the pressed keys, which are accent-colored too. */}
      <g mask={`url(#${id}draw)`} strokeLinecap="round" strokeDasharray="13 14">
        {["stroke-white", "stroke-accent"].map((color, layer) =>
          lines.map(([start, end], i) => (
            <line key={`${color}${i}`} className={color} x1={start.x} y1={start.y} x2={end.x} y2={end.y} strokeWidth={(i === 1 ? 7 : 5) + (layer === 0 ? 5 : 0)} />
          )),
        )}
      </g>
      {labels && (
        <m.g style={{ opacity: details }}>
          {corners.map(({ key, finger }) => {
              const spot = spots[key];
              if (!spot) return null;
              const width = finger.length * 15 + 26;
              return (
                <g key={key}>
                  <path d={spot.line} fill="none" className="stroke-accent" strokeWidth={2.5} />
                  <rect x={spot.pill.x - width / 2} y={spot.pill.y - 22} width={width} height={44} rx={22} fill="#fff" stroke="#000" strokeOpacity={0.12} strokeWidth={2} />
                  <text x={spot.pill.x} y={spot.pill.y + 10} textAnchor="middle" fontSize={29} className="fill-ink-2">{finger}</text>
                </g>
              );
            })}
          {far && <path d={`M${middle.x} ${middle.y}H${chip.x}`} className="stroke-accent" strokeWidth={2.5} />}
          <rect x={chip.x} y={chip.y - chip.height / 2} width={chip.width} height={chip.height} rx={26} className="fill-ink" />
          {chip.rows.map((row, i) => (
            <text key={row} x={chip.x + chip.width / 2} y={chip.y + 10 + (i - (chip.rows.length - 1) / 2) * 34} textAnchor="middle" fontSize={30} fontWeight={600} fill="#fff">{row}</text>
          ))}
        </m.g>
      )}
      {[a, b, d].map((at, i) => <Dot key={corners[i].key} at={at} show={dots[i]} />)}
    </g>
  );
}
