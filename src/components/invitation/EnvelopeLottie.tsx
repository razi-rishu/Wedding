"use client";

import { useEffect, useRef, useState } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/components/motion/easing";
import { wedding } from "@/config/wedding";

// Load the WASM renderer from the CDN, pinned to the installed version.
DotLottie.setWasmUrl(
  "https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web@0.75.0/dist/dotlottie-player.wasm",
);

type Props = {
  /** Called when the guest taps the opened envelope to reveal the invitation. */
  onOpenInvitation?: () => void;
};

type Stage = "closed" | "opening" | "ready";

/**
 * dotLottie-driven envelope. Renders `wedding.envelopeLottie` (a `.lottie`/`.json`
 * URL or /public path) to a canvas; the first tap plays it, a second tap opens the
 * full invitation. Falls back to letting the tap reveal if the file can't load, and
 * honours prefers-reduced-motion by jumping to the last frame. Swap-in for the CSS
 * envelope — the reveal, RSVP, and analytics are untouched.
 */
export function EnvelopeLottie({ onOpenInvitation }: Props) {
  const reduceMotion = useReducedMotion() ?? false;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<DotLottie | null>(null);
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

    const handleLoad = () => {
      setLoaded(true);
      if (reduceMotion) {
        dot.setFrame(Math.max(0, dot.totalFrames - 1));
        setStage("ready");
      }
    };
    dot.addEventListener("load", handleLoad);
    dot.addEventListener("complete", () => setStage("ready"));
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

      <p className="mt-8 text-sm tracking-wide text-muted">
        {stage === "ready" ? "Tap to open the invitation" : "Tap the envelope"}
      </p>
    </motion.div>
  );
}
