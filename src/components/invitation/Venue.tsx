"use client";

import { QRCodeSVG } from "qrcode.react";
import { Reveal } from "@/components/motion";
import { buttonVariants } from "@/components/ui";
import { wedding } from "@/config/wedding";

/**
 * Venue section — venue name and locality, an embedded interactive map, a
 * scan-for-directions QR code, and a maps button. All content is driven by the
 * wedding config. Gently fades and slides in when scrolled into view.
 */
export function Venue() {
  return (
    <section className="flex min-h-dvh flex-col items-center justify-center border-t border-border px-6 py-20 text-center">
      <Reveal className="flex w-full max-w-md flex-col items-center">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Venue
        </h2>

        <span className="my-6 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-8 bg-gold/50" />
          <span className="size-1.5 rotate-45 bg-gold/70" />
          <span className="h-px w-8 bg-gold/50" />
        </span>

        <p className="font-serif text-2xl text-ink sm:text-3xl">
          {wedding.venueName}
        </p>
        <p className="mt-2 text-sm tracking-wide text-muted">
          {wedding.venueAddress}
        </p>

        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl border border-border shadow-sm">
          <iframe
            src={wedding.mapEmbedUrl}
            title={`Map to ${wedding.venueName}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>

        <div className="mt-6 flex size-32 items-center justify-center overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          <QRCodeSVG
            value={wedding.mapsUrl}
            size={112}
            fgColor="#211b1a"
            bgColor="#ffffff"
            title="Scan for directions to the venue"
          />
        </div>
        <p className="mt-3 text-xs tracking-wide text-muted">
          Scan for directions
        </p>

        <div className="mt-8">
          <a
            href={wedding.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            Open in Google Maps
          </a>
        </div>
      </Reveal>
    </section>
  );
}
