import React from "react";
import { cn } from "./cn.js";

/**
 * Wordmark — the brand set in the display serif. Typography is the logo; there
 * is no icon. The hairline apothecary rule under the name is the only flourish.
 */
export function Wordmark({ className, showByline = false }) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="font-display text-2xl tracking-tight text-ink-900">
        Apotheca
      </span>
      {showByline && (
        <span className="mt-1 font-body text-[10px] uppercase tracking-wider text-ink-500">
          Evidence-Based Supplements
        </span>
      )}
    </span>
  );
}

export default Wordmark;
