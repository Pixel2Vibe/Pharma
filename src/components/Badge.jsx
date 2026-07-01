import React from "react";
import { cn } from "./cn.js";

/**
 * Badge
 *
 * Certification / trust marks — NSF, USP, Clean Label Project — and status
 * signals. Rectangular hairline chip, uppercase, letter-spaced. No fill by
 * default so a row of certs reads as a quiet ledger, not a sticker sheet.
 *
 * tone
 *  - "default" : ink hairline (certifications)
 *  - "good"    : signal-good (verified / in range)
 *  - "warn"    : signal-warn (advisory / out of range)
 *  - "solid"   : filled ink (rare emphasis)
 */
const TONES = {
  default: "border-rule text-ink-700",
  good: "border-signal-good text-signal-good",
  warn: "border-signal-warn text-signal-warn",
  solid: "border-ink-900 bg-ink-900 text-paper-50",
};

/** Known third-party certifications, for convenience + consistent labels. */
export const CERTIFICATIONS = {
  nsf: "NSF Certified",
  usp: "USP Verified",
  cleanLabel: "Clean Label Project",
  gmp: "cGMP",
  nonGmo: "Non-GMO",
};

export function Badge({ tone = "default", className, children, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-none border px-1 py-px",
        "font-body text-xs uppercase tracking-wider whitespace-nowrap leading-none",
        "h-3", // 24px — sits on the 8pt grid
        TONES[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

/** Convenience: <CertBadge cert="nsf" /> */
export function CertBadge({ cert, children, ...props }) {
  return <Badge {...props}>{children ?? CERTIFICATIONS[cert] ?? cert}</Badge>;
}

export default Badge;
