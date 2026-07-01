import React from "react";
import { cn } from "./cn.js";

/**
 * EvidenceGrade — a three-step hairline scale (Limited · Moderate · Strong)
 * with the active step filled in ink. Puts the *quality* of the evidence on the
 * page next to the claim, quietly and without color.
 */
const LEVELS = ["Limited", "Moderate", "Strong"];

export function EvidenceGrade({ grade = "Moderate", className, showLabel = true }) {
  const active = LEVELS.indexOf(grade);
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <span aria-hidden="true" className="flex items-end gap-1">
        {LEVELS.map((_, i) => (
          <span
            key={i}
            className={cn(
              "w-2 rounded-none border border-ink-900",
              i === 0 ? "h-1" : i === 1 ? "h-2" : "h-3",
              i <= active ? "bg-ink-900" : "bg-transparent"
            )}
          />
        ))}
      </span>
      {showLabel && (
        <span className="font-body text-xs uppercase tracking-wide text-ink-700">
          {grade} evidence
        </span>
      )}
    </div>
  );
}

export default EvidenceGrade;
