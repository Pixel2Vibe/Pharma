import React, { useState } from "react";
import { cn } from "../components/cn.js";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Eyebrow } from "../components/Section.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { CATEGORIES, PRODUCTS } from "../lib/data.js";

/**
 * Shop — the whole range on one page, filterable by category. Not a
 * marketplace grid: a quiet, hairline-ruled index. Filtering is a row of text
 * toggles, never a faceted sidebar.
 */
export default function Shop() {
  const [active, setActive] = useState("all");
  const visible =
    active === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  return (
    <Container className="py-12 md:py-16">
      <div className="max-w-[46rem]">
        <Eyebrow>The Range</Eyebrow>
        <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl">
          Everything we make, and why.
        </h1>
        <p className="mt-6 font-body text-lg text-ink-700">
          A deliberately short catalog. We only formulate a supplement when the
          human evidence justifies it — which is why you won&rsquo;t find a
          hundred SKUs here.
        </p>
      </div>

      {/* Category filter */}
      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-rule py-3">
        <button
          type="button"
          onClick={() => setActive("all")}
          className={cn(
            "font-body text-xs uppercase tracking-wide transition-colors",
            active === "all" ? "text-ink-900 underline decoration-accent decoration-2 underline-offset-4" : "text-ink-500 hover:text-ink-900"
          )}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setActive(c.slug)}
            className={cn(
              "font-body text-xs uppercase tracking-wide transition-colors",
              active === c.slug ? "text-ink-900 underline decoration-accent decoration-2 underline-offset-4" : "text-ink-500 hover:text-ink-900"
            )}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-16 font-body text-base text-ink-500">
          Nothing in this category yet. <Link href="/assessment" className="underline decoration-rule underline-offset-4 hover:decoration-ink-900">Take the assessment</Link> and we&rsquo;ll tell you if you need it.
        </p>
      )}
    </Container>
  );
}
