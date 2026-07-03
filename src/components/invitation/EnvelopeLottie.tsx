"use client";

import { useEffect, useRef, useState } from "react";
import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/components/motion/easing";
import { wedding } from "@/config/wedding";

type Props = {
  /** Called when the guest taps the opened envelope to reveal the invitation. */
  onOpenInvitation?: () => void;
};

type Stage = "closed" | "opening" | "ready";

/**
 * Lottie-driven envelope. Loads the animation from `wedding.envelopeLottie`
 * (a URL or a /public path); the first tap plays it, a second tap opens the full
 * invitation. Falls back gracefully if the file can't load, and honours
 * prefers-reduced-motion by jumping straight to the opened frame. This is a swap
 * for the CSS envelope — the reveal, RSVP, and analytics are untouched.
 */
export function EnvelopeLottie({ onOpenInvitation }: Props) {
  const reduceMotion = useReducedMotion() ?? false;
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const [data, setData] = useState<object | null>(null);
  const [stage, setStage] = useState<Stage>("closed");

  useEffect(() => {
    let active = true;
    fetch(wedding.envelopeLottie)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("failed"))))
      .then((json) => active && setData(json))
      .catch(() => active && setStage("ready")); // let the tap still reveal
    return () => {
      active = false;
    };
  }, []);

  function handleOpen() {
    if (stage !== "closed") return;
    if (reduceMotion || !data) {
      setStage("ready");
      return;
    }
    setStage("opening");
    lottieRef.current?.setSpeed(0.9);
    lottieRef.current?.play();
  }

  return (
    <motion.div
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-canvas px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0.2 : 0.4, ease: EASE_OUT }}
    >
      <div className="relative w-[min(30rem,92vw)]">
        {data ? (
          <Lottie
            lottieRef={lottieRef}
            animationData={data}
            autoplay={false}
            loop={false}
            onComplete={() => setStage("ready")}
            onDOMLoaded={() => {
              if (reduceMotion) {
                const frames = lottieRef.current?.getDuration(true) ?? 1;
                lottieRef.current?.goToAndStop(Math.max(0, frames - 1), true);
                setStage("ready");
              }
            }}
          />
        ) : (
          <div className="aspect-[10/7] w-full animate-pulse rounded-xl bg-surface/60" />
        )}

        <button
          type="button"
          onClick={stage === "ready" ? onOpenInvitation : handleOpen}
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
