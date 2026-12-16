import { keys, type KeyId } from "@/lib/keyboardLayout";

// Skeleton of a left hand seen from above, in key units: the same space as MacKeyboard (1u = 1 key).
// Nothing here is a drawn shape. handShape.ts puts skin on it.

export type Point = { x: number; y: number };
export type FingerId = "pinky" | "ring" | "middle" | "index" | "thumb";
export const fingerIds: readonly FingerId[] = ["thumb", "pinky", "ring", "middle", "index"];

type FingerRig = {
  /** Knuckle, relative to the wrist with the fingers pointing up. */
  base: Point;
  /** Length when fully stretched. Seen from above, a bent finger is shorter than this. */
  length: number;
  /** Where the joints sit along the finger, 0 = knuckle, 1 = tip. */
  joints: readonly number[];
  /** Width at the knuckle. The tip is a quarter narrower. */
  width: number;
};

/** Real hand proportions (middle = 1): index 0.95, ring 0.96, pinky 0.78. A key is about 19 mm. */
const MIDDLE = 4.7;
export const rig: Record<FingerId, FingerRig> = {
  pinky: { base: { x: -1.3, y: -1.5 }, length: MIDDLE * 0.78, joints: [0.48, 0.77], width: 0.68 },
  ring: { base: { x: -0.47, y: -1.88 }, length: MIDDLE * 0.96, joints: [0.48, 0.77], width: 0.78 },
  middle: { base: { x: 0.4, y: -2.02 }, length: MIDDLE, joints: [0.48, 0.77], width: 0.8 },
  index: { base: { x: 1.27, y: -1.86 }, length: MIDDLE * 0.95, joints: [0.48, 0.77], width: 0.78 },
  thumb: { base: { x: 0.95, y: -0.6 }, length: 3.2, joints: [0.56], width: 0.9 },
};

type FingerPose = {
  target?: KeyId;
  /** 0 = stretched, 1 = folded under the palm. Used while the finger presses nothing. */
  curl: number;
  /** Degrees away from the direction of the hand. */
  spread: number;
  /** Sideways bow of the finger in keys, positive to its right. */
  bow?: number;
};
export type HandPose = { wrist: Point & { rot: number }; fingers: Record<FingerId, FingerPose> };
export type PoseName = "rest" | "redactsnap" | "builtin" | "recall";

export const poses: Record<PoseName, HandPose> = {
  rest: {
    wrist: { x: 2.6, y: 8.3, rot: 12 },
    fingers: {
      pinky: { curl: 0.62, spread: -14 },
      ring: { curl: 0.62, spread: -4 },
      middle: { curl: 0.62, spread: 2 },
      index: { curl: 0.62, spread: 8 },
      thumb: { curl: 0.4, spread: 24, bow: 0.25 },
    },
  },
  redactsnap: {
    wrist: { x: 2.15, y: 7.75, rot: 18 },
    fingers: {
      pinky: { target: "shift", curl: 0.5, spread: -8, bow: -0.12 },
      ring: { target: "X", curl: 0.5, spread: 0, bow: -0.36 },
      middle: { curl: 0.97, spread: 2 },
      index: { curl: 0.95, spread: 4 },
      thumb: { target: "command", curl: 0.3, spread: 20, bow: 0.75 },
    },
  },
  builtin: {
    wrist: { x: 4.25, y: 7.65, rot: -13 },
    fingers: {
      pinky: { target: "shift", curl: 0.5, spread: -8, bow: -0.1 },
      ring: { curl: 0.95, spread: 0 },
      middle: { curl: 1, spread: 0 },
      index: { target: "4", curl: 0.4, spread: 12, bow: 0.12 },
      thumb: { target: "command", curl: 0.3, spread: 10, bow: 0.4 },
    },
  },
  recall: {
    wrist: { x: 3.8, y: 7.95, rot: -4 },
    fingers: {
      pinky: { curl: 0.9, spread: -10 },
      ring: { target: "option", curl: 0.6, spread: -4 },
      middle: { curl: 1, spread: 0 },
      index: { target: "X", curl: 0.5, spread: 6, bow: 0.2 },
      thumb: { target: "command", curl: 0.3, spread: 10, bow: 0.4 },
    },
  },
};

/** Keys are drawn 0.2u inside the keyboard, 0.88u tall. */
export function keyFace(id: KeyId) {
  const key = keys.find((k) => k.id === id);
  if (!key) throw new Error(`Unknown key ${id}`);
  return { x: key.x + 0.2, y: key.y + 0.2, w: key.w - 0.1, h: 0.88 };
}

/** Fingers land on the lower part of a key, so its label stays readable above them. */
export function contactOf(id: KeyId): Point {
  const face = keyFace(id);
  if (id === "command") return { x: face.x + face.w - 0.14, y: face.y + face.h * 0.82 };
  // Option has two lines of label, so its fingertip sits on the very edge.
  if (id === "option") return { x: face.x + face.w / 2 - 0.05, y: face.y + face.h * 1.06 };
  return { x: face.w > 1 ? face.x + face.w - 0.3 : face.x + face.w / 2, y: face.y + face.h * 0.88 };
}

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export function rotate(point: Point, degrees: number): Point {
  const c = Math.cos(rad(degrees));
  const s = Math.sin(rad(degrees));
  return { x: point.x * c - point.y * s, y: point.x * s + point.y * c };
}

export type Chain = { points: Point[]; /** 0 = folded, 1 = stretched, as seen from above. */ stretch: number };
export type Skeleton = { wrist: HandPose["wrist"]; fingers: Record<FingerId, Chain> };

/**
 * Skeleton between the rest pose and `to`. `move` carries the wrist, `reach` brings each finger down
 * on its key. The wrist does the travelling: a finger never grows past its own length by much.
 */
export function solve(to: HandPose, move: number, reach: (id: FingerId) => number): Skeleton {
  const from = poses.rest;
  const wrist = {
    x: mix(from.wrist.x, to.wrist.x, move),
    y: mix(from.wrist.y, to.wrist.y, move),
    rot: mix(from.wrist.rot, to.wrist.rot, move),
  };
  const chain = (id: FingerId): Chain => {
    const { base, length, joints } = rig[id];
    const a = from.fingers[id];
    const b = to.fingers[id];
    const origin = rotate(base, wrist.rot);
    const root = { x: wrist.x + origin.x, y: wrist.y + origin.y };
    const idle = rotate({ x: 0, y: -length * (1 - 0.95 * mix(a.curl, b.curl, move)) }, wrist.rot + mix(a.spread, b.spread, move));
    let tip = { x: root.x + idle.x, y: root.y + idle.y };
    if (b.target) {
      const k = reach(id);
      const key = contactOf(b.target);
      // A small hop, so the finger comes down on the key instead of sliding across the others.
      const hop = Math.sin(Math.min(1, Math.max(0, k)) * Math.PI) * 0.22;
      tip = { x: mix(tip.x, key.x, k), y: mix(tip.y, key.y, k) - hop };
    }
    const dx = tip.x - root.x;
    const dy = tip.y - root.y;
    const size = Math.hypot(dx, dy) || 1;
    const bow = mix(a.bow ?? 0, b.bow ?? 0, move);
    const at = (t: number): Point => {
      const side = bow * Math.sin(t * Math.PI);
      return { x: root.x + dx * t - (dy / size) * side, y: root.y + dy * t + (dx / size) * side };
    };
    return { points: [root, ...joints.map(at), tip], stretch: Math.min(1, size / length) };
  };
  return {
    wrist,
    fingers: { pinky: chain("pinky"), ring: chain("ring"), middle: chain("middle"), index: chain("index"), thumb: chain("thumb") },
  };
}
