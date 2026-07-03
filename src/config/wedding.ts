/**
 * Single source of truth for the wedding's content. No database, CMS, or API —
 * update these values and the invitation reflects them without further code changes.
 */
export const wedding = {
  groomName: "Abdul Rashid",
  brideName: "Shabiya",
  weddingDate: "23 August 2026",
  weddingTime: "11:00 AM",
  /** Countdown target in local time (ISO without a zone = local). */
  countdownTarget: "2026-08-23T11:00:00",
  venueName: "Zain Convention Centre",
  venueAddress: "Kodakkallu",
  /** Google Maps link for the "Open in Google Maps" button. */
  mapsUrl: "https://maps.app.goo.gl/dDbfw2fEMDTTqirC9",
  /** Keyless Google Maps embed (interactive iframe) centered on the venue. */
  mapEmbedUrl:
    "https://maps.google.com/maps?q=11.0142552,75.9320994&z=16&output=embed",
  /** RSVP submissions POST here — a Google Apps Script web-app URL (ends in /exec). Empty disables sending. */
  rsvpEndpoint:
    "https://script.google.com/macros/s/AKfycbyh-0GbkXWXqqMgJ62W29XH-k-WwYCJHyEBsHGlcNEKUVt8QSzlFMltOLoNdpPnx7dvjA/exec",
  /** URL or /public path to an envelope Lottie JSON. Empty = the built-in CSS envelope. */
  envelopeLottie: "/envelope.json",
} as const;
