"use client";

import { Reveal } from "@/components/motion";
import { wedding } from "@/config/wedding";

/**
 * Thank You section — a closing message and signature from the couple. Gently
 * fades and slides in when scrolled into view.
 */
export function ThankYou() {
  return (
    <section className="flex min-h-dvh flex-col items-center justify-center border-t border-border px-6 py-20 text-center">
      <Reveal className="flex w-full max-w-md flex-col items-center">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Thank You
        </h2>

        <span className="my-6 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-8 bg-gold/50" />
          <span className="size-1.5 rotate-45 bg-gold/70" />
          <span className="h-px w-8 bg-gold/50" />
        </span>

        <p className="text-base leading-7 text-muted">
          Your presence is the greatest gift to us.
        </p>
        <p className="mt-4 text-base leading-7 text-muted">
          We look forward to celebrating together.
        </p>

        <p className="mt-10 font-serif text-xl text-ink">
          — {wedding.groomName}{" "}
          <span className="text-gold" aria-hidden="true">
            ♥
          </span>{" "}
          {wedding.brideName}
        </p>
      </Reveal>
    </section>
  );
}
