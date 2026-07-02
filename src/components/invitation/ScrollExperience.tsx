"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { InvitationCard } from "@/components/invitation/InvitationCard";
import { WeddingDetails } from "@/components/invitation/WeddingDetails";
import { Countdown } from "@/components/invitation/Countdown";
import { Venue } from "@/components/invitation/Venue";
import { Rsvp } from "@/components/invitation/Rsvp";
import { ThankYou } from "@/components/invitation/ThankYou";
import { cn } from "@/lib/utils/cn";
import { trackInvitationOpened } from "@/lib/analytics";

/**
 * Premium scroll experience. The invitation is the first screen; once it has
 * fully expanded, native vertical scrolling unlocks to reveal the sections
 * below. The Invitation Expansion itself is untouched. Respects
 * prefers-reduced-motion.
 */
export function ScrollExperience() {
  const reduceMotion = useReducedMotion() ?? false;
  const [scrollEnabled, setScrollEnabled] = useState(false);
  const openedRef = useRef(false);

  useEffect(() => {
    const delay = reduceMotion ? 700 : 1700;
    const timer = window.setTimeout(() => {
      setScrollEnabled(true);
      if (!openedRef.current) {
        openedRef.current = true;
        trackInvitationOpened();
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <div className="relative h-dvh">
      <div
        className={cn(
          "h-full scroll-smooth bg-canvas",
          scrollEnabled ? "overflow-y-auto" : "overflow-hidden",
        )}
      >
        <InvitationCard />

        <WeddingDetails />

        <Countdown />

        <Venue />

        <Rsvp />

        <ThankYou />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-canvas to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
