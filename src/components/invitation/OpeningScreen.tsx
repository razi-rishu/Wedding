"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { EASE_OUT } from "@/components/motion/easing";
import { Monogram } from "@/components/invitation/Monogram";

type OpeningScreenProps = {
  /** Personalized guest name. Swap for dynamic guest data when available. */
  guestName?: string;
  /** Invoked when the guest opens the invitation (wired to the next screen later). */
  onOpen?: () => void;
};

/**
 * Full-screen opening that builds anticipation before the invitation appears.
 * Mobile-first, centered, on the warm ivory canvas with a subtle animated glow.
 */
export function OpeningScreen({
  guestName = "Our Dear Guest",
  onOpen,
}: OpeningScreenProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const rise = reduceMotion ? 0 : 20;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
      className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-canvas px-6 text-center"
    >
      <AmbientGlow reduceMotion={reduceMotion} />

      <motion.span
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.3 }}
        className="mb-6 text-gold"
        aria-hidden="true"
      >
        <Monogram className="h-20 w-20" />
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: rise }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.45 }}
        className="font-serif text-4xl font-medium tracking-tight text-balance text-ink sm:text-5xl"
      >
        A Special Invitation
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: rise }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.6 }}
        className="mt-5 max-w-md text-base leading-7 text-muted sm:text-lg"
      >
        Someone has chosen to share one of the most important moments of their
        life with you.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: rise }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.75 }}
        className="mt-8 flex flex-col items-center gap-3"
      >
        <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
        <p className="font-serif text-2xl text-ink">{guestName}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: 1.05 }}
        className="mt-10"
      >
        <Button
          variant="primary"
          size="lg"
          onClick={onOpen}
          className="transition-all duration-[250ms] ease-out hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(194,163,91,0.45)]"
        >
          Open Invitation
        </Button>
      </motion.div>
    </motion.main>
  );
}

function AmbientGlow({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10"
      aria-hidden="true"
    >
      <motion.div
        className="absolute top-[-12%] left-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--brand) 10%, transparent), transparent 70%)",
        }}
        initial={false}
        animate={
          reduceMotion
            ? undefined
            : { y: [0, 20, 0], scale: [1, 1.06, 1], opacity: [0.5, 0.75, 0.5] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 20, ease: "easeInOut", repeat: Infinity }
        }
      />
      <motion.div
        className="absolute right-[-8%] bottom-[-15%] h-[55vmin] w-[55vmin] rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--gold) 12%, transparent), transparent 70%)",
        }}
        initial={false}
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -16, 0],
                scale: [1, 1.08, 1],
                opacity: [0.45, 0.7, 0.45],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 24, ease: "easeInOut", repeat: Infinity }
        }
      />
    </div>
  );
}
