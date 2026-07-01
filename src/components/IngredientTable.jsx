import React from "react";
import { cn } from "./cn.js";

/**
 * IngredientTable
 *
 * A supplement-facts style ledger. Rows are separated by hairlines only —
 * no zebra fill, no boxed grid. Amount and %DV are right-aligned and set in
 * the body sans with tabular figures so columns line up like a label.
 *
 * rows: Array<{
 *   name: string,
 *   amount?: string,          // e.g. "500 mg"
 *   dv?: string,              // e.g. "63%" — "†" when no DV established
 *   note?: string,            // optional secondary line under the name
 *   emphasis?: boolean,       // heavier ink for headline actives
 * }>
 */
export function IngredientTable({
  rows = [],
  servingSize,
  servingsPerContainer,
  footnote = "† Daily Value (DV) not established.",
  caption,
  className,
  ...props
}) {
  return (
    <div className={cn("w-full", className)} {...props}>
      {caption && (
        <p className="font-body text-xs uppercase tracking-wider text-ink-500 mb-2">
          {caption}
        </p>
      )}

      <table className="w-full border-collapse text-left">
        {(servingSize || servingsPerContainer) && (
          <caption className="caption-top text-left border-t border-ink-900 pt-1 pb-2">
            <span className="flex flex-wrap justify-between gap-2 font-body text-sm text-ink-700">
              {servingSize && (
                <span>
                  Serving size{" "}
                  <span className="text-ink-900 font-medium">{servingSize}</span>
                </span>
              )}
              {servingsPerContainer && (
                <span>
                  Servings{" "}
                  <span className="text-ink-900 font-medium">
                    {servingsPerContainer}
                  </span>
                </span>
              )}
            </span>
          </caption>
        )}

        <thead>
          <tr className="border-y border-ink-900">
            <th className="py-1 font-body text-xs font-medium uppercase tracking-wide text-ink-500">
              Ingredient
            </th>
            <th className="py-1 text-right font-body text-xs font-medium uppercase tracking-wide text-ink-500">
              Amount
            </th>
            <th className="py-1 text-right font-body text-xs font-medium uppercase tracking-wide text-ink-500">
              % DV
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, i) => (
            <tr key={row.name + i} className="border-b border-rule align-top">
              <td className="py-2 pr-2">
                <span
                  className={cn(
                    "font-body text-base",
                    row.emphasis ? "text-ink-900 font-medium" : "text-ink-700"
                  )}
                >
                  {row.name}
                </span>
                {row.note && (
                  <span className="block font-body text-xs text-ink-500 mt-px">
                    {row.note}
                  </span>
                )}
              </td>
              <td className="py-2 text-right font-body text-base text-ink-900 tabular-nums whitespace-nowrap">
                {row.amount ?? "—"}
              </td>
              <td className="py-2 text-right font-body text-base text-ink-700 tabular-nums whitespace-nowrap">
                {row.dv ?? "†"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {footnote && (
        <p className="mt-2 font-body text-xs text-ink-500">{footnote}</p>
      )}
    </div>
  );
}

export default IngredientTable;
