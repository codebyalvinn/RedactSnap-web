import type { MotionValue } from "motion/react";
import { deck, MacBookDeck } from "@/components/mockups/MacBookDeck";
import { ReachTriangle, type ReachCorner } from "@/components/mockups/ReachTriangle";
import { useSeg } from "@/lib/scroll/useSeg";

type Span = readonly [from: number, to: number];
type Three<T> = readonly [T, T, T];

/** Corners in the order they are pressed, and when each thing happens on the scene’s 0 → 1 progress. */
export type Reach = {
  corners: Three<ReachCorner>;
  keys: Three<Span>;
  /** A side arrives at a key just before that key goes down. */
  sides: Three<Span>;
  details: Span;
};

/** ⌘⇧X. Finger placement: WEB-ANIMATION-PROMPT §3.3. */
export const redactsnapReach: Reach = {
  corners: [{ key: "shift", finger: "pinky" }, { key: "command", finger: "thumb" }, { key: "X", finger: "ring" }],
  keys: [[0.1, 0.13], [0.14, 0.17], [0.18, 0.21]],
  sides: [[0.12, 0.155], [0.17, 0.195], [0.21, 0.25]],
  details: [0.26, 0.31],
};

/** ⇧⌘4. The side up to the 4 takes longer, in proportion to its length. */
export const builtInReach: Reach = {
  corners: [{ key: "shift", finger: "pinky" }, { key: "command", finger: "thumb" }, { key: "4", finger: "index" }],
  keys: [[0.1, 0.13], [0.14, 0.17], [0.25, 0.28]],
  sides: [[0.12, 0.155], [0.17, 0.265], [0.28, 0.32]],
  details: [0.32, 0.36],
};

/** ⌥⌘X, for the Recall scene. */
export const recallReach: Reach = {
  corners: [{ key: "option", finger: "ring" }, { key: "command", finger: "thumb" }, { key: "X", finger: "index" }],
  keys: [[0.06, 0.09], [0.1, 0.13], [0.14, 0.17]],
  sides: [[0.08, 0.115], [0.13, 0.155], [0.17, 0.2]],
  details: [0.2, 0.25],
};

type ReachDiagramProps = { p: MotionValue<number>; reach: Reach; labels?: boolean };

/** Keyboard deck plus triangle. One em is one key: the parent’s font size sets the scale. */
export function ReachDiagram({ p, reach: { corners, keys, sides, details }, labels = true }: ReachDiagramProps) {
  const presses = [useSeg(p, ...keys[0]), useSeg(p, ...keys[1]), useSeg(p, ...keys[2])] as const;
  const drawn = [useSeg(p, ...sides[0]), useSeg(p, ...sides[1]), useSeg(p, ...sides[2])] as const;
  return (
    <div aria-hidden className="relative shrink-0" style={{ width: `${deck.width}em`, height: `${deck.height}em` }}>
      <MacBookDeck pressed={Object.fromEntries(corners.map(({ key }, i) => [key, presses[i]]))}>
        <ReachTriangle corners={corners} dots={presses} sides={drawn} details={useSeg(p, ...details)} labels={labels} />
      </MacBookDeck>
    </div>
  );
}
