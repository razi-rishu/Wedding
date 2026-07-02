/**
 * Guest analytics foundation. Placeholder tracking only — these currently log to
 * the console. No backend, database, or API is connected.
 */

export type RsvpStatus = "yes" | "maybe" | "no";

export function trackInvitationOpened(): void {
  console.info("[analytics] invitation opened");
}

export function trackRSVP(status: RsvpStatus): void {
  console.info("[analytics] rsvp", status);
}
