import type { Transition } from "motion/react";

/** Smooth, premium "ease-out" cubic bézier used across EverAfter motion. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Default entrance transition for fades and reveals. */
export const ENTER_TRANSITION: Transition = {
  duration: 0.6,
  ease: EASE_OUT,
};
