import React from "react";
import { cn } from "./cn.js";

/**
 * BottleFigure
 *
 * An editorial line drawing of a single amber apothecary bottle. Flat fills
 * only — no gradient, no shadow. When `accent` is set the glass carries the
 * warm brown; that is deliberately the one-per-view accent on any page that
 * shows the hero bottle, so nothing else should also be accent-colored.
 *
 * The label text is real, so the same figure stands in for any product.
 */
export function BottleFigure({
  label = "Apotheca",
  line1 = "Magnesium",
  line2 = "Glycinate",
  caption,
  accent = true,
  className,
}) {
  const glass = accent ? "#7A5C3F" : "#2A2A2A";

  return (
    <figure className={cn("flex flex-col items-center", className)}>
      <svg
        viewBox="0 0 240 360"
        role="img"
        aria-label={`${label} ${line1} ${line2} bottle`}
        className="h-auto w-full max-w-[280px]"
      >
        {/* Cap */}
        <rect x="92" y="10" width="56" height="30" fill="#1A1A1A" />
        <rect x="92" y="36" width="56" height="6" fill="#0E0E0E" />
        {/* Neck */}
        <rect x="100" y="42" width="40" height="20" fill={glass} />
        {/* Shoulder + body */}
        <path
          d="M100 62 C100 62 62 72 62 108 L62 322 Q62 336 76 336 L164 336 Q178 336 178 322 L178 108 C178 72 140 62 140 62 Z"
          fill={glass}
        />
        {/* Faint fill-line, flat (contents level) */}
        <rect x="62" y="150" width="116" height="1" fill="#0E0E0E" opacity="0.18" />

        {/* Paper label */}
        <rect
          x="74"
          y="176"
          width="92"
          height="132"
          fill="#FAFAF7"
          stroke="#E5E2DA"
          strokeWidth="1"
        />
        {/* Label rules */}
        <line x1="86" y1="196" x2="154" y2="196" stroke="#0E0E0E" strokeWidth="1" />
        <text
          x="120"
          y="216"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="15"
          fill="#0E0E0E"
          letterSpacing="0.5"
        >
          {label}
        </text>
        <text
          x="120"
          y="244"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="17"
          fill="#0E0E0E"
        >
          {line1}
        </text>
        <text
          x="120"
          y="264"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="17"
          fill="#0E0E0E"
        >
          {line2}
        </text>
        <line x1="86" y1="284" x2="154" y2="284" stroke="#E5E2DA" strokeWidth="1" />
        <text
          x="120"
          y="298"
          textAnchor="middle"
          fontFamily="'Inter', system-ui, sans-serif"
          fontSize="6.5"
          letterSpacing="1.4"
          fill="#6B6B6B"
        >
          THIRD-PARTY TESTED
        </text>
      </svg>
      {caption && (
        <figcaption className="mt-4 font-body text-xs uppercase tracking-wider text-ink-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export default BottleFigure;
