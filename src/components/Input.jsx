import React, { useId } from "react";
import { cn } from "./cn.js";

/**
 * Input
 *
 * Underline only — never boxed. The field is a hairline that darkens to ink
 * on focus. Labels sit above in a small uppercase sans; helper/error text
 * sits below. No fill, no shadow, no radius.
 */
export function Input({
  label,
  helper,
  error,
  id,
  className,
  wrapperClassName,
  type = "text",
  ...props
}) {
  const autoId = useId();
  const inputId = id || autoId;
  const describedBy = error
    ? `${inputId}-error`
    : helper
    ? `${inputId}-helper`
    : undefined;

  return (
    <div className={cn("w-full", wrapperClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block font-body text-xs uppercase tracking-wide text-ink-500 mb-1"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "w-full bg-transparent rounded-none appearance-none",
          "font-body text-base text-ink-900 placeholder:text-ink-500",
          "px-0 py-1 border-0 border-b border-rule",
          "focus:outline-none focus:border-ink-900",
          "transition-colors duration-200",
          error && "border-signal-warn focus:border-signal-warn",
          className
        )}
        {...props}
      />
      {error ? (
        <p
          id={`${inputId}-error`}
          className="mt-1 font-body text-xs text-signal-warn"
        >
          {error}
        </p>
      ) : helper ? (
        <p
          id={`${inputId}-helper`}
          className="mt-1 font-body text-xs text-ink-500"
        >
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export default Input;
