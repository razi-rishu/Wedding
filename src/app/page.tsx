"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "motion/react";
import { OpeningScreen } from "@/components/invitation/OpeningScreen";
import { EnvelopeExperience } from "@/components/invitation/EnvelopeExperience";
import { ScrollExperience } from "@/components/invitation/ScrollExperience";
import { wedding } from "@/config/wedding";

// Lazy — the Lottie runtime only loads when an envelope animation is configured.
const EnvelopeLottie = dynamic(
  () =>
    import("@/components/invitation/EnvelopeLottie").then(
      (m) => m.EnvelopeLottie,
    ),
  { ssr: false },
);

type Stage = "opening" | "envelope" | "invitation";

export default function Home() {
  const [stage, setStage] = useState<Stage>("opening");

  return (
    <div className="min-h-dvh bg-canvas">
      <AnimatePresence mode="wait">
        {stage === "opening" && (
          <OpeningScreen key="opening" onOpen={() => setStage("envelope")} />
        )}
        {stage === "envelope" &&
          (wedding.envelopeLottie ? (
            <EnvelopeLottie
              key="envelope"
              onOpenInvitation={() => setStage("invitation")}
            />
          ) : (
            <EnvelopeExperience
              key="envelope"
              onOpenInvitation={() => setStage("invitation")}
            />
          ))}
        {stage === "invitation" && <ScrollExperience key="invitation" />}
      </AnimatePresence>
    </div>
  );
}
