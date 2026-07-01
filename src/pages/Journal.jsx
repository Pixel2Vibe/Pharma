import React, { useMemo, useState } from "react";
import { cn } from "../components/cn.js";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Eyebrow } from "../components/Section.jsx";
import { ARTICLES } from "../lib/data.js";

/**
 * The Journal — a science-first publication, not a blog. A single lead essay,
 * a kicker filter, then a hairline-ruled reading list. No thumbnails, no
 * "related posts" clutter — typography carries it.
 */
export default function Journal() {
  const kickers = useMemo(
    () => ["All", ...Array.from(new Set(ARTICLES.map((a) => a.kicker)))],
    []
  );
  const [kicker, setKicker] = useState("All");

  const [lead, ...rest] = ARTICLES;
  const list = kicker === "All" ? rest : ARTICLES.filter((a) => a.kicker === kicker);

  return (
    <>
      {/* Masthead */}
      <Container className="border-b border-rule py-12 md:py-16">
        <div className="flex items-baseline justify-between">
          <Eyebrow>The Journal</Eyebrow>
          <span className="font-body text-xs uppercase tracking-wide text-ink-500">
            Evidence, plainly written
          </span>
        </div>
        <h1 className="mt-4 max-w-[52rem] font-display text-5xl leading-[1.03] tracking-tight text-ink-900 md:text-6xl">
          Science, written to be read — not to sell you the next thing.
        </h1>
      </Container>

      {/* Lead essay */}
      {kicker === "All" && (
        <Container className="border-b border-rule py-12 md:py-16">
          <Link href={`/journal/${lead.slug}`} className="group grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-body text-xs uppercase tracking-wider text-accent">{lead.kicker}</span>
                <span className="font-body text-xs text-ink-500">· {lead.readingTime}</span>
              </div>
              <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight text-ink-900 group-hover:text-accent md:text-5xl">
                {lead.title}
              </h2>
            </div>
            <div>
              <p className="font-body text-lg text-ink-700">{lead.dek}</p>
              <p className="mt-4 font-body text-xs uppercase tracking-wide text-ink-500">
                {lead.author} · {lead.date}
              </p>
            </div>
          </Link>
        </Container>
      )}

      {/* Filter + list */}
      <Container className="py-12 md:py-16">
        <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2">
          {kickers.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKicker(k)}
              className={cn(
                "font-body text-xs uppercase tracking-wide transition-colors",
                kicker === k
                  ? "text-ink-900 underline decoration-accent decoration-2 underline-offset-4"
                  : "text-ink-500 hover:text-ink-900"
              )}
            >
              {k}
            </button>
          ))}
        </div>

        <ul className="border-t border-rule">
          {list.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/journal/${a.slug}`}
                className="group grid grid-cols-1 gap-2 border-b border-rule py-6 transition-colors hover:border-ink-900 md:grid-cols-[9rem_1fr_7rem] md:items-baseline md:gap-8"
              >
                <span className="font-body text-xs uppercase tracking-wider text-ink-500">{a.kicker}</span>
                <div>
                  <h3 className="font-display text-2xl leading-tight tracking-tight text-ink-900 group-hover:text-accent">
                    {a.title}
                  </h3>
                  <p className="mt-1 font-body text-sm text-ink-700">{a.dek}</p>
                </div>
                <span className="font-body text-xs text-ink-500 md:text-right">{a.readingTime}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
