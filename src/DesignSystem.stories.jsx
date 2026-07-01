import React from "react";
import { Button } from "./components/Button.jsx";
import { Card } from "./components/Card.jsx";
import { Input } from "./components/Input.jsx";
import { Badge, CertBadge } from "./components/Badge.jsx";
import { IngredientTable } from "./components/IngredientTable.jsx";
import { CTA } from "./components/CTA.jsx";
import tokens from "../tokens.json";

/* All components of the Apothecary design system, in one Storybook file. */

/* Small helper so stories breathe on the 8pt grid. */
const Frame = ({ children, className = "" }) => (
  <div className={`bg-paper-50 text-ink-900 font-body p-6 ${className}`}>
    {children}
  </div>
);

/* ================================================================= *
 * 0 · Tokens
 * ================================================================= */
export default {
  title: "Apothecary/Overview",
  parameters: {
    layout: "fullscreen",
    backgrounds: { default: "paper", values: [{ name: "paper", value: "#FAFAF7" }] },
  },
};

const Swatch = ({ name, value }) => (
  <div className="flex items-center gap-2">
    <span
      className="h-4 w-4 border border-rule inline-block"
      style={{ background: value }}
    />
    <span className="font-body text-sm text-ink-700">{name}</span>
    <span className="font-body text-xs text-ink-500 tabular-nums ml-auto">
      {value}
    </span>
  </div>
);

export const Tokens = () => (
  <Frame>
    <p className="font-body text-xs uppercase tracking-wider text-ink-500">
      Foundations
    </p>
    <h1 className="mt-2 font-display text-3xl tracking-tight">
      {tokens.$meta.name} — tokens
    </h1>
    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-container">
      <div className="border-t border-ink-900 pt-3 space-y-2">
        <p className="font-body text-xs uppercase tracking-wide text-ink-500 mb-2">Ink</p>
        <Swatch name="ink-900" value="#0E0E0E" />
        <Swatch name="ink-700" value="#2A2A2A" />
        <Swatch name="ink-500" value="#6B6B6B" />
        <p className="font-body text-xs uppercase tracking-wide text-ink-500 mb-2 pt-3">Paper</p>
        <Swatch name="paper-50" value="#FAFAF7" />
        <Swatch name="paper-100" value="#F2F0EA" />
        <Swatch name="rule" value="#E5E2DA" />
      </div>
      <div className="border-t border-ink-900 pt-3 space-y-2">
        <p className="font-body text-xs uppercase tracking-wide text-ink-500 mb-2">Accent & signal</p>
        <Swatch name="accent (once/view)" value="#7A5C3F" />
        <Swatch name="signal-good" value="#3E5A3E" />
        <Swatch name="signal-warn" value="#7A3E3E" />
      </div>
      <div className="border-t border-ink-900 pt-3">
        <p className="font-body text-xs uppercase tracking-wide text-ink-500 mb-2">Type scale — 1.25</p>
        <div className="space-y-1">
          <p className="font-display text-4xl leading-none tracking-tight">Cormorant</p>
          <p className="font-display text-2xl leading-tight">Garamond display</p>
          <p className="font-body text-base text-ink-700">Inter body · 16 / 1.55</p>
          <p className="font-body text-xs uppercase tracking-wide text-ink-500">Inter label</p>
        </div>
      </div>
    </div>
  </Frame>
);

/* ================================================================= *
 * 1 · Button
 * ================================================================= */
export const Buttons = () => (
  <Frame>
    <div className="space-y-6 max-w-container">
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="quiet">Quiet link</Button>
        <Button variant="accent">Accent (once/view)</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button disabled>Disabled</Button>
      </div>
      <div className="max-w-[20rem]">
        <Button full>Full width</Button>
      </div>
    </div>
  </Frame>
);

/* ================================================================= *
 * 2 · Card
 * ================================================================= */
export const Cards = () => (
  <Frame>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-container">
      {["top", "full", "none"].map((divider) => (
        <Card key={divider} divider={divider}>
          <Card.Eyebrow>Daily · vegan capsule</Card.Eyebrow>
          <Card.Title>Magnesium Bisglycinate</Card.Title>
          <Card.Body>
            <p className="text-ink-500 text-sm">
              divider=&quot;{divider}&quot; — no shadow, hairlines only.
            </p>
          </Card.Body>
          <Card.Footer>
            <span className="tabular-nums">$28</span>
            <Button variant="secondary" size="sm">Add</Button>
          </Card.Footer>
        </Card>
      ))}
    </div>
  </Frame>
);

/* ================================================================= *
 * 3 · Input
 * ================================================================= */
export const Inputs = () => (
  <Frame>
    <div className="max-w-[24rem] space-y-5">
      <Input label="First name" placeholder="Jordan" />
      <Input
        label="Email"
        type="email"
        placeholder="you@domain.com"
        helper="Underline only — never boxed."
      />
      <Input
        label="Discount code"
        defaultValue="WRONGCODE"
        error="That code has expired."
      />
    </div>
  </Frame>
);

/* ================================================================= *
 * 4 · Badge (NSF / USP / Clean Label Project)
 * ================================================================= */
export const Badges = () => (
  <Frame>
    <div className="space-y-5 max-w-container">
      <div className="flex flex-wrap gap-1">
        <CertBadge cert="nsf" />
        <CertBadge cert="usp" />
        <CertBadge cert="cleanLabel" />
        <CertBadge cert="gmp" />
        <CertBadge cert="nonGmo" />
      </div>
      <div className="flex flex-wrap gap-1">
        <Badge tone="default">Default</Badge>
        <Badge tone="good">In stock</Badge>
        <Badge tone="warn">Low stock</Badge>
        <Badge tone="solid">New</Badge>
      </div>
    </div>
  </Frame>
);

/* ================================================================= *
 * 5 · IngredientTable
 * ================================================================= */
export const Ingredients = () => (
  <Frame>
    <div className="max-w-[36rem]">
      <IngredientTable
        caption="Supplement facts"
        servingSize="2 capsules"
        servingsPerContainer="60"
        rows={[
          { name: "Magnesium (as bisglycinate)", amount: "300 mg", dv: "71%", emphasis: true },
          { name: "Vitamin D3 (cholecalciferol)", amount: "25 mcg", dv: "125%" },
          { name: "Zinc (as picolinate)", amount: "15 mg", dv: "136%" },
          { name: "L-Theanine", amount: "200 mg", dv: null, note: "Sustainably fermented" },
        ]}
      />
    </div>
  </Frame>
);

/* ================================================================= *
 * 6 · CTA (holds the single accent)
 * ================================================================= */
export const CallToAction = () => (
  <CTA
    eyebrow="Standard practice"
    title="Held to a pharmacopeia, not a marketing calendar."
    body="Every lot is assayed by an independent lab and the certificate of analysis is published against its batch number."
    actionLabel="Shop the range"
    secondaryLabel="View a certificate of analysis"
    accent
  />
);
CallToAction.parameters = { layout: "fullscreen" };
