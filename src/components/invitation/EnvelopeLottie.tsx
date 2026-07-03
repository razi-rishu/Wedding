"use client";

import { useEffect, useRef, useState } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/components/motion/easing";
import { wedding } from "@/config/wedding";

// Load the WASM renderer from the CDN, pinned to the installed version.
DotLottie.setWasmUrl(
  "https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web@0.75.0/dist/dotlottie-player.wasm",
);

// The animation loops open→closed; freeze it here so it stays open with the
// letter out, and overlay the invitation message on that letter.
const OPEN_FRAME = 77;

type Props = {
  /** Called when the guest taps the opened envelope to reveal the invitation. */
  onOpenInvitation?: () => void;
};

type Stage = "closed" | "opening" | "ready";

/**
 * dotLottie-driven envelope. Tapping plays the open animation and freezes it with
 * the letter out; the teaser message fades onto the letter, and a second tap opens
 * the full invitation. Reduced-motion jumps to the open frame; a load failure still
 * lets the tap reveal. Reveal, RSVP, and analytics are untouched.
 */
export function EnvelopeLottie({ onOpenInvitation }: Props) {
  const reduceMotion = useReducedMotion() ?? false;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<DotLottie | null>(null);
  const readyRef = useRef(false);
  const [stage, setStage] = useState<Stage>("closed");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !wedding.envelopeLottie) return;

    const dot = new DotLottie({
      canvas,
      src: wedding.envelopeLottie,
      autoplay: false,
      loop: false,
    });
    dotRef.current = dot;

    const settleOpen = () => {
      if (readyRef.current) return;
      readyRef.current = true;
      dot.pause();
      setStage("ready");
    };

    dot.addEventListener("load", () => {
      setLoaded(true);
      if (reduceMotion) {
        dot.setFrame(OPEN_FRAME);
        settleOpen();
      }
    });
    dot.addEventListener("frame", () => {
      if (dot.currentFrame >= OPEN_FRAME) settleOpen();
    });
    dot.addEventListener("complete", settleOpen);
    dot.addEventListener("loadError", () => setStage("ready"));

    const resize = new ResizeObserver(() => dot.resize());
    resize.observe(canvas);

    return () => {
      resize.disconnect();
      dot.destroy();
      dotRef.current = null;
    };
  }, [reduceMotion]);

  function handleTap() {
    if (stage === "ready") {
      onOpenInvitation?.();
      return;
    }
    if (stage !== "closed") return;
    if (reduceMotion || !dotRef.current) {
      setStage("ready");
      return;
    }
    setStage("opening");
    dotRef.current.setSpeed(0.9);
    dotRef.current.play();
  }

  return (
    <motion.div
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-canvas px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0.2 : 0.4, ease: EASE_OUT }}
    >
      <div className="relative aspect-square w-[min(26rem,86vw)]">
        <canvas ref={canvasRef} className="h-full w-full" />
        {!loaded ? (
          <div className="absolute inset-0 animate-pulse rounded-xl bg-surface/60" />
        ) : null}

        <AnimatePresence>
          {stage === "ready" ? (
            <motion.div
              key="msg"
              className="pointer-events-none absolute inset-x-0 top-[40%] flex flex-col items-center px-6 text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.15 }}
            >
              <p className="font-serif text-base text-[#8a6a2c] sm:text-lg">
                You are cordially invited
              </p>
              <span className="my-2 h-px w-12 bg-gold/60" aria-hidden="true" />
              <p className="max-w-[12rem] text-[0.7rem] leading-snug text-ink/80 sm:text-[0.82rem]">
                Together with our families, we invite you to celebrate our
                wedding ceremony.
              </p>
              <span className="mt-3 text-[0.6rem] font-medium tracking-[0.2em] text-[#8a6a2c] uppercase sm:text-xs">
                Tap to open
              </span>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <button
          type="button"
          onClick={handleTap}
          disabled={stage === "opening"}
          aria-label={
            stage === "ready"
              ? "Open the invitation"
              : "Tap to open the envelope"
          }
          className="absolute inset-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none disabled:cursor-default"
        />
      </div>

      <p className="mt-6 text-sm tracking-wide text-muted">
        {stage === "ready" ? "Tap to open the invitation" : "Tap the envelope"}
      </p>
    </motion.div>
  );
}
