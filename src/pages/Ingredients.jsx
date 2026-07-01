import React, { useMemo, useState } from "react";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Eyebrow } from "../components/Section.jsx";
import { Input } from "../components/Input.jsx";
import { EvidenceGrade } from "../components/EvidenceGrade.jsx";
import { INGREDIENTS } from "../lib/data.js";

/**
 * Ingredient Encyclopedia — the index. A reference work, not a shelf. Every
 * entry is searchable and leads with its evidence grade, so the science is the
 * first thing you see about any compound.
 */
export default function Ingredients() {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    const list = query
      ? INGREDIENTS.filter(
          (i) =>
            i.name.toLowerCase().includes(query) ||
            i.aka.toLowerCase().includes(query) ||
            i.class.toLowerCase().includes(query)
        )
      : INGREDIENTS;
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [q]);

  return (
    <Container className="py-12 md:py-16">
      <div className="max-w-[46rem]">
        <Eyebrow>Reference</Eyebrow>
        <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl">
          The Ingredient Encyclopedia.
        </h1>
        <p className="mt-6 font-body text-lg text-ink-700">
          A plain-language monograph for every compound we use — what it is,
          where it comes from, what the human trials actually show, and how it
          interacts with medication. Read it before you buy anything, ours or
          anyone&rsquo;s.
        </p>
      </div>

      <div className="mt-10 max-w-md">
        <Input
          label="Search ingredients"
          placeholder="Magnesium, omega-3, ashwagandha…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <ul className="mt-10 border-t border-rule">
        {results.map((ing) => (
          <li key={ing.slug}>
            <Link
              href={`/ingredient/${ing.slug}`}
              className="group grid grid-cols-1 gap-2 border-b border-rule py-5 transition-colors hover:border-ink-900 md:grid-cols-[1.2fr_1.6fr_auto] md:items-center md:gap-6"
            >
              <div>
                <p className="font-display text-2xl leading-tight tracking-tight text-ink-900 group-hover:text-accent">
                  {ing.name}
                </p>
                <p className="font-body text-xs uppercase tracking-wide text-ink-500">
                  {ing.class} · {ing.aka}
                </p>
              </div>
              <p className="font-body text-sm text-ink-700">{ing.whatItIs.split(".")[0]}.</p>
              <div className="md:justify-self-end">
                <EvidenceGrade grade={ing.evidenceGrade} />
              </div>
            </Link>
          </li>
        ))}
        {results.length === 0 && (
          <li className="py-10 font-body text-base text-ink-500">
            No ingredient matches &ldquo;{q}&rdquo;. We only publish monographs
            for compounds we actually use.
          </li>
        )}
      </ul>
    </Container>
  );
}
