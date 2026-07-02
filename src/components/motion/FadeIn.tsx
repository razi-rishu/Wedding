"use client";

import { motion, useReducedMotion } from "motion/react";
import { ENTER_TRANSITION } from "./easing";

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds to wait before animating. */
  delay?: number;
  /** Vertical offset (px) to rise from. Ignored under reduced motion. */
  y?: number;
};

/**
 * Fades (and gently rises) its children in on mount. Honours
 * `prefers-reduced-motion` by fading in place without movement.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  y = 16,
}: FadeInProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...ENTER_TRANSITION, delay }}
    >
      {children}
    </motion.div>
  );
}
