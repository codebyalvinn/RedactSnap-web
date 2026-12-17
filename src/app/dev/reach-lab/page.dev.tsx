"use client";

import { useMotionValue } from "motion/react";
import { deck, MacBookDeck } from "@/components/mockups/MacBookDeck";
import { ReachTriangle, type ReachCorner } from "@/components/mockups/ReachTriangle";

type Corners = readonly [ReachCorner, ReachCorner, ReachCorner];
const redactsnap: Corners = [{ key: "shift", finger: "pinky" }, { key: "command", finger: "thumb" }, { key: "X", finger: "ring" }];
const builtin: Corners = [{ key: "shift", finger: "pinky" }, { key: "command", finger: "thumb" }, { key: "4", finger: "index" }];

function Sample({ corners, zone, width }: { corners?: Corners; zone?: boolean; width: number }) {
  const on = useMotionValue(1);
  const three = [on, on, on] as const;
  return (
    <div className="overflow-hidden rounded-card bg-surface-2 p-5" style={{ width }}>
      <div className="relative" style={{ aspectRatio: `${deck.width} / ${deck.height}` }}>
        <MacBookDeck pressed={corners && Object.fromEntries(corners.map(({ key }) => [key, on]))}>
          {corners && <ReachTriangle corners={corners} dots={three} sides={three} details={on} showComfortZone={zone} />}
        </MacBookDeck>
      </div>
    </div>
  );
}

/** Static samples of the reach diagram. Development only. */
export default function ReachLab() {
  return (
    <main className="space-y-6 p-6">
      {[560, 360].map((width) => (
        <div key={width} className="flex gap-4">
          <Sample width={width} />
          <Sample width={width} corners={redactsnap} />
          <Sample width={width} corners={builtin} />
          <Sample width={width} corners={redactsnap} zone />
          <Sample width={width} corners={builtin} zone />
        </div>
      ))}
    </main>
  );
}
