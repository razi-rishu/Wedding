"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui";
import { wedding } from "@/config/wedding";
import { trackRSVP, type RsvpStatus } from "@/lib/analytics";

const OPTIONS: { label: string; value: RsvpStatus }[] = [
  { label: "Will Attend", value: "yes" },
  { label: "Maybe", value: "maybe" },
  { label: "Unable to Attend", value: "no" },
];

const STATUS_LABEL: Record<RsvpStatus, string> = {
  yes: "Will Attend",
  maybe: "Maybe",
  no: "Unable to Attend",
};

const fieldClass =
  "w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-ink transition placeholder:text-muted/50 focus:border-brand focus:ring-2 focus:ring-brand/25 focus:outline-none";

/**
 * RSVP section — a form (name, attendance, guests, message) that posts responses
 * to the Google Apps Script web app in `wedding.rsvpEndpoint` and logs the choice
 * through the analytics foundation. If no endpoint is set, it still confirms
 * locally. No secrets live in the client.
 */
export function Rsvp() {
  const [status, setStatus] = useState<RsvpStatus | null>(null);
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const attending = status === "yes" || status === "maybe";

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!status) {
      setError("Please choose an option above.");
      return;
    }
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    setError(null);
    setSubmitting(true);
    trackRSVP(status);

    try {
      if (wedding.rsvpEndpoint) {
        await fetch(wedding.rsvpEndpoint, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            name: name.trim(),
            status: STATUS_LABEL[status],
            guests: attending ? guests : "",
            message: message.trim(),
            submittedAt: new Date().toISOString(),
          }),
        });
      }
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="flex min-h-dvh flex-col items-center justify-center border-t border-border px-6 py-20 text-center">
      <Reveal className="flex w-full max-w-sm flex-col items-center">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          RSVP
        </h2>

        <span className="my-6 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-8 bg-gold/50" />
          <span className="size-1.5 rotate-45 bg-gold/70" />
          <span className="h-px w-8 bg-gold/50" />
        </span>

        {submitted ? (
          <div role="status" className="flex flex-col items-center">
            <p className="font-serif text-2xl text-ink">
              Thank you, {name.trim() || "friend"}.
            </p>
            <p className="mt-3 text-base leading-7 text-muted">
              Your response has been noted. We cannot wait to celebrate with
              you.
            </p>
          </div>
        ) : (
          <>
            <p className="text-base leading-7 text-muted">
              Kindly let us know if you will be joining us.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex w-full flex-col gap-5 text-left"
              noValidate
            >
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="mb-1.5 block text-sm text-muted"
                >
                  Your name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ayesha & family"
                  className={fieldClass}
                />
              </div>

              <div>
                <span className="mb-2 block text-sm text-muted">
                  Will you attend?
                </span>
                <div className="flex flex-col gap-2">
                  {OPTIONS.map((option) => (
                    <Button
                      key={option.value}
                      type="button"
                      variant={status === option.value ? "primary" : "outline"}
                      onClick={() => setStatus(option.value)}
                      aria-pressed={status === option.value}
                      className="w-full transition active:scale-[0.98]"
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>

              {attending ? (
                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="mb-1.5 block text-sm text-muted"
                  >
                    Number of guests (including you)
                  </label>
                  <input
                    id="rsvp-guests"
                    type="number"
                    min="1"
                    max="20"
                    inputMode="numeric"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className={fieldClass}
                  />
                </div>
              ) : null}

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="mb-1.5 block text-sm text-muted"
                >
                  A note for the couple (optional)
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your warm wishes…"
                  className={`${fieldClass} resize-none`}
                />
              </div>

              {error ? (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              ) : null}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={submitting}
                className="w-full"
              >
                {submitting ? "Sending…" : "Send RSVP"}
              </Button>
            </form>

            <p className="mt-8 text-sm text-muted">
              We look forward to celebrating with you.
            </p>
          </>
        )}
      </Reveal>
    </section>
  );
}
