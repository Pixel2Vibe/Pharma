import React from "react";
import { cn } from "./cn.js";
import { CERTIFICATIONS } from "../lib/data.js";

/**
 * CertGlyph — the 24px square hairline mark (NSF, USP, CLP, IS). No fill, no
 * shadow. A quiet ledger of trust rather than a sticker sheet.
 */
export function CertGlyph({ cert, className }) {
  const c = CERTIFICATIONS[cert];
  if (!c) return null;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-4 w-4 shrink-0 items-center justify-center rounded-none border border-ink-900",
        "font-body text-[9px] font-medium uppercase tracking-wide text-ink-900",
        className
      )}
    >
      {c.mark}
    </span>
  );
}

/**
 * TrustMarks — a horizontal row of certification marks with their names.
 * Compact by default; pass `size="lg"` for the label-style row on product
 * pages.
 */
export function TrustMarks({ certs = [], className, size = "sm" }) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-x-5 gap-y-3",
        className
      )}
    >
      {certs.map((cert) => {
        const c = CERTIFICATIONS[cert];
        if (!c) return null;
        return (
          <li key={cert} className="flex items-center gap-2">
            <CertGlyph cert={cert} />
            <span
              className={cn(
                "font-body uppercase tracking-wider text-ink-500",
                size === "lg" ? "text-xs" : "text-[11px]"
              )}
            >
              {c.name}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * CertCard — a mark shown with the sentence explaining what it verifies.
 * Every badge must explain itself; this is where that happens.
 */
export function CertCard({ cert, className }) {
  const c = CERTIFICATIONS[cert];
  if (!c) return null;
  return (
    <div className={cn("flex gap-3 border-t border-rule pt-3", className)}>
      <CertGlyph cert={cert} className="mt-1" />
      <div>
        <p className="font-body text-sm font-medium text-ink-900">{c.name}</p>
        <p className="mt-1 font-body text-sm text-ink-500">{c.verifies}</p>
      </div>
    </div>
  );
}

export default TrustMarks;
