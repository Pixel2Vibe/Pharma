import React, { useState } from "react";
import { cn } from "./components/cn.js";
import { Button } from "./components/Button.jsx";

/**
 * ProductPage
 *
 * Single-column, monochrome product page for a nutrition supplement, in the
 * Apothecary editorial idiom. No carousel, no tabs, no mega-menu, no reviews
 * carousel. Negative space is treated as material. The one accent per view is
 * spent on the primary CTA underline and nowhere else.
 *
 * Reading order, top to bottom:
 *   1. Name + one-line body-system claim
 *   2. Certification marks (NSF / USP / Clean Label Project)
 *   3. Ingredient ledger — ingredient · per-capsule amount · source country
 *   4. Two-paragraph study citation
 *   5. Manufacturer · country · batch · View COA
 *   6. Price · capsules per bottle · refill cadence
 *   7. Primary CTA — "Add to ritual"
 *   8. FDA disclaimer
 */

/* Certification marks. 24px square hairline, no fill, no shadow — a quiet
   ledger of trust rather than a sticker sheet. */
const CERTS = [
  { mark: "NSF", name: "NSF Certified" },
  { mark: "USP", name: "USP Verified" },
  { mark: "CLP", name: "Clean Label Project" },
];

/* Ingredient ledger. Plain language; no clinical Latin beyond what a label
   legally requires. */
const INGREDIENTS = [
  { name: "Magnesium (from glycinate)", amount: "200 mg", source: "Germany" },
  { name: "Glycine", amount: "1,100 mg", source: "France" },
  { name: "Vitamin B6", amount: "5 mg", source: "Switzerland" },
  { name: "Vitamin D3", amount: "25 mcg", source: "Iceland" },
];

const REFILL_OPTIONS = [
  { value: "30", label: "Every 30 days" },
  { value: "60", label: "Every 60 days" },
  { value: "90", label: "Every 90 days" },
];

/* Quiet section overline — sets the editorial rhythm between blocks. */
function Overline({ children }) {
  return (
    <p className="font-body text-xs uppercase tracking-wider text-ink-500">
      {children}
    </p>
  );
}

export default function ProductPage() {
  const [refill, setRefill] = useState("60");

  return (
    <main className="min-h-screen bg-paper-50 text-ink-900">
      <article className="mx-auto max-w-[40rem] px-3 py-10 md:px-6 md:py-16">
        {/* 1 · Name + claim ------------------------------------------------ */}
        <header>
          <h1 className="font-display text-ink-900 leading-none tracking-tight text-[40px]">
            Magnesium Glycinate
          </h1>
          <p className="mt-3 font-body text-base text-ink-700">
            Supports the nervous system, muscle recovery, and restful sleep.
          </p>
        </header>

        {/* 2 · Certification marks ---------------------------------------- */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {CERTS.map(({ mark, name }) => (
            <div key={mark} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex h-3 w-3 items-center justify-center rounded-none border border-ink-900 font-body text-[8px] font-medium uppercase tracking-wide text-ink-900"
              >
                {mark}
              </span>
              <span className="font-body text-xs uppercase tracking-wider text-ink-500">
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* 3 · Ingredient ledger ------------------------------------------ */}
        <section className="mt-10">
          <Overline>What&rsquo;s inside</Overline>
          <table className="mt-2 w-full border-collapse text-left">
            <thead>
              <tr className="border-y border-ink-900">
                <th className="py-1 font-body text-xs font-medium uppercase tracking-wide text-ink-500">
                  Ingredient
                </th>
                <th className="py-1 text-right font-body text-xs font-medium uppercase tracking-wide text-ink-500">
                  Per capsule
                </th>
                <th className="py-1 text-right font-body text-xs font-medium uppercase tracking-wide text-ink-500">
                  Source
                </th>
              </tr>
            </thead>
            <tbody>
              {INGREDIENTS.map((row) => (
                <tr key={row.name} className="border-b border-rule align-top">
                  <td className="py-2 pr-2 font-body text-base text-ink-700">
                    {row.name}
                  </td>
                  <td className="whitespace-nowrap py-2 text-right font-body text-base tabular-nums text-ink-900">
                    {row.amount}
                  </td>
                  <td className="whitespace-nowrap py-2 text-right font-body text-base text-ink-700">
                    {row.source}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* 4 · Study citation -------------------------------------------- */}
        <section className="mt-10">
          <Overline>Selected research</Overline>
          <p className="mt-2 font-body text-base leading-normal text-ink-700">
            In a 12-week randomized trial of 168 adults reporting poor sleep,
            200 mg of magnesium taken as glycinate before bed improved measured
            sleep onset and next-morning alertness compared with placebo, with
            no difference in reported side effects between the two groups.
          </p>
          <p className="mt-3 font-body text-base leading-normal text-ink-700">
            Glycinate is used here because it is absorbed well and is gentle on
            digestion; the same trial recorded fewer reports of loose stool than
            studies using magnesium oxide. Full citation: Journal of Nutritional
            Science, 2023;12:e44.
          </p>
        </section>

        {/* 5 · Manufacturer · batch · COA -------------------------------- */}
        <section className="mt-10 border-t border-rule pt-4">
          <dl className="font-body text-sm text-ink-700">
            <div className="flex justify-between gap-4 py-1">
              <dt className="text-ink-500">Manufacturer</dt>
              <dd className="text-right text-ink-900">Meridian Botanics</dd>
            </div>
            <div className="flex justify-between gap-4 py-1">
              <dt className="text-ink-500">Country</dt>
              <dd className="text-right text-ink-900">
                Portland, Oregon, USA
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-1">
              <dt className="text-ink-500">Batch</dt>
              <dd className="text-right tabular-nums text-ink-900">
                A-2409-117
              </dd>
            </div>
          </dl>
          <a
            href="#coa"
            className="mt-2 inline-block font-body text-sm text-ink-900 underline decoration-ink-900 decoration-1 underline-offset-4 hover:text-ink-700"
          >
            View COA
          </a>
        </section>

        {/* 6 · Price · count · refill cadence ---------------------------- */}
        <section className="mt-10 border-t border-rule pt-6">
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-display text-3xl leading-none tracking-tight text-ink-900 tabular-nums">
              $34
            </span>
            <span className="font-body text-sm text-ink-500">
              60 capsules per bottle
            </span>
          </div>

          <fieldset className="mt-4">
            <legend className="font-body text-xs uppercase tracking-wider text-ink-500">
              Refill cadence
            </legend>
            <div className="mt-2 flex flex-wrap gap-4">
              {REFILL_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex cursor-pointer items-center gap-2 font-body text-base text-ink-700"
                >
                  <input
                    type="radio"
                    name="refill"
                    value={opt.value}
                    checked={refill === opt.value}
                    onChange={() => setRefill(opt.value)}
                    className="h-2 w-2 accent-ink-900"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        {/* 7 · Primary CTA — the one accent per view --------------------- */}
        <div className="mt-8">
          <Button
            variant="primary"
            size="lg"
            full
            className="underline decoration-accent decoration-2 underline-offset-4"
          >
            Add to ritual
          </Button>
        </div>

        {/* 8 · FDA disclaimer -------------------------------------------- */}
        <footer className="mt-6">
          <p className="font-body text-xs leading-normal text-ink-500">
            These statements have not been evaluated by the Food and Drug
            Administration. This product is not intended to diagnose, treat,
            cure, or prevent any disease.
          </p>
        </footer>
      </article>
    </main>
  );
}
