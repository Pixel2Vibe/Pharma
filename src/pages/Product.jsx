import React, { useState } from "react";
import { cn } from "../components/cn.js";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Button } from "../components/Button.jsx";
import { Eyebrow } from "../components/Section.jsx";
import { BottleFigure } from "../components/BottleFigure.jsx";
import { EvidenceGrade } from "../components/EvidenceGrade.jsx";
import { TrustMarks, CertCard } from "../components/TrustMarks.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import {
  productBySlug,
  productsByCategory,
  categoryBySlug,
  ingredientBySlug,
  batchByLot,
} from "../lib/data.js";

/* Quiet numbered section overline — sets the reading rhythm. */
function StepHeading({ n, children }) {
  return (
    <div className="mb-4 flex items-baseline gap-3">
      <span className="font-body text-xs tabular-nums text-ink-500">{n}</span>
      <Eyebrow>{children}</Eyebrow>
    </div>
  );
}

/* Illustrative verified reviews. Restrained: a quiet aggregate, no star
   confetti, no carousel — reviews come last, after the evidence. */
const REVIEWS = [
  {
    name: "Verified purchaser",
    meta: "Subscriber · 6 months",
    body: "The transparency is the reason I switched. Being able to pull up the actual lab results for the bottle on my shelf is something no other brand offers.",
  },
  {
    name: "Verified purchaser",
    meta: "Subscriber · 1 year",
    body: "Gentle on my stomach where other forms weren't, and the pharmacist flagged an interaction with my thyroid medication before I ordered. That's care I didn't expect.",
  },
];

export default function Product({ slug }) {
  const product = productBySlug(slug);
  const [plan, setPlan] = useState("subscribe");
  const [cadence, setCadence] = useState("60");

  if (!product) {
    return (
      <Container className="py-20">
        <h1 className="font-display text-3xl text-ink-900">Product not found.</h1>
        <p className="mt-3 font-body text-base text-ink-700">
          <Link href="/shop" className="underline decoration-rule underline-offset-4 hover:decoration-ink-900">Browse the range</Link>.
        </p>
      </Container>
    );
  }

  const category = categoryBySlug(product.category);
  const keyIngredient = ingredientBySlug(product.keyIngredient);
  const batch = batchByLot(product.manufacturer.batch);
  const related = productsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);
  const bottleLines = product.name.split(" ");

  return (
    <>
      {/* Breadcrumb + header ------------------------------------------ */}
      <Container className="py-10 md:py-14">
        <nav className="mb-8 font-body text-xs uppercase tracking-wide text-ink-500">
          <Link href="/shop" className="hover:text-ink-900">Shop</Link>
          <span className="mx-2">/</span>
          <Link href={`/category/${category.slug}`} className="hover:text-ink-900">{category.name}</Link>
          <span className="mx-2">/</span>
          <span className="text-ink-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-16">
          {/* Figure */}
          <div className="order-1 flex justify-center md:sticky md:top-16">
            <BottleFigure
              label="Apotheca"
              line1={bottleLines[0]}
              line2={bottleLines.slice(1).join(" ") || " "}
              caption={`Lot ${product.manufacturer.batch}`}
            />
          </div>

          {/* Reading column */}
          <div className="order-2">
            {/* 1 · Name  2 · Benefit */}
            <Eyebrow>{category.name}</Eyebrow>
            <h1 className="mt-3 font-display text-5xl leading-[1.02] tracking-tight text-ink-900">
              {product.name}
            </h1>
            <p className="mt-4 font-body text-lg text-ink-700">{product.benefit}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <EvidenceGrade grade={product.evidenceGrade} />
              <span className="font-body text-sm text-ink-500">
                {product.count} · {product.servingSize} serving
              </span>
            </div>

            {/* 3 · Ingredient list */}
            <section className="mt-10">
              <StepHeading n="01">What&rsquo;s inside</StepHeading>
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-y border-ink-900">
                    <th className="py-1 font-body text-xs font-medium uppercase tracking-wide text-ink-500">Ingredient</th>
                    <th className="py-1 text-right font-body text-xs font-medium uppercase tracking-wide text-ink-500">Amount</th>
                    <th className="py-1 text-right font-body text-xs font-medium uppercase tracking-wide text-ink-500">% DV</th>
                    <th className="py-1 text-right font-body text-xs font-medium uppercase tracking-wide text-ink-500">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {product.ingredients.map((row) => (
                    <tr key={row.name} className="border-b border-rule align-top">
                      <td className="py-2 pr-2">
                        <span className={cn("font-body text-base", row.emphasis ? "font-medium text-ink-900" : "text-ink-700")}>
                          {row.name}
                        </span>
                      </td>
                      <td className="whitespace-nowrap py-2 text-right font-body text-base tabular-nums text-ink-900">{row.amount}</td>
                      <td className="whitespace-nowrap py-2 text-right font-body text-base tabular-nums text-ink-700">{row.dv}</td>
                      <td className="whitespace-nowrap py-2 text-right font-body text-sm text-ink-500">{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 font-body text-xs text-ink-500">
                † Daily Value not established. Serving size {product.servingSize}.
              </p>
            </section>

            {/* 4 · Dosage */}
            <section className="mt-10">
              <StepHeading n="02">How to take it</StepHeading>
              <p className="font-body text-base leading-normal text-ink-700">{product.dosage}</p>
            </section>

            {/* 5 · Clinical evidence */}
            <section className="mt-10">
              <StepHeading n="03">The evidence</StepHeading>
              <div className="mb-4"><EvidenceGrade grade={product.evidenceGrade} /></div>
              {product.evidence.map((para, idx) => (
                <p key={idx} className={cn("font-body text-base leading-normal text-ink-700", idx > 0 && "mt-3")}>
                  {para}
                </p>
              ))}
              {keyIngredient && (
                <Link
                  href={`/ingredient/${keyIngredient.slug}`}
                  className="mt-4 inline-block font-body text-sm text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900"
                >
                  Full monograph: {keyIngredient.name} →
                </Link>
              )}
            </section>

            {/* 6 · Certifications */}
            <section className="mt-10">
              <StepHeading n="04">What&rsquo;s verified</StepHeading>
              <div className="space-y-3">
                {product.certs.map((c) => (
                  <CertCard key={c} cert={c} />
                ))}
              </div>
            </section>

            {/* 7 · Manufacturer  ·  8 · Batch */}
            <section className="mt-10">
              <StepHeading n="05">Made by, and proven</StepHeading>
              <dl className="font-body text-sm text-ink-700">
                <div className="flex justify-between gap-4 border-t border-rule py-2">
                  <dt className="text-ink-500">Manufacturer</dt>
                  <dd className="text-right text-ink-900">{product.manufacturer.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-rule py-2">
                  <dt className="text-ink-500">Location</dt>
                  <dd className="text-right text-ink-900">{product.manufacturer.location}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-rule py-2">
                  <dt className="text-ink-500">Batch / Lot</dt>
                  <dd className="text-right tabular-nums text-ink-900">{product.manufacturer.batch}</dd>
                </div>
              </dl>
              <Link
                href={`/verify?lot=${product.manufacturer.batch}`}
                className="mt-3 inline-block font-body text-sm text-ink-900 underline decoration-ink-900 decoration-1 underline-offset-4 hover:text-ink-700"
              >
                {batch ? "View this batch's certificate of analysis →" : "Verify a batch →"}
              </Link>
            </section>

            {/* 9 · Price  ·  10 · Subscription */}
            <section className="mt-12 border-t border-ink-900 pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-4xl leading-none tracking-tight text-ink-900 tabular-nums">
                  ${product.price}
                </span>
                <span className="font-body text-sm text-ink-500">{product.count}</span>
              </div>

              {/* Plan toggle */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { id: "subscribe", label: "Subscribe", note: "Save 15% · pause anytime" },
                  { id: "once", label: "One time", note: "No commitment" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPlan(opt.id)}
                    className={cn(
                      "flex flex-col items-start border p-3 text-left transition-colors",
                      plan === opt.id ? "border-ink-900" : "border-rule hover:border-ink-500"
                    )}
                  >
                    <span className="font-body text-sm font-medium uppercase tracking-wide text-ink-900">{opt.label}</span>
                    <span className="mt-1 font-body text-xs text-ink-500">{opt.note}</span>
                  </button>
                ))}
              </div>

              {plan === "subscribe" && (
                <fieldset className="mt-5">
                  <legend className="font-body text-xs uppercase tracking-wider text-ink-500">Refill cadence</legend>
                  <div className="mt-2 flex flex-wrap gap-4">
                    {[
                      { value: "30", label: "Every 30 days" },
                      { value: "60", label: "Every 60 days" },
                      { value: "90", label: "Every 90 days" },
                    ].map((opt) => (
                      <label key={opt.value} className="flex cursor-pointer items-center gap-2 font-body text-base text-ink-700">
                        <input
                          type="radio"
                          name="cadence"
                          value={opt.value}
                          checked={cadence === opt.value}
                          onChange={() => setCadence(opt.value)}
                          className="h-2 w-2 accent-ink-900"
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              <div className="mt-6">
                <Button variant="primary" size="lg" full className="underline decoration-accent decoration-2 underline-offset-4">
                  Add to ritual — ${plan === "subscribe" ? Math.round(product.price * 0.85) : product.price}
                </Button>
              </div>
              <p className="mt-3 text-center font-body text-xs text-ink-500">
                Free pharmacist review · Free shipping over $50 · Cancel anytime
              </p>
            </section>
          </div>
        </div>
      </Container>

      {/* 11 · Reviews -------------------------------------------------- */}
      <Container className="border-t border-rule py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>What people say</Eyebrow>
            <p className="mt-3 font-display text-5xl tracking-tight text-ink-900 tabular-nums">4.8</p>
            <p className="mt-1 font-body text-sm text-ink-500">from 412 verified purchasers</p>
            <p className="mt-4 max-w-xs font-body text-sm text-ink-700">
              We publish every review from a confirmed purchase, unedited — the
              critical ones included.
            </p>
          </div>
          <div className="space-y-6">
            {REVIEWS.map((r, idx) => (
              <blockquote key={idx} className="border-t border-rule pt-4">
                <p className="font-body text-base text-ink-700">&ldquo;{r.body}&rdquo;</p>
                <footer className="mt-3 font-body text-xs uppercase tracking-wide text-ink-500">
                  {r.name} · {r.meta}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
        <p className="mt-10 font-body text-xs leading-normal text-ink-500">
          These statements have not been evaluated by the Food and Drug
          Administration. This product is not intended to diagnose, treat, cure,
          or prevent any disease.
        </p>
      </Container>

      {/* Related ------------------------------------------------------- */}
      {related.length > 0 && (
        <Container className="border-t border-rule py-12 md:py-16">
          <Eyebrow className="mb-8">More in {category.name}</Eyebrow>
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </Container>
      )}
    </>
  );
}
