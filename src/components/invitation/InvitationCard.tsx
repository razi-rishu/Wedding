"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { EASE_OUT } from "@/components/motion/easing";
import { FloralCorner } from "@/components/invitation/FloralCorner";
import { wedding } from "@/config/wedding";

const EXPAND_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Full-screen wedding invitation revealed after the envelope. A gold arched frame
 * with burgundy floral corners; the couple, message, and date fade up in sequence
 * with a subtle animated arrow hinting at more below. Respects
 * prefers-reduced-motion. The floral corners are SVG stand-ins — swap
 * `FloralCorner` for an <img> when a licensed PNG is provided.
 */
export function InvitationCard() {
  const reduceMotion = useReducedMotion() ?? false;

  const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.5 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0.3 : 0.7, ease: EASE_OUT },
    },
  };

  return (
    <motion.main
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-canvas px-6 text-center"
      initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0.3 : 1, ease: EXPAND_EASE }}
    >
      <div className="relative aspect-[300/460] w-[min(19rem,82vw)]">
        <svg
          viewBox="0 0 300 460"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 452 L18 150 A132 132 0 0 1 282 150 L282 452 Z"
            stroke="var(--gold)"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M28 444 L28 154 A114 114 0 0 1 272 154 L272 444 Z"
            stroke="var(--gold)"
            strokeOpacity="0.3"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <FloralCorner className="pointer-events-none absolute -top-3 -left-3 w-[46%]" />
        <FloralCorner className="pointer-events-none absolute -right-3 -bottom-3 w-[46%] rotate-180" />

        <motion.div
          variants={group}
          initial="hidden"
          animate="show"
          className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center"
        >
          <motion.p
            variants={item}
            className="text-[0.7rem] font-medium tracking-[0.22em] text-muted uppercase"
          >
            Together with our families
          </motion.p>

          <motion.h1
            variants={item}
            aria-label={`${wedding.groomName} and ${wedding.brideName}`}
            className="mt-5 flex flex-col items-center font-serif text-ink"
          >
            <span className="text-[1.7rem] leading-tight sm:text-4xl">
              {wedding.groomName}
            </span>
            <span className="my-1 font-serif text-2xl text-gold">{"&"}</span>
            <span className="text-[1.7rem] leading-tight sm:text-4xl">
              {wedding.brideName}
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 text-[0.7rem] font-medium tracking-[0.22em] text-muted uppercase"
          >
            Invite you to celebrate our wedding
          </motion.p>

          <motion.div variants={item} className="mt-5 text-gold">
            <Flourish />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-4 font-serif text-lg text-ink"
          >
            {wedding.weddingDate}
          </motion.p>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-7 flex justify-center">
        <motion.div
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.6,
            ease: EASE_OUT,
            delay: reduceMotion ? 0.4 : 1.4,
          }}
        >
          <motion.span
            className="text-[0.6rem] font-medium tracking-[0.25em] text-[#96742f] uppercase"
            animate={reduceMotion ? undefined : { opacity: [0.45, 1, 0.45] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 2.2, ease: "easeInOut", repeat: Infinity }
            }
          >
            Scroll to explore
          </motion.span>
          <motion.span
            className="flex size-10 items-center justify-center rounded-full border border-gold/50 text-gold"
            aria-hidden="true"
            animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 1.5, ease: "easeInOut", repeat: Infinity }
            }
          >
            <ChevronDownIcon />
          </motion.span>
        </motion.div>
      </div>
    </motion.main>
  );
}

/** Small gold line-diamond-line flourish. */
function Flourish() {
  return (
    <svg
      width="84"
      height="10"
      viewBox="0 0 84 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 5 H31"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.6"
      />
      <path
        d="M82 5 H53"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.6"
      />
      <path d="M42 1 L46 5 L42 9 L38 5 Z" fill="currentColor" />
      <circle cx="33" cy="5" r="1.3" fill="currentColor" />
      <circle cx="51" cy="5" r="1.3" fill="currentColor" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
