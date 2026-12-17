import { m, useTransform, type MotionValue } from "motion/react";
import { useId } from "react";
import { KEY_GAP, keys, type KeyId, type KeyShape } from "@/lib/keyboardLayout";

/** Drawing units per key. Whole numbers keep small text crisp in every browser. */
export const U = 100;

/** The drawing around the keys, in keys: hinge above, palm rest below, cropped on the right. */
export const deck = { left: 0.45, top: 0.75, width: 8.1, height: 8.05 } as const;
export const deckViewBox = [-deck.left * U, -deck.top * U, deck.width * U, deck.height * U].join(" ");

// Silver aluminium, black keycaps. Local colors are allowed in mockups only (web/CLAUDE.md §2).
const c = {
  deckTop: "#e6e7e9",
  deckBottom: "#cfd1d5",
  edge: "#f7f8f9",
  hinge: "#3a3b3e",
  trackpad: "#dfe0e3",
  keyTop: "#2c2c2f",
  keyBottom: "#1c1c1e",
  label: "#f2f2f4",
  dim: "#a9a9ae",
} as const;

const modifiers: Partial<Record<KeyId, [symbol: string, name: string]>> = {
  esc: ["", "esc"],
  tab: ["", "tab"],
  caps: ["", "caps lock"],
  shift: ["⇧", "shift"],
  fn: ["", "fn"],
  control: ["⌃", "control"],
  option: ["⌥", "option"],
  command: ["⌘", "command"],
};

const rays = (from: number, to: number) =>
  [0, 45, 90, 135, 180, 225, 270, 315]
    .map((deg) => {
      const [x, y] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
      return `M${(x * from).toFixed(1)} ${(y * from).toFixed(1)}L${(x * to).toFixed(1)} ${(y * to).toFixed(1)}`;
    })
    .join("");

/** Our own simple marks for the top row, centered on 0,0. */
const icons: Partial<Record<KeyId, string>> = {
  F1: `M3.500 0A3.500 3.500 0 1 1 -3.500 0A3.500 3.500 0 1 1 3.500 0${rays(6.5, 8)}`,
  F2: `M4.500 0A4.500 4.500 0 1 1 -4.500 0A4.500 4.500 0 1 1 4.500 0${rays(8, 12)}`,
  F3: "M-12 -8H-2V0H-12ZM2 -8H12V-2H2ZM-12 4H-4V9H-12ZM0 2H12V9H0Z",
  F4: "M5 -2A7 7 0 1 1 -9 -2A7 7 0 1 1 5 -2M3 3L10 10",
  F5: "M-3.500 -7A3.500 3.500 0 0 1 3.500 -7V-1A3.500 3.500 0 0 1 -3.500 -1ZM-7.500 -2A7.500 7.500 0 0 0 7.500 -2M0 6V11",
  F6: "M8 4A9.500 9.500 0 1 1 -3 -9A7.500 7.500 0 0 0 8 4Z",
};

function Label({ shape, color }: { shape: KeyShape; color: string }) {
  const w = (shape.w - KEY_GAP) * U;
  const icon = icons[shape.id];
  if (icon) return <path d={icon} transform={`translate(${w / 2} 25)`} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />;
  const named = modifiers[shape.id];
  if (named) {
    const [symbol, name] = named;
    return (
      <>
        {symbol && <text x={w - 11} y={30} textAnchor="end" fontSize={26} fill={color}>{symbol}</text>}
        <text x={11} y={shape.h < 1 ? 33 : 78} fontSize={19} fill={color}>{name}</text>
      </>
    );
  }
  if (shape.id === "space") return null;
  return <text x={w / 2} y={48} textAnchor="middle" fontSize={35} fontWeight={500} fill={color}>{shape.id}</text>;
}

function Key({ shape, press, fill }: { shape: KeyShape; press?: MotionValue<number>; fill: string }) {
  const box = { width: (shape.w - KEY_GAP) * U, height: (shape.h - KEY_GAP) * U, rx: 12 };
  const at = `translate(${shape.x * U} ${shape.y * U})`;
  if (!press) {
    return (
      <g transform={at}>
        <rect {...box} fill={fill} />
        <Label shape={shape} color={shape.h < 1 ? c.dim : c.label} />
      </g>
    );
  }
  return <PressableKey shape={shape} press={press} fill={fill} box={box} at={at} />;
}

type PressableKeyProps = { shape: KeyShape; press: MotionValue<number>; fill: string; box: { width: number; height: number; rx: number }; at: string };

/** Pressing only fades an accent copy in and lowers the cap: no color animation. */
function PressableKey({ shape, press, fill, box, at }: PressableKeyProps) {
  const y = useTransform(press, [0, 1], [0, 4]);
  return (
    <g transform={at}>
      <m.rect x={-9} y={-9} width={box.width + 18} height={box.height + 18} rx={20} className="fill-accent" style={{ opacity: useTransform(press, [0, 1], [0, 0.32]) }} />
      <m.g style={{ y }}>
        <rect {...box} fill={fill} />
        <m.rect {...box} className="fill-accent" style={{ opacity: press }} />
        <Label shape={shape} color="#ffffff" />
      </m.g>
    </g>
  );
}

type MacBookDeckProps = {
  pressed?: Partial<Record<KeyId, MotionValue<number>>>;
  /** Diagrams drawn on top, in the same coordinates (one key = U). */
  children?: React.ReactNode;
};

/** The left half of a MacBook’s keyboard deck, fading out where the rest of the machine would be. */
export function MacBookDeck({ pressed = {}, children }: MacBookDeckProps) {
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;
  const left = -deck.left * U;
  const top = -0.4 * U;
  const right = (deck.width - deck.left) * U;
  const bottom = 6.85 * U;
  // Rounded on the left only; the right side runs out of the picture.
  const body = `M${right} ${top}H${left + 60}Q${left} ${top} ${left} ${top + 60}V${bottom - 90}Q${left} ${bottom} ${left + 90} ${bottom}H${right}Z`;
  return (
    <svg aria-hidden viewBox={deckViewBox} className="absolute inset-0 size-full overflow-visible font-sans">
      <defs>
        <linearGradient id={`${id}deck`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={c.deckTop} />
          <stop offset="1" stopColor={c.deckBottom} />
        </linearGradient>
        <linearGradient id={`${id}key`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={c.keyTop} />
          <stop offset="1" stopColor={c.keyBottom} />
        </linearGradient>
        <linearGradient id={`${id}ground`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#1d2433" stopOpacity="0.16" />
          <stop offset="1" stopColor="#1d2433" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}fade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.74" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}crop`} maskUnits="userSpaceOnUse" x={left - 20} y={-deck.top * U} width={right - left + 20} height={deck.height * U}>
          <rect x={left - 20} y={-deck.top * U} width={right - left + 20} height={deck.height * U} fill={url("fade")} />
        </mask>
        <clipPath id={`${id}body`}><path d={body} /></clipPath>
      </defs>
      <g mask={url("crop")}>
        <rect x={left + 24} y={bottom - 40} width={right - left} height={72} rx={60} fill={url("ground")} />
        <path d={body} fill={url("deck")} />
        <g clipPath={url("body")}>
          {/* Hinge shadow, front bevel, trackpad. */}
          <rect x={left} y={top} width={right - left} height={9} fill={c.hinge} opacity={0.75} />
          <path d={body} fill="none" stroke={c.edge} strokeWidth={7} />
          <rect x={395} y={5.95 * U} width={600} height={200} rx={18} fill={c.trackpad} stroke="#b4b7bc" strokeWidth={2} />
        </g>
        {/* Keyboard well: slightly sunken, lit along its lower edge. */}
        <rect x={-14} y={-14} width={right + 40} height={5.6 * U + 18} rx={20} fill="#000" opacity={0.1} />
        <path d={`M0 ${5.6 * U + 5}H${right}`} stroke="#fff" strokeWidth={2.5} opacity={0.8} />
        {keys.map((shape) => (
          <Key key={shape.id} shape={shape} press={pressed[shape.id]} fill={url("key")} />
        ))}
      </g>
      {children}
    </svg>
  );
}
