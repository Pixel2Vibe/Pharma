import React from "react";
import { cn } from "./cn.js";
import { Button } from "./Button.jsx";

/**
 * CTA
 *
 * A quiet closing section built almost entirely from negative space and a
 * single hairline. This is the natural home for the one-per-view accent:
 * the primary action renders in warm brown. Everything else stays ink.
 *
 * Set `accent={false}` if the accent has already been spent elsewhere on the
 * view — the action falls back to solid ink so the rule "one accent per view"
 * is never violated by accident.
 */
export function CTA({
  eyebrow,
  title,
  body,
  actionLabel = "Shop the range",
  onAction,
  actionHref,
  secondaryLabel,
  onSecondary,
  secondaryHref,
  accent = true,
  surface = "paper-100",
  className,
  ...props
}) {
  const surfaceClass =
    surface === "paper-50"
      ? "bg-paper-50"
      : surface === "ink-900"
      ? "bg-ink-900 text-paper-50"
      : "bg-paper-100";

  const onDark = surface === "ink-900";

  return (
    <section
      className={cn(
        "w-full border-t border-rule",
        surfaceClass,
        "py-12 md:py-16",
        className
      )}
      {...props}
    >
      <div className="mx-auto max-w-container px-3 md:px-6">
        <div className="max-w-[46rem]">
          {eyebrow && (
            <p
              className={cn(
                "font-body text-xs uppercase tracking-wider mb-3",
                onDark ? "text-paper-100/70" : "text-ink-500"
              )}
            >
              {eyebrow}
            </p>
          )}

          <h2
            className={cn(
              "font-display text-3xl md:text-4xl leading-tight tracking-tight",
              onDark ? "text-paper-50" : "text-ink-900"
            )}
          >
            {title}
          </h2>

          {body && (
            <p
              className={cn(
                "mt-3 font-body text-lg max-w-[38rem]",
                onDark ? "text-paper-100/80" : "text-ink-700"
              )}
            >
              {body}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              as={actionHref ? "a" : "button"}
              href={actionHref}
              onClick={onAction}
              variant={accent ? "accent" : onDark ? "secondary" : "primary"}
              size="lg"
            >
              {actionLabel}
            </Button>

            {secondaryLabel && (
              <Button
                as={secondaryHref ? "a" : "button"}
                href={secondaryHref}
                onClick={onSecondary}
                variant="quiet"
                size="lg"
                className={onDark ? "text-paper-50" : undefined}
              >
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
