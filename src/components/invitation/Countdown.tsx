"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion";
import { FloralCorner } from "@/components/invitation/FloralCorner";
import { wedding } from "@/config/wedding";

const TARGET = new Date(wedding.countdownTarget).getTime();

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getRemaining(): Remaining {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Countdown section — a live countdown to the wedding day, ticking every second.
 * Renders zeros on first paint to avoid a hydration mismatch, then starts once
 * mounted. Gently fades and slides in when scrolled into view.
 */
export function Countdown() {
  const [time, setTime] = useState<Remaining | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setTime(getRemaining()));
    const id = window.setInterval(() => setTime(getRemaining()), 1000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  const value = time ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const units = [
    { label: "Days", amount: value.days },
    { label: "Hours", amount: value.hours },
    { label: "Minutes", amount: value.minutes },
    { label: "Seconds", amount: value.seconds },
  ];

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden border-t border-border px-6 py-20 text-center">
      <FloralCorner className="pointer-events-none absolute -top-4 -left-4 w-32 sm:w-40" />
      <FloralCorner className="pointer-events-none absolute -right-4 -bottom-4 w-32 rotate-180 sm:w-40" />

      <Reveal className="flex w-full max-w-md flex-col items-center">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Countdown
        </h2>

        <span className="my-6 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-8 bg-gold/50" />
          <span className="size-1.5 rotate-45 bg-gold/70" />
          <span className="h-px w-8 bg-gold/50" />
        </span>

        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center rounded-xl border border-border bg-surface/60 px-2 py-4"
            >
              <span className="font-serif text-3xl text-ink tabular-nums sm:text-4xl">
                {pad(unit.amount)}
              </span>
              <span className="mt-1 text-xs tracking-[0.15em] text-muted uppercase">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
