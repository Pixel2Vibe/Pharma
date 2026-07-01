import React from "react";
import { Button } from "./components/Button.jsx";
import { Card } from "./components/Card.jsx";
import { Input } from "./components/Input.jsx";
import { Badge, CertBadge } from "./components/Badge.jsx";
import { IngredientTable } from "./components/IngredientTable.jsx";
import { CTA } from "./components/CTA.jsx";

/* Re-export the system from the page module so this file is both the demo
   and the entry point, per the brief: "a single React + Tailwind page
   exporting (1) tokens.json, (2) Button … (7) CTA." tokens.json lives at the
   repo root and is imported here so it travels with the exports. */
import tokens from "../tokens.json";
export {
  tokens,
  Button,
  Card,
  Input,
  Badge,
  CertBadge,
  IngredientTable,
  CTA,
};

/* ------------------------------------------------------------------ *
 * Sample data
 * ------------------------------------------------------------------ */
const INGREDIENTS = [
  { name: "Magnesium (as bisglycinate)", amount: "300 mg", dv: "71%", emphasis: true },
  { name: "Vitamin D3 (cholecalciferol)", amount: "25 mcg", dv: "125%" },
  { name: "Zinc (as picolinate)", amount: "15 mg", dv: "136%" },
  { name: "Vitamin B6 (P-5-P)", amount: "1.4 mg", dv: "82%" },
  { name: "L-Theanine", amount: "200 mg", dv: null, note: "Sustainably fermented" },
];

/* ------------------------------------------------------------------ *
 * Layout primitives (local to the page)
 * ------------------------------------------------------------------ */
function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto max-w-container px-3 md:px-6 ${className}`}>
      {children}
    </div>
  );
}

function Section({ children, className = "", surface = "paper-50" }) {
  const bg = surface === "paper-100" ? "bg-paper-100" : "bg-paper-50";
  // section padding: 40–64 mobile, 64–128 tablet, 96–160 desktop
  return (
    <section className={`${bg} py-6 md:py-12 lg:py-16 ${className}`}>
      {children}
    </section>
  );
}

function Eyebrow({ children }) {
  return (
    <p className="font-body text-xs uppercase tracking-wider text-ink-500">
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ *
 * Header
 * ------------------------------------------------------------------ */
function Header() {
  return (
    <header className="border-b border-rule bg-paper-50">
      <Container className="flex items-center justify-between h-8">
        <a href="#" className="font-display text-lg tracking-tight text-ink-900">
          Apothecary
        </a>
        <nav className="hidden md:flex items-center gap-6 font-body text-sm text-ink-700">
          <a href="#formulas" className="hover:text-ink-900">Formulas</a>
          <a href="#facts" className="hover:text-ink-900">Supplement facts</a>
          <a href="#trust" className="hover:text-ink-900">Standards</a>
        </nav>
        <Button variant="secondary" size="sm">Cart · 0</Button>
      </Container>
    </header>
  );
}

/* ------------------------------------------------------------------ *
 * Hero
 * ------------------------------------------------------------------ */
function Hero() {
  return (
    <Section>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Daily foundational nutrition</Eyebrow>
            <h1 className="mt-3 font-display text-4xl md:text-5xl leading-none tracking-tight text-ink-900">
              Fewer ingredients.
              <br />
              Named in full.
            </h1>
            <p className="mt-4 max-w-[34rem] font-body text-lg text-ink-700">
              Single-origin actives, third-party verified, and dosed to the
              amounts studies actually use. No proprietary blends, no filler,
              nothing to look up.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button variant="primary" size="lg">Shop formulas</Button>
              <Button variant="quiet" size="lg">Read the standards</Button>
            </div>
          </div>

          {/* Certifications ledger — quiet, monochrome */}
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-ink-900 pt-3">
              <Eyebrow>Independently verified</Eyebrow>
              <div className="mt-3 flex flex-wrap gap-1">
                <CertBadge cert="nsf" />
                <CertBadge cert="usp" />
                <CertBadge cert="cleanLabel" />
                <CertBadge cert="gmp" />
                <CertBadge cert="nonGmo" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ *
 * Product grid
 * ------------------------------------------------------------------ */
const PRODUCTS = [
  { name: "Magnesium Bisglycinate", form: "300 mg · 60 servings", price: "$28", status: "good", statusLabel: "In stock" },
  { name: "Vitamin D3 + K2", form: "25 mcg · 90 servings", price: "$24", status: "good", statusLabel: "In stock" },
  { name: "Zinc Picolinate", form: "15 mg · 90 servings", price: "$18", status: "warn", statusLabel: "Low stock" },
];

function ProductGrid() {
  return (
    <Section surface="paper-100" className="scroll-mt-8">
      <div id="formulas" />
      <Container>
        <div className="max-w-[40rem]">
          <Eyebrow>The range</Eyebrow>
          <h2 className="mt-2 font-display text-3xl md:text-4xl tracking-tight">
            Six formulas. That is the whole catalogue.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {PRODUCTS.map((p) => (
            <Card key={p.name} divider="top">
              <Card.Eyebrow>Daily · vegan capsule</Card.Eyebrow>
              <Card.Title>{p.name}</Card.Title>
              <Card.Body>
                <p className="text-ink-500 text-sm">{p.form}</p>
              </Card.Body>
              <Card.Footer>
                <span className="flex items-center gap-2">
                  <span className="font-body text-base text-ink-900 tabular-nums">
                    {p.price}
                  </span>
                  <Badge tone={p.status === "good" ? "good" : "warn"}>
                    {p.statusLabel}
                  </Badge>
                </span>
                <Button variant="secondary" size="sm">Add</Button>
              </Card.Footer>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ *
 * Supplement facts + newsletter
 * ------------------------------------------------------------------ */
function FactsAndSignup() {
  return (
    <Section className="scroll-mt-8">
      <div id="facts" />
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* Facts */}
          <div className="lg:col-span-7">
            <Eyebrow>Magnesium Bisglycinate — Supplement facts</Eyebrow>
            <h2 className="mt-2 font-display text-2xl md:text-3xl tracking-tight mb-5">
              Everything on the label, nothing behind it.
            </h2>
            <IngredientTable
              servingSize="2 capsules"
              servingsPerContainer="60"
              rows={INGREDIENTS}
            />
            <div className="mt-4 flex flex-wrap gap-1">
              <CertBadge cert="nsf" />
              <CertBadge cert="cleanLabel" />
              <Badge tone="good">Third-party tested</Badge>
            </div>
          </div>

          {/* Newsletter — underline inputs only */}
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-ink-900 pt-3">
              <Eyebrow>Field notes</Eyebrow>
              <h3 className="mt-2 font-display text-xl tracking-tight">
                Sourcing and study notes, once a month.
              </h3>
              <form
                className="mt-5 space-y-4"
                onSubmit={(e) => e.preventDefault()}
              >
                <Input label="First name" placeholder="Jordan" />
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@domain.com"
                  helper="Unsubscribe in one click. No third parties."
                />
                <Button variant="primary" size="md" full type="submit">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ *
 * Page
 * ------------------------------------------------------------------ */
export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-paper-50 text-ink-900 font-body antialiased">
      <Header />
      <main>
        <Hero />
        <ProductGrid />
        <FactsAndSignup />

        {/* The single accent of the view lives here. */}
        <div id="trust" className="scroll-mt-8" />
        <CTA
          eyebrow="Standard practice"
          title="Held to a pharmacopeia, not a marketing calendar."
          body="Every lot is assayed by an independent lab and the certificate of analysis is published against its batch number. If it is on the label, it is in the capsule at the stated amount."
          actionLabel="Shop the range"
          secondaryLabel="View a certificate of analysis"
          accent
        />
      </main>

      <footer className="border-t border-rule bg-paper-50">
        <Container className="py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="font-display text-lg tracking-tight">Apothecary</p>
          <p className="font-body text-xs text-ink-500">
            These statements have not been evaluated by the FDA. This product is
            not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </Container>
      </footer>
    </div>
  );
}
