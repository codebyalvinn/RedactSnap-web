"use client";

import { m, useTransform, type MotionValue } from "motion/react";
import { useId } from "react";
import { fingerIds, poses, rig, solve, type FingerId, type PoseName } from "@/components/mockups/hand/handRig";
import { handColors as c, shapeOf, type FingerShape, type HandShape } from "@/components/mockups/hand/handShape";

type HandProps = {
  pose: Exclude<PoseName, "rest">;
  /** 0 → 1: wrist from rest to its place in the pose. */
  move: MotionValue<number>;
  /** 0 → 1 per pressing finger: up in the air → down on its key. */
  press: Partial<Record<FingerId, MotionValue<number>>>;
};

type PartProps = { shape: MotionValue<HandShape>; id: FingerId; skin: string };

function Finger({ shape, id, skin }: PartProps) {
  const part = (key: keyof FingerShape) => (value: HandShape) => value.fingers[id][key];
  const outline = useTransform(shape, part("outline"));
  const shine = useTransform(shape, part("shine"));
  const nail = useTransform(shape, part("nail"));
  const nailTip = useTransform(shape, part("nailTip"));
  const crease = useTransform(shape, part("crease"));
  return (
    <>
      <m.path d={outline} fill={skin} stroke={c.line} strokeWidth={0.045} />
      <m.path d={shine} stroke={c.skinLight} strokeWidth={rig[id].width * 0.5} strokeLinecap="round" opacity={0.35} />
      <m.path d={shine} stroke={c.skinLight} strokeWidth={rig[id].width * 0.24} strokeLinecap="round" opacity={0.5} />
      <m.path d={crease} stroke={c.line} strokeWidth={0.022} strokeLinecap="round" opacity={0.55} />
      <m.path d={nail} fill={c.nail} stroke={c.skinDeep} strokeWidth={0.02} />
      <m.path d={nailTip} stroke={c.nailTip} strokeWidth={0.045} strokeLinecap="round" />
    </>
  );
}

function Knuckle({ shape, index, fill }: { shape: MotionValue<HandShape>; index: number; fill: string }) {
  const cx = useTransform(shape, (value) => value.knuckles[index].x);
  const cy = useTransform(shape, (value) => value.knuckles[index].y);
  return <m.ellipse cx={cx} cy={cy} rx={0.3} ry={0.26} fill={fill} />;
}

/** Left hand over MacKeyboard, in the same one-em-per-key space. Decorative. */
export function Hand({ pose, move, press }: HandProps) {
  const id = useId();
  const shape = useTransform(() => shapeOf(solve(poses[pose], move.get(), (finger) => press[finger]?.get() ?? 0)));
  const palm = useTransform(shape, (value) => value.palm);
  const cuff = useTransform(shape, (value) => value.cuff);
  const folds = useTransform(shape, (value) => value.folds);
  const tendons = useTransform(shape, (value) => value.tendons);
  const all = useTransform(shape, (value) => fingerIds.map((finger) => value.fingers[finger].outline).join("") + value.palm + value.cuff);
  // The shadow closes in as the fingers come down.
  const down = () => Object.values(press).reduce((sum, value) => sum + value.get(), 0) / 3;
  const shadowX = useTransform(() => 0.22 - 0.12 * down());
  const shadowY = useTransform(() => 0.3 - 0.16 * down());
  return (
    <svg aria-hidden viewBox="0 0 7.6 5.4" className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none" strokeLinejoin="round">
      <defs>
        <linearGradient id={`${id}skin`} gradientUnits="userSpaceOnUse" x1="1" y1="3" x2="5" y2="9">
          <stop stopColor={c.skinLight} />
          <stop offset="0.5" stopColor={c.skin} />
          <stop offset="1" stopColor={c.skinDeep} />
        </linearGradient>
        <radialGradient id={`${id}knuckle`}>
          <stop stopColor={c.skinLight} stopOpacity="0.95" />
          <stop offset="1" stopColor={c.skinLight} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.1" />
        </filter>
      </defs>
      <m.g style={{ x: shadowX, y: shadowY }}>
        <m.path d={all} fill="#1d2433" opacity={0.24} filter={`url(#${id}soft)`} />
      </m.g>
      {/* Silhouette line first; the palm then covers where the fingers start. */}
      <m.path d={palm} fill={`url(#${id}skin)`} stroke={c.line} strokeWidth={0.09} />
      {fingerIds.map((finger) => (
        <Finger key={finger} shape={shape} id={finger} skin={`url(#${id}skin)`} />
      ))}
      <m.path d={palm} fill={`url(#${id}skin)`} />
      <m.path d={tendons} stroke={c.skinDeep} strokeWidth={0.06} strokeLinecap="round" opacity={0.35} />
      {[0, 1, 2, 3].map((index) => (
        <Knuckle key={index} shape={shape} index={index} fill={`url(#${id}knuckle)`} />
      ))}
      <m.path d={cuff} fill={c.sleeve} stroke={c.sleeveDeep} strokeWidth={0.045} />
      <m.path d={folds} stroke={c.sleeveDeep} strokeWidth={0.04} strokeLinecap="round" opacity={0.8} />
    </svg>
  );
}
