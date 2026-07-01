import React from "react";
import { cn } from "./cn.js";

/**
 * Button
 *
 * Square-cornered, hairline-based. No shadow, no gradient, no radius > 2px.
 *
 * Variants
 *  - primary   : solid ink fill (the workhorse CTA)
 *  - secondary : hairline outline, no fill
 *  - quiet      : text only, underline on hover
 *  - accent    : the ONE warm-brown moment. Use at most once per view.
 *
 * The accent variant exists so the single per-view accent can be a real
 * action. Reach for `primary` everywhere else.
 */
const VARIANTS = {
  primary:
    "bg-ink-900 text-paper-50 border border-ink-900 hover:bg-ink-700 hover:border-ink-700",
  secondary:
    "bg-transparent text-ink-900 border border-rule hover:border-ink-900",
  quiet:
    "bg-transparent text-ink-900 border border-transparent underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900 px-0",
  accent:
    "bg-accent text-paper-50 border border-accent hover:opacity-90",
};

const SIZES = {
  sm: "text-sm px-2 py-1",
  md: "text-sm px-3 py-2",
  lg: "text-base px-4 py-2",
};

export function Button({
  as: Tag = "button",
  variant = "primary",
  size = "md",
  full = false,
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cn(
        // shared: uppercase label, letter-spacing, square, no shadow
        "inline-flex items-center justify-center gap-2 rounded-none font-body font-medium uppercase tracking-wide",
        "transition-colors duration-200 disabled:opacity-40 disabled:pointer-events-none select-none",
        VARIANTS[variant],
        variant !== "quiet" && SIZES[size],
        full && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export default Button;
