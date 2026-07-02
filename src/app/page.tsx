"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { OpeningScreen } from "@/components/invitation/OpeningScreen";
import { EnvelopeExperience } from "@/components/invitation/EnvelopeExperience";
import { ScrollExperience } from "@/components/invitation/ScrollExperience";

type Stage = "opening" | "envelope" | "invitation";

export default function Home() {
  const [stage, setStage] = useState<Stage>("opening");

  return (
    <div className="min-h-dvh bg-canvas">
      <AnimatePresence mode="wait">
        {stage === "opening" && (
          <OpeningScreen key="opening" onOpen={() => setStage("envelope")} />
        )}
        {stage === "envelope" && (
          <EnvelopeExperience
            key="envelope"
            onOpenInvitation={() => setStage("invitation")}
          />
        )}
        {stage === "invitation" && <ScrollExperience key="invitation" />}
      </AnimatePresence>
    </div>
  );
}
