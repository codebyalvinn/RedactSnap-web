import { m, useTransform, type MotionValue } from "motion/react";
import { keyCenter, type KeyId } from "@/lib/keyboardLayout";

type Point = { x: number; y: number };

/** Keys are drawn 0.2em inside the keyboard’s edge. */
const tipOn = (id: KeyId): Point => {
  const center = keyCenter(id);
  return { x: center.x + 0.15, y: center.y + 0.2 };
};

type FingerProps = {
  knuckle: Point;
  rest: Point;
  /** Key this finger presses. Without one it just rests. */
  target?: KeyId;
  reach?: MotionValue<number>;
  /** How far the whole hand has moved up, in keys. The finger tip stays where it is aimed. */
  lift: MotionValue<number>;
  width?: number;
};

/** A capsule from knuckle to tip. Only rotates and stretches, so it stays on the compositor. */
function Finger({ knuckle, rest, target, reach, lift, width = 0.8 }: FingerProps) {
  const tip = useTransform(() => {
    const up = lift.get();
    const k = reach?.get() ?? 0;
    const from = { x: rest.x, y: rest.y - up };
    const to = target ? tipOn(target) : from;
    // A slight hop, so the tip comes down onto the key instead of sliding over the others.
    const hop = Math.sin(Math.min(1, k) * Math.PI) * 0.35;
    const x = from.x + (to.x - from.x) * k - knuckle.x;
    const y = from.y + (to.y - from.y) * k - hop - (knuckle.y - up);
    return { angle: (Math.atan2(x, -y) * 180) / Math.PI, length: Math.hypot(x, y) };
  });
  const rotate = useTransform(tip, (value) => value.angle);
  // Drawn 4em long; the tip is the middle of the rounded end.
  const scaleY = useTransform(tip, (value) => (value.length + width / 2) / 4);
  return (
    <m.span
      className="absolute h-[4em] rounded-full bg-linear-to-t from-[#a9b1c4] to-[#c4cad8]"
      style={{ left: `${knuckle.x - width / 2}em`, top: `${knuckle.y - 4}em`, width: `${width}em`, originX: 0.5, originY: 1, rotate, scaleY }}
    />
  );
}

function Contact({ id, press }: { id: KeyId; press: MotionValue<number> }) {
  const at = tipOn(id);
  return (
    <m.span
      className="absolute size-[0.34em] rounded-full bg-accent ring-[0.06em] ring-white"
      style={{ left: `${at.x - 0.17}em`, top: `${at.y - 0.17}em`, opacity: press }}
    />
  );
}

export type HandPose = { pinky: KeyId; thumb: KeyId; ring?: KeyId; index?: KeyId };

type HandProps = {
  pose: HandPose;
  press: { pinky: MotionValue<number>; thumb: MotionValue<number>; third: MotionValue<number> };
  /** 0 → 1: how far the palm has moved up towards the number row. */
  lift: MotionValue<number>;
};

/** Flat left hand over MacKeyboard, in the same one-em-per-key space. Decorative. */
export function Hand({ pose, press, lift }: HandProps) {
  const up = useTransform(lift, [0, 1], [0, 1.2]);
  const y = useTransform(up, (value) => `${-value}em`);
  const third = pose.ring ?? pose.index;
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 opacity-90">
        <m.div className="absolute inset-0" style={{ y }}>
          <Finger knuckle={{ x: 5.7, y: 7.1 }} rest={{ x: 4.7, y: 5.2 }} target={pose.thumb} reach={press.thumb} lift={up} width={0.95} />
          <Finger knuckle={{ x: 2.5, y: 6.5 }} rest={{ x: 1.9, y: 4.1 }} target={pose.pinky} reach={press.pinky} lift={up} width={0.72} />
          <Finger knuckle={{ x: 3.45, y: 6.1 }} rest={{ x: 3.0, y: 3.3 }} target={pose.ring} reach={pose.ring && press.third} lift={up} />
          <Finger knuckle={{ x: 4.4, y: 6 }} rest={{ x: 4.5, y: 2.95 }} lift={up} width={0.84} />
          <Finger knuckle={{ x: 5.35, y: 6.2 }} rest={{ x: 5.8, y: 3.3 }} target={pose.index} reach={pose.index && press.third} lift={up} />
          <span className="absolute top-[5.5em] left-[2.1em] h-[6em] w-[4.1em] rounded-[1.5em_1.5em_2em_2em] bg-[#a9b1c4]" />
        </m.div>
      </div>
      <Contact id={pose.pinky} press={press.pinky} />
      <Contact id={pose.thumb} press={press.thumb} />
      {third && <Contact id={third} press={press.third} />}
    </div>
  );
}
