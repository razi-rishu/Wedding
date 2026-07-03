"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/components/motion/easing";
import { wedding } from "@/config/wedding";

// Load the WASM renderer from the CDN, pinned to the installed version.
DotLottie.setWasmUrl(
  "https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web@0.75.0/dist/dotlottie-player.wasm",
);

// The animation loops open→closed; once it reaches the open state we auto-advance.
const OPEN_FRAME = 77;

type Props = {
  /** Called to fade into the full invitation once the envelope has opened. */
  onOpenInvitation?: () => void;
};

/**
 * dotLottie-driven envelope. Tapping plays the open animation once; when the
 * envelope reaches its open state it automatically fades into the full invitation
 * — no overlay text, no second tap. Reduced-motion / a load failure skip straight
 * to the reveal. Reveal, RSVP, and analytics are untouched.
 */
export function EnvelopeLottie({ onOpenInvitation }: Props) {
  const reduceMotion = useReducedMotion() ?? false;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<DotLottie | null>(null);
  const onOpenRef = useRef(onOpenInvitation);
  const revealedRef = useRef(false);
  const [opened, setOpened] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    onOpenRef.current = onOpenInvitation;
  }, [onOpenInvitation]);

  const reveal = useCallback((delay: number) => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    dotRef.current?.pause();
    window.setTimeout(() => onOpenRef.current?.(), delay);
  }, []);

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

    dot.addEventListener("load", () => setLoaded(true));
    dot.addEventListener("frame", () => {
      if (dot.currentFrame >= OPEN_FRAME) reveal(400);
    });
    dot.addEventListener("complete", () => reveal(0));

    const resize = new ResizeObserver(() => dot.resize());
    resize.observe(canvas);

    return () => {
      resize.disconnect();
      dot.destroy();
      dotRef.current = null;
    };
  }, [reveal]);

  function handleTap() {
    if (opened) return;
    setOpened(true);
    if (reduceMotion || !dotRef.current) {
      reveal(0);
      return;
    }
    dotRef.current.setSpeed(0.9);
    dotRef.current.play();
    // safety net: always reach the invitation even if the frame event misfires
    window.setTimeout(() => reveal(0), 5000);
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
        {!opened ? (
          <button
            type="button"
            onClick={handleTap}
            aria-label="Tap to open the envelope"
            className="absolute inset-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          />
        ) : null}
      </div>

      <motion.p
        className="mt-6 text-sm tracking-wide text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 0 : 1 }}
        transition={{ duration: reduceMotion ? 0.2 : 0.5, ease: EASE_OUT }}
      >
        Tap to open the envelope
      </motion.p>
    </motion.div>
  );
}
