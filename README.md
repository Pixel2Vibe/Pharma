# Apothecary — Design System

A monochrome, apothecary-inspired e-commerce design system for a nutrition
supplements brand. The governing idea is restraint: **one serif, one sans, one
accent used exactly once per view.** No shadows, no gradients, no rounded
container larger than 4px. Negative space is treated as a material, not a gap.

## Principles (and how they are enforced)

| Rule | Where it lives |
| --- | --- |
| No shadows | `tailwind.config.js` ships only `boxShadow.none` |
| No gradients | `backgroundImage: {}` + `gradientColorStops: false` core plugin |
| No radius > 4px | `borderRadius` limited to `none / xs(2) / sm(4)` |
| Hairlines only | `borderWidth` default is `1px`, color `rule (#E5E2DA)` |
| 8pt grid | `spacing` scale overridden to 8px steps |
| 1.25 type scale, 16 base, 1.55 leading | `fontSize` + `lineHeight` in the config |
| One accent per view | `accent (#7A5C3F)` used once — see `CTA` |

## Deliverables

1. **`tokens.json`** — source-of-truth design tokens (color, type, space, radius…).
2. **`Button`** — square, hairline-based. `primary · secondary · quiet · accent`.
3. **`Card`** — no shadow, no boxed border; hairlines + space only.
4. **`Input`** — underline only, never boxed; label / helper / error.
5. **`Badge`** — trust marks (NSF, USP, Clean Label Project…) + status signals.
6. **`IngredientTable`** — supplement-facts ledger, hairline rows, tabular figures.
7. **`CTA`** — the closing section; home of the single per-view accent.

All seven are demoed in one Storybook file: `src/DesignSystem.stories.jsx`.
The single composed page is `src/DesignSystemPage.jsx` (it also re-exports the
components and `tokens.json`).

## Run it

```bash
npm install
npm run dev          # the composed page (Vite)   → http://localhost:5173
npm run storybook    # component catalogue         → http://localhost:6006
```

## The one-accent rule

`accent` (`#7A5C3F`, warm brown) appears **once** on any given view. On the
sample page it is spent on the closing `CTA`'s primary action. `<CTA accent={false} />`
falls the action back to solid ink, so the rule can't be broken by accident when
the accent has already been used elsewhere.

## Fonts

Cormorant Garamond (display) and Inter (body) are loaded from Google Fonts in
`index.html` and `.storybook/preview-head.html`. Swap in Fraunces / Söhne by
editing those two `<link>`s and the `fontFamily` in `tailwind.config.js`.
