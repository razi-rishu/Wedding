import { wedding } from "@/config/wedding";

type MonogramProps = {
  /** Sizing utilities (e.g. `h-20 w-20`). Colour is inherited via currentColor. */
  className?: string;
};

/**
 * The couple's monogram — their initials framed in a gold crest with the house
 * diamond motif. A bespoke mark reused across the opening, the envelope
 * seal/liner, and the share card. Inherits colour from `currentColor` (set e.g.
 * `text-gold` on a parent); size via `className`. Initials come from the config
 * names, so the mark updates automatically if the couple changes.
 */
export function Monogram({ className }: MonogramProps) {
  const groomInitial = wedding.groomName.charAt(0).toUpperCase();
  const brideInitial = wedding.brideName.charAt(0).toUpperCase();

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      role="img"
      aria-label={`${groomInitial} and ${brideInitial} monogram`}
    >
      {/* double ring frame */}
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.25" />
      <circle
        cx="60"
        cy="60"
        r="47.5"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="0.75"
      />

      {/* diamond accents at the crest's crown and base */}
      <rect
        x="55.5"
        y="1.5"
        width="9"
        height="9"
        transform="rotate(45 60 6)"
        fill="currentColor"
      />
      <rect
        x="55.5"
        y="109.5"
        width="9"
        height="9"
        transform="rotate(45 60 114)"
        fill="currentColor"
      />

      {/* initials, separated by the house diamond */}
      <text
        x="40"
        y="76"
        textAnchor="middle"
        className="font-serif"
        fontSize="46"
        fill="currentColor"
      >
        {groomInitial}
      </text>
      <rect
        x="56.5"
        y="54.5"
        width="7"
        height="7"
        transform="rotate(45 60 58)"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <text
        x="80"
        y="76"
        textAnchor="middle"
        className="font-serif"
        fontSize="46"
        fill="currentColor"
      >
        {brideInitial}
      </text>
    </svg>
  );
}
