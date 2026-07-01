import React from "react";
import { cn } from "./cn.js";

/**
 * Card
 *
 * No shadow. No boxed border. Separation is done with hairlines and space.
 *
 * dividers
 *  - "top"  : a single hairline across the top edge (default)
 *  - "full" : hairline frame on all four sides (still 1px — a hairline, not a box shadow)
 *  - "none" : structure by whitespace alone
 *
 * Negative space is the material here: padding is deliberately generous.
 */
const DIVIDERS = {
  top: "border-t border-rule",
  full: "border border-rule",
  none: "",
};

export function Card({
  divider = "top",
  className,
  children,
  as: Tag = "article",
  ...props
}) {
  return (
    <Tag
      className={cn(
        "bg-transparent rounded-none",
        DIVIDERS[divider],
        "pt-3",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/** Optional structured slots — all optional, use what you need. */
export function CardEyebrow({ className, children }) {
  return (
    <p
      className={cn(
        "font-body text-xs uppercase tracking-wider text-ink-500 mb-2",
        className
      )}
    >
      {children}
    </p>
  );
}

export function CardTitle({ className, children, as: Tag = "h3" }) {
  return (
    <Tag className={cn("font-display text-xl text-ink-900 mb-2", className)}>
      {children}
    </Tag>
  );
}

export function CardBody({ className, children }) {
  return (
    <div className={cn("font-body text-base text-ink-700", className)}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children }) {
  return (
    <div
      className={cn(
        "mt-3 pt-3 border-t border-rule flex items-center justify-between",
        className
      )}
    >
      {children}
    </div>
  );
}

Card.Eyebrow = CardEyebrow;
Card.Title = CardTitle;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;
