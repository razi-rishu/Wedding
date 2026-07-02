"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/components/motion/easing";
import { Monogram } from "@/components/invitation/Monogram";

const FLAP_EASE: [number, number, number, number] = [0.6, 0, 0.3, 1];

const IVORY_PAPER =
  "linear-gradient(155deg, #fdfaf4 0%, #f6efe2 55%, #efe6d5 100%)";
const CARD_PAPER = "linear-gradient(160deg, #fffdf8, #f4ecdd)";
const CARD_SHADOW_REST = "0 8px 18px -8px rgba(74,57,32,0.32)";
const CARD_SHADOW_OUT = "0 22px 44px -14px rgba(74,57,32,0.45)";
const GOLD_SEAL =
  "radial-gradient(circle at 36% 30%, #ecdaa8 0%, #c8ab63 52%, #a2823f 100%)";

const PAPER_TEXTURE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E\")";

type EnvelopeExperienceProps = {
  /** Called when the guest taps the revealed card to open the full invitation. */
  onOpenInvitation?: () => void;
};

/**
 * Luxury ivory envelope tied with an emerald satin bow and a gold monogram seal.
 * Tapping the bow slides the ribbon away; the seal lingers, then the flap rotates
 * open to reveal an emerald liner with the gold crest, and the "You are cordially
 * invited" card slides out about a third before stopping. Tapping the card then
 * opens the full invitation. Respects prefers-reduced-motion.
 */
export function EnvelopeExperience({
  onOpenInvitation,
}: EnvelopeExperienceProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [opened, setOpened] = useState(false);
  const [flapBehind, setFlapBehind] = useState(false);
  const [readyToExpand, setReadyToExpand] = useState(false);
  const [revealing, setRevealing] = useState(false);

  function handleOpen() {
    if (opened) return;
    setOpened(true);
    if (reduceMotion) {
      setFlapBehind(true);
      window.setTimeout(() => setReadyToExpand(true), 500);
    } else {
      window.setTimeout(() => setFlapBehind(true), 1400);
      window.setTimeout(() => setReadyToExpand(true), 2600);
    }
  }

  function handleReveal() {
    if (!readyToExpand || revealing) return;
    setRevealing(true);
    window.setTimeout(() => onOpenInvitation?.(), reduceMotion ? 150 : 600);
  }

  return (
    <motion.div
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-canvas px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0.2 : 0.4, ease: EASE_OUT }}
    >
      <motion.div
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: reduceMotion ? 0.3 : 0.9,
          ease: EASE_OUT,
          delay: reduceMotion ? 0.2 : 0.7,
        }}
      >
        <div
          className="relative isolate aspect-[10/7] w-[min(28rem,92vw)]"
          style={{ perspective: "1300px" }}
        >
          {/* envelope back + drop shadow */}
          <div
            className="absolute inset-0 rounded-xl"
            style={{
              background: IVORY_PAPER,
              boxShadow:
                "0 30px 60px -30px rgba(74,57,32,0.35), 0 8px 20px -12px rgba(74,57,32,0.18)",
            }}
            aria-hidden="true"
          />

          {/* the invitation teaser card — auto-slides up, then tap to reveal */}
          <motion.button
            type="button"
            onClick={handleReveal}
            disabled={!readyToExpand || revealing}
            aria-label="Open the invitation"
            className="absolute inset-x-[11%] top-[6%] bottom-[6%] z-10 cursor-pointer overflow-hidden rounded-md border-0 p-0 text-center focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:outline-none disabled:cursor-default"
            style={{ background: CARD_PAPER }}
            initial={false}
            animate={{
              y: revealing ? "-125%" : opened ? "-60%" : "0%",
              scale: revealing ? 1.02 : 1,
              boxShadow: opened ? CARD_SHADOW_OUT : CARD_SHADOW_REST,
            }}
            transition={
              reduceMotion
                ? { duration: revealing ? 0.2 : 0 }
                : {
                    type: "spring",
                    visualDuration: 0.85,
                    bounce: 0.18,
                    delay: opened && !revealing ? 1.7 : 0,
                  }
            }
            whileHover={
              readyToExpand && !revealing ? { scale: 1.015 } : undefined
            }
            whileTap={readyToExpand && !revealing ? { scale: 0.99 } : undefined}
          >
            <span className="pointer-events-none absolute inset-[7px] rounded-sm border border-gold/50" />
            <CardCorner className="pointer-events-none absolute top-[7px] left-[7px] w-5 text-gold/80" />
            <CardCorner className="pointer-events-none absolute top-[7px] right-[7px] w-5 -scale-x-100 text-gold/80" />
            <span className="pointer-events-none absolute inset-x-0 top-[6%] flex flex-col items-center px-6">
              <span className="font-serif text-[0.95rem] text-[#96742f] sm:text-lg">
                You are cordially invited
              </span>
              <span className="my-1.5 h-px w-14 bg-gold/60" />
              <span className="max-w-[15rem] text-[0.68rem] leading-[1.35] text-muted sm:text-[0.8rem]">
                Together with our families, we invite you to celebrate our
                wedding ceremony.
              </span>
              <span className="mt-2 text-[0.6rem] font-medium tracking-[0.2em] text-[#96742f] uppercase sm:text-[0.68rem]">
                Tap to open
              </span>
            </span>
          </motion.button>

          {/* envelope front — a solid panel; nothing shows through when closed */}
          <div
            className="absolute inset-0 z-20 overflow-hidden rounded-xl border border-border"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id="ev-front" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f8f1e4" />
                  <stop offset="100%" stopColor="#eadfcb" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" fill="url(#ev-front)" />
              <path
                d="M0 100 L50 74 L100 100"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="1"
                strokeOpacity="0.35"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* flap: front ivory face / back emerald liner + gold crest */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[58%] origin-top"
            style={{
              transformStyle: "preserve-3d",
              zIndex: flapBehind ? 5 : 30,
            }}
            aria-hidden="true"
            initial={false}
            animate={
              reduceMotion
                ? { opacity: opened ? 0 : 1 }
                : { rotateX: opened ? 180 : 0 }
            }
            transition={{
              duration: reduceMotion ? 0.3 : 1.4,
              ease: FLAP_EASE,
              delay: reduceMotion ? 0 : 0.7,
            }}
          >
            <div
              className="absolute inset-0"
              style={{ backfaceVisibility: "hidden" }}
            >
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient id="ev-flap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f7efe1" />
                    <stop offset="100%" stopColor="#fdfaf4" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 0 L100 0 L50 100 Z"
                  fill="url(#ev-flap)"
                  stroke="var(--gold)"
                  strokeWidth="1"
                  strokeOpacity="0.55"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
              }}
            >
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient id="ev-liner" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1f6b50" />
                    <stop offset="100%" stopColor="#16563f" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 0 L100 0 L50 100 Z"
                  fill="url(#ev-liner)"
                  stroke="var(--gold)"
                  strokeWidth="1"
                  strokeOpacity="0.4"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="absolute inset-x-0 top-[15%] flex justify-center text-gold">
                <Monogram className="h-11 w-11" />
              </div>
            </div>
          </motion.div>

          {/* paper grain */}
          <div
            className="pointer-events-none absolute inset-0 z-[35] rounded-xl opacity-[0.06] mix-blend-multiply"
            style={{
              backgroundImage: PAPER_TEXTURE,
              backgroundSize: "160px 160px",
            }}
            aria-hidden="true"
          />

          {/* emerald satin bow — the tap target; slides away on open */}
          <div
            className="absolute inset-0 z-40 flex items-center justify-center"
            style={{ pointerEvents: "none" }}
          >
            <motion.button
              type="button"
              onClick={handleOpen}
              disabled={opened}
              aria-label="Tap the ribbon to open the envelope"
              className="w-[60%] rounded-lg focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none"
              style={{ pointerEvents: opened ? "none" : "auto" }}
              initial={false}
              animate={{
                y: opened ? (reduceMotion ? "0%" : "-130%") : "0%",
                opacity: opened ? 0 : 1,
              }}
              transition={{
                duration: reduceMotion ? 0.3 : 0.8,
                ease: EASE_OUT,
              }}
              whileHover={opened ? undefined : { scale: 1.03 }}
              whileTap={opened ? undefined : { scale: 0.97 }}
            >
              <Bow />
            </motion.button>
          </div>

          {/* gold monogram seal — lingers after the bow, then fades */}
          <motion.div
            className="pointer-events-none absolute top-1/2 left-1/2 z-[41] -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: opened ? 0 : 1,
              scale: opened && !reduceMotion ? 0.9 : 1,
            }}
            transition={{
              duration: reduceMotion ? 0.3 : 0.4,
              ease: EASE_OUT,
              delay: opened && !reduceMotion ? 0.5 : 0,
            }}
          >
            <div
              className="flex size-16 items-center justify-center rounded-full text-brand shadow-[0_4px_10px_-4px_rgba(74,57,32,0.5)] ring-1 ring-[#a2823f]/60"
              style={{ background: GOLD_SEAL }}
            >
              <Monogram className="h-9 w-9" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.p
        className="mt-10 text-sm tracking-wide text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: !opened || readyToExpand ? 1 : 0 }}
        transition={{
          duration: reduceMotion ? 0.3 : 0.5,
          ease: EASE_OUT,
          delay: opened || reduceMotion ? 0 : 1.5,
        }}
        aria-hidden={opened && !readyToExpand}
      >
        {readyToExpand ? "Tap the card to open" : "Tap the ribbon"}
      </motion.p>
    </motion.div>
  );
}

/** Emerald satin bow drawn as SVG — two loops, a knot, and two notched tails. */
function Bow() {
  return (
    <svg
      viewBox="0 0 140 120"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bow-loop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#134e39" />
          <stop offset="45%" stopColor="#1f6b50" />
          <stop offset="62%" stopColor="#3f9c78" />
          <stop offset="80%" stopColor="#1f6b50" />
          <stop offset="100%" stopColor="#134e39" />
        </linearGradient>
        <linearGradient id="bow-tail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1f6b50" />
          <stop offset="100%" stopColor="#134e39" />
        </linearGradient>
        <radialGradient id="bow-knot" cx="50%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#2c8464" />
          <stop offset="100%" stopColor="#124a36" />
        </radialGradient>
      </defs>

      <path
        d="M64 54 C 60 78, 55 92, 48 110 L 57 103 L 62 114 L 72 60 Z"
        fill="url(#bow-tail)"
      />
      <path
        d="M76 54 C 80 78, 85 92, 92 110 L 83 103 L 78 114 L 68 60 Z"
        fill="url(#bow-tail)"
      />

      <path
        d="M70 44 C 44 22, 12 32, 22 54 C 30 70, 56 62, 70 52 Z"
        fill="url(#bow-loop)"
      />
      <path
        d="M70 44 C 96 22, 128 32, 118 54 C 110 70, 84 62, 70 52 Z"
        fill="url(#bow-loop)"
      />

      <path
        d="M68 48 C 54 43, 40 47, 31 55"
        stroke="#0f4030"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M72 48 C 86 43, 100 47, 109 55"
        stroke="#0f4030"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <rect x="60" y="40" width="20" height="18" rx="6" fill="url(#bow-knot)" />
    </svg>
  );
}

/** Small gold corner flourish for the invitation card. */
function CardCorner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 13 L3 3 L13 3"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M6 6 C 12 6, 15 9, 16 14"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.7"
      />
      <circle cx="3" cy="3" r="1.2" fill="currentColor" />
    </svg>
  );
}
