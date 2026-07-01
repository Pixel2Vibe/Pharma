import React from "react";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Section, Eyebrow } from "../components/Section.jsx";
import { Button } from "../components/Button.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { CATEGORIES, categoryBySlug, productsByCategory } from "../lib/data.js";

/**
 * Category — an editorial cover for a need, then the products that serve it.
 * The tagline and description do the framing; the grid stays quiet.
 */
export default function Category({ slug }) {
  const category = categoryBySlug(slug);
  const products = productsByCategory(slug);

  if (!category) {
    return (
      <Container className="py-20">
        <h1 className="font-display text-3xl text-ink-900">Category not found.</h1>
        <p className="mt-3 font-body text-base text-ink-700">
          <Link href="/shop" className="underline decoration-rule underline-offset-4 hover:decoration-ink-900">Browse all supplements</Link>.
        </p>
      </Container>
    );
  }

  const others = CATEGORIES.filter((c) => c.slug !== slug);

  return (
    <>
      {/* Cover */}
      <Container className="py-12 md:py-16">
        <nav className="mb-6 font-body text-xs uppercase tracking-wide text-ink-500">
          <Link href="/shop" className="hover:text-ink-900">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-ink-900">{category.name}</span>
        </nav>
        <div className="max-w-[46rem]">
          <Eyebrow>{category.tagline}</Eyebrow>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] tracking-tight text-ink-900">
            {category.name}
          </h1>
          <p className="mt-6 font-body text-lg text-ink-700">
            {category.description}
          </p>
        </div>
      </Container>

      {/* Products */}
      <Section divider space="lg">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="max-w-md">
            <p className="font-body text-lg text-ink-700">
              We&rsquo;re still formulating for this category — we&rsquo;d rather
              wait for the evidence than fill a shelf.
            </p>
            <div className="mt-6">
              <Button as={Link} href="/assessment" variant="secondary" size="lg">
                Take the assessment
              </Button>
            </div>
          </div>
        )}
      </Section>

      {/* Cross-links */}
      <Section surface="paper-100" divider space="lg">
        <Eyebrow className="mb-6">Other categories</Eyebrow>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
          {others.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/category/${c.slug}`}
                className="font-body text-base text-ink-700 hover:text-ink-900"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
