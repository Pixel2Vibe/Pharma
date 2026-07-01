import React from "react";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Section, Eyebrow } from "../components/Section.jsx";
import { Button } from "../components/Button.jsx";
import { EvidenceGrade } from "../components/EvidenceGrade.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { ingredientBySlug, productBySlug } from "../lib/data.js";

/* One monograph field rendered as a labeled editorial block. */
function Field({ label, children }) {
  return (
    <div className="border-t border-rule py-6 md:grid md:grid-cols-[12rem_1fr] md:gap-8">
      <Eyebrow className="mb-2 md:mb-0">{label}</Eyebrow>
      <p className="font-body text-base leading-normal text-ink-700">{children}</p>
    </div>
  );
}

export default function IngredientDetail({ slug }) {
  const ing = ingredientBySlug(slug);

  if (!ing) {
    return (
      <Container className="py-20">
        <h1 className="font-display text-3xl text-ink-900">Ingredient not found.</h1>
        <p className="mt-3 font-body text-base text-ink-700">
          <Link href="/ingredients" className="underline decoration-rule underline-offset-4 hover:decoration-ink-900">Back to the encyclopedia</Link>.
        </p>
      </Container>
    );
  }

  const products = (ing.relatedProducts || []).map(productBySlug).filter(Boolean);

  return (
    <>
      {/* Masthead */}
      <Container className="py-10 md:py-14">
        <nav className="mb-8 font-body text-xs uppercase tracking-wide text-ink-500">
          <Link href="/ingredients" className="hover:text-ink-900">Ingredient Encyclopedia</Link>
          <span className="mx-2">/</span>
          <span className="text-ink-900">{ing.name}</span>
        </nav>

        <div className="max-w-[52rem]">
          <Eyebrow>{ing.class}</Eyebrow>
          <h1 className="mt-3 font-display text-5xl leading-[1.02] tracking-tight text-ink-900 md:text-6xl">
            {ing.name}
          </h1>
          <p className="mt-3 font-body text-base italic text-ink-500">{ing.aka}</p>
          <p className="mt-6 max-w-[42rem] font-body text-lg text-ink-700">{ing.whatItIs}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-rule pt-5">
            <div>
              <Eyebrow className="mb-1">Evidence</Eyebrow>
              <EvidenceGrade grade={ing.evidenceGrade} />
            </div>
            <div>
              <Eyebrow className="mb-1">Source country</Eyebrow>
              <p className="font-body text-base text-ink-900">{ing.sourceCountry}</p>
            </div>
          </div>
        </div>
      </Container>

      {/* Monograph fields */}
      <Container className="pb-8">
        <div className="max-w-[52rem]">
          <Field label="Where it comes from">{ing.origin}</Field>
          <Field label="Clinical evidence">{ing.evidence}</Field>
          <Field label="Safety">{ing.safety}</Field>
          <Field label="Interactions">{ing.interactions}</Field>
          <Field label="Dosage research">{ing.dosageResearch}</Field>
        </div>
      </Container>

      {/* Interaction check nudge */}
      <Section surface="paper-100" divider space="sm">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <p className="max-w-xl font-body text-base text-ink-700">
            Unsure whether {ing.name.toLowerCase()} is safe alongside your
            medications? A pharmacist will check for free before you buy.
          </p>
          <Button as={Link} href="/pharmacist" variant="secondary" size="md">
            Request an interaction review
          </Button>
        </div>
      </Section>

      {/* Products featuring this ingredient */}
      {products.length > 0 && (
        <Section divider space="lg">
          <Eyebrow className="mb-8">Where you&rsquo;ll find it</Eyebrow>
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
