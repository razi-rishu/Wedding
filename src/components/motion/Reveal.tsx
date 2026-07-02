"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "./easing";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds to wait before animating. */
  delay?: number;
  /** Vertical offset (px) to rise from. Ignored under reduced motion. */
  y?: number;
  /** Animate only the first time it enters the viewport (default: true). */
  once?: boolean;
};

/**
 * Reveals its children when scrolled into view. Honours
 * `prefers-reduced-motion` by fading in place without movement.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.3 }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
