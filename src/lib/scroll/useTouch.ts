import { useTransform, type MotionValue } from "motion/react";

/** Key travel for a finger’s reach: nothing until the fingertip arrives, then all the way down. */
export function useTouch(reach: MotionValue<number>) {
  return useTransform(reach, [0.8, 1], [0, 1]);
}
