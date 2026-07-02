"use client";

import { Reveal } from "@/components/motion";
import { FloralCorner } from "@/components/invitation/FloralCorner";
import { wedding } from "@/config/wedding";

/**
 * Wedding Details section — ceremony date, day, and venue in a premium editorial
 * layout. Gently fades and slides in when scrolled into view.
 */
export function WeddingDetails() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden border-t border-border px-6 py-20 text-center">
      <FloralCorner className="pointer-events-none absolute -top-4 -left-4 w-32 sm:w-40" />
      <FloralCorner className="pointer-events-none absolute -right-4 -bottom-4 w-32 rotate-180 sm:w-40" />

      <Reveal className="flex flex-col items-center">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Wedding Ceremony
        </h2>

        <span className="my-6 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-8 bg-gold/50" />
          <span className="size-1.5 rotate-45 bg-gold/70" />
          <span className="h-px w-8 bg-gold/50" />
        </span>

        <p className="font-serif text-2xl text-ink sm:text-3xl">
          {wedding.weddingDate}
        </p>
        <p className="mt-2 text-sm tracking-[0.2em] text-muted uppercase">
          Sunday
        </p>
        <p className="mt-3 font-serif text-xl text-ink sm:text-2xl">
          {wedding.weddingTime}
        </p>

        <p className="mt-10 font-serif text-xl text-ink sm:text-2xl">
          {wedding.venueName}
        </p>
      </Reveal>
    </section>
  );
}
