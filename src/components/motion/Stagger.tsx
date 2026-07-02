"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { EASE_OUT } from "./easing";

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

const reducedItemVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: EASE_OUT } },
};

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  /** Animate only the first time it enters the viewport (default: true). */
  once?: boolean;
};

/**
 * Container that staggers the entrance of its `StaggerItem` children when
 * scrolled into view. Wrap each child in `StaggerItem`.
 */
export function Stagger({ children, className, once = true }: StaggerProps) {
  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = {
  children: React.ReactNode;
  className?: string;
};

/** A single staggered child. Must be rendered inside `Stagger`. */
export function StaggerItem({ children, className }: StaggerItemProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={reduceMotion ? reducedItemVariants : itemVariants}
    >
      {children}
    </motion.div>
  );
}
