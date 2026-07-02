"use client";

import { useId } from "react";

/**
 * Stylized burgundy floral corner cluster (SVG stand-in). Natural flower colours;
 * the rest of the UI stays emerald/gold. Replace with a licensed transparent PNG
 * for a photorealistic match. Rotate 180 (via `className`) for the opposite corner.
 * IDs are per-instance so several clusters can render on one page without clashing.
 */
export function FloralCorner({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const leaf = `leaf-${uid}`;
  const bloom = `bloom-${uid}`;

  return (
    <svg
      viewBox="0 0 150 150"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <g id={leaf}>
          <path d="M0 0 Q9 -16 0 -34 Q-9 -16 0 0 Z" fill="#4a7059" />
          <path
            d="M0 -3 L0 -30"
            stroke="#2f4a3b"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
        </g>
        <g id={bloom}>
          <g fill="#a3435c">
            <ellipse cx="0" cy="-11" rx="6.5" ry="11" />
            <ellipse cx="0" cy="-11" rx="6.5" ry="11" transform="rotate(60)" />
            <ellipse cx="0" cy="-11" rx="6.5" ry="11" transform="rotate(120)" />
            <ellipse cx="0" cy="-11" rx="6.5" ry="11" transform="rotate(180)" />
            <ellipse cx="0" cy="-11" rx="6.5" ry="11" transform="rotate(240)" />
            <ellipse cx="0" cy="-11" rx="6.5" ry="11" transform="rotate(300)" />
          </g>
          <g fill="#7c2b40">
            <ellipse cx="0" cy="-6" rx="4" ry="7" transform="rotate(30)" />
            <ellipse cx="0" cy="-6" rx="4" ry="7" transform="rotate(90)" />
            <ellipse cx="0" cy="-6" rx="4" ry="7" transform="rotate(150)" />
            <ellipse cx="0" cy="-6" rx="4" ry="7" transform="rotate(210)" />
            <ellipse cx="0" cy="-6" rx="4" ry="7" transform="rotate(270)" />
            <ellipse cx="0" cy="-6" rx="4" ry="7" transform="rotate(330)" />
          </g>
          <circle r="4.5" fill="#5a1e2f" />
          <circle r="1.6" fill="#c2a35b" />
        </g>
      </defs>

      <use
        href={`#${leaf}`}
        transform="translate(80,54) rotate(45) scale(1.15)"
      />
      <use
        href={`#${leaf}`}
        transform="translate(58,76) rotate(80) scale(0.95)"
      />
      <use
        href={`#${leaf}`}
        transform="translate(98,44) rotate(18) scale(0.8)"
      />
      <use
        href={`#${leaf}`}
        transform="translate(44,58) rotate(-12) scale(0.75)"
      />

      <use href={`#${bloom}`} transform="translate(46,46) scale(1.2)" />
      <use href={`#${bloom}`} transform="translate(84,72) scale(0.82)" />
      <use href={`#${bloom}`} transform="translate(30,76) scale(0.62)" />

      <circle cx="66" cy="30" r="1.6" fill="#c2a35b" />
      <circle cx="100" cy="66" r="1.4" fill="#c2a35b" />
      <circle cx="28" cy="52" r="1.3" fill="#c2a35b" />
    </svg>
  );
}
