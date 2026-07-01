import React from "react";
import { cn } from "./cn.js";
import { Container } from "./Container.jsx";

/**
 * Eyebrow — the small uppercase overline that sets the editorial rhythm between
 * blocks. Reused everywhere a section needs a quiet label.
 */
export function Eyebrow({ className, children, as: Tag = "p" }) {
  return (
    <Tag
      className={cn(
        "font-body text-xs uppercase tracking-wider text-ink-500",
        className
      )}
    >
      {children}
    </Tag>
  );
}

/**
 * SectionHeading — an eyebrow, a serif title, and an optional lede, set at a
 * comfortable reading measure. `index` prints a hairline-ruled number so long
 * pages read like chapters.
 */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  index,
  align = "left",
  className,
}) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-[42rem] text-center" : "max-w-[46rem]",
        className
      )}
    >
      {(eyebrow || index) && (
        <div
          className={cn(
            "mb-3 flex items-baseline gap-3",
            align === "center" && "justify-center"
          )}
        >
          {index && (
            <span className="font-body text-xs tabular-nums text-ink-500">
              {index}
            </span>
          )}
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        </div>
      )}
      <h2 className="font-display text-3xl leading-tight tracking-tight text-ink-900 md:text-4xl">
        {title}
      </h2>
      {lede && (
        <p
          className={cn(
            "mt-4 font-body text-lg text-ink-700",
            align === "center" && "mx-auto"
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}

/**
 * Section — a full-width band with vertical rhythm and an optional top hairline
 * and surface tint. Wraps content in the shared Container.
 */
export function Section({
  surface = "paper-50",
  divider = false,
  space = "lg",
  className,
  containerClassName,
  children,
  id,
  ...props
}) {
  const surfaceClass =
    surface === "paper-100"
      ? "bg-paper-100"
      : surface === "ink-900"
      ? "bg-ink-900 text-paper-50"
      : "bg-paper-50";

  const spaceClass =
    space === "sm"
      ? "py-8 md:py-10"
      : space === "xl"
      ? "py-16 md:py-20"
      : "py-12 md:py-16";

  return (
    <section
      id={id}
      className={cn(
        surfaceClass,
        spaceClass,
        divider && "border-t border-rule",
        className
      )}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export default Section;
