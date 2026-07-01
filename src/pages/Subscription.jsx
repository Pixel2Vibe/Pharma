import React, { useMemo, useState } from "react";
import { cn } from "../components/cn.js";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Section, Eyebrow } from "../components/Section.jsx";
import { Button } from "../components/Button.jsx";
import { PRODUCTS, productBySlug } from "../lib/data.js";

const TIMES = [
  { key: "morning", label: "Morning Routine", note: "With breakfast" },
  { key: "afternoon", label: "Afternoon Routine", note: "Early, to protect sleep" },
  { key: "evening", label: "Evening Routine", note: "30–60 min before bed" },
];

const CADENCE_DAYS = { 30: 30, 60: 60, 90: 90 };

function addDays(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString(undefined, { month: "long", day: "numeric" });
}

/* Seven-day adherence ticks — illustrative supplement tracking. */
const ADHERENCE = [true, true, true, false, true, true, false];

export default function Subscription() {
  const [ritual, setRitual] = useState([
    { slug: "the-daily", when: "morning" },
    { slug: "omega-3-triglyceride", when: "morning" },
    { slug: "l-theanine", when: "afternoon" },
    { slug: "magnesium-glycinate", when: "evening" },
  ]);
  const [cadence, setCadence] = useState("60");
  const [paused, setPaused] = useState(false);
  const [skipNext, setSkipNext] = useState(false);
  const [taken, setTaken] = useState(() => new Set());

  const items = ritual.map((r) => ({ ...r, product: productBySlug(r.slug) })).filter((r) => r.product);
  const monthly = Math.round(
    items.reduce((sum, it) => sum + it.product.price, 0) * 0.85 * (30 / CADENCE_DAYS[cadence])
  );

  const nextDate = useMemo(() => {
    const base = CADENCE_DAYS[cadence];
    return addDays(skipNext ? base * 2 : base);
  }, [cadence, skipNext]);

  const available = PRODUCTS.filter((p) => !ritual.some((r) => r.slug === p.slug));

  function addTo(when, slug) {
    if (!slug) return;
    setRitual((prev) => [...prev, { slug, when }]);
  }
  function remove(slug) {
    setRitual((prev) => prev.filter((r) => r.slug !== slug));
    setTaken((prev) => {
      const next = new Set(prev);
      next.delete(slug);
      return next;
    });
  }
  function toggleTaken(slug) {
    setTaken((prev) => {
      const next = new Set(prev);
      next.has(slug) ? next.delete(slug) : next.add(slug);
      return next;
    });
  }

  const takenCount = items.filter((it) => taken.has(it.slug)).length;

  return (
    <>
      {/* Header */}
      <Container className="py-12 md:py-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[42rem]">
            <Eyebrow>Subscription · Your Ritual</Eyebrow>
            <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl">
              Build the ritual. Change it whenever.
            </h1>
            <p className="mt-6 font-body text-lg text-ink-700">
              Organize what you take by time of day, and adjust the whole thing
              on your terms — pause, skip a shipment, or change how often it
              arrives. No emails to send, no hoops.
            </p>
          </div>
        </div>
      </Container>

      {/* Shipment control bar */}
      <Section surface="paper-100" divider space="sm">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.2fr_1fr_1fr_auto] md:items-end">
          <div>
            <Eyebrow className="mb-1">Next shipment</Eyebrow>
            <p className="font-display text-2xl tracking-tight text-ink-900">
              {paused ? "Paused" : nextDate}
            </p>
            <p className="font-body text-xs text-ink-500">
              {paused ? "Resume anytime" : `${items.length} items · ships every ${cadence} days`}
            </p>
          </div>

          <div>
            <Eyebrow className="mb-2">Refill cadence</Eyebrow>
            <div className="flex gap-2">
              {Object.keys(CADENCE_DAYS).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setCadence(d)}
                  className={cn(
                    "border px-2 py-1 font-body text-sm tabular-nums transition-colors",
                    cadence === d ? "border-ink-900 text-ink-900" : "border-rule text-ink-500 hover:border-ink-500"
                  )}
                >
                  {d}d
                </button>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow className="mb-1">Estimated total</Eyebrow>
            <p className="font-display text-2xl tabular-nums text-ink-900">${monthly}</p>
            <p className="font-body text-xs text-ink-500">per month · 15% subscriber saving applied</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" size="md" onClick={() => setSkipNext((v) => !v)} disabled={paused}>
              {skipNext ? "Un-skip" : "Skip next"}
            </Button>
            <Button variant={paused ? "primary" : "secondary"} size="md" onClick={() => setPaused((v) => !v)}>
              {paused ? "Resume" : "Pause"}
            </Button>
          </div>
        </div>
      </Section>

      {/* Ritual builder */}
      <Section divider>
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-3">
          {TIMES.map((t) => {
            const cols = items.filter((it) => it.when === t.key);
            return (
              <div key={t.key}>
                <div className="flex items-baseline justify-between border-b border-ink-900 pb-2">
                  <h2 className="font-display text-2xl text-ink-900">{t.label}</h2>
                  <span className="font-body text-xs uppercase tracking-wide text-ink-500">{t.note}</span>
                </div>

                {cols.length === 0 && (
                  <p className="mt-4 font-body text-sm text-ink-500">Nothing here yet.</p>
                )}

                {cols.map((it) => (
                  <div key={it.slug} className="flex items-start justify-between gap-3 border-b border-rule py-3">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={taken.has(it.slug)}
                        onChange={() => toggleTaken(it.slug)}
                        className="mt-1 h-2 w-2 accent-ink-900"
                        aria-label={`Mark ${it.product.name} taken today`}
                      />
                      <span>
                        <Link href={`/product/${it.slug}`} className={cn("font-body text-base hover:text-accent", taken.has(it.slug) ? "text-ink-500 line-through" : "text-ink-900")}>
                          {it.product.name}
                        </Link>
                        <span className="block font-body text-xs text-ink-500">
                          {it.product.servingSize} · ${it.product.price}
                        </span>
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => remove(it.slug)}
                      className="font-body text-xs uppercase tracking-wide text-ink-500 hover:text-signal-warn"
                      aria-label={`Remove ${it.product.name}`}
                    >
                      Remove
                    </button>
                  </div>
                ))}

                {/* Add control */}
                <div className="mt-4">
                  <label className="sr-only" htmlFor={`add-${t.key}`}>Add to {t.label}</label>
                  <select
                    id={`add-${t.key}`}
                    value=""
                    onChange={(e) => addTo(t.key, e.target.value)}
                    className="w-full rounded-none border-0 border-b border-rule bg-transparent px-0 py-2 font-body text-sm uppercase tracking-wide text-ink-500 focus:border-ink-900 focus:outline-none"
                  >
                    <option value="" disabled>+ Add a supplement</option>
                    {available.map((p) => (
                      <option key={p.slug} value={p.slug}>{p.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Tracking */}
      <Section surface="paper-100" divider>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <Eyebrow>Today</Eyebrow>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900">
              {takenCount} of {items.length} taken
            </h2>
            <p className="mt-3 max-w-md font-body text-base text-ink-700">
              Check items off as you take them. Tracking is private to you and
              simply helps you keep the habit — there&rsquo;s no streak to lose,
              no nudge to feel guilty about.
            </p>
          </div>
          <div>
            <Eyebrow className="mb-3">This week</Eyebrow>
            <div className="flex items-end gap-3">
              {ADHERENCE.map((done, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <span
                    className={cn(
                      "h-8 w-8 border border-ink-900",
                      done ? "bg-ink-900" : "bg-transparent"
                    )}
                    aria-hidden="true"
                  />
                  <span className="font-body text-xs text-ink-500">
                    {["M", "T", "W", "T", "F", "S", "S"][idx]}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 font-body text-sm text-ink-500">
              5 of 7 days this week. Consistency matters more than perfection.
            </p>
          </div>
        </div>
      </Section>

      {/* Footer actions */}
      <Container className="py-12 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
          <p className="font-body text-sm text-ink-500">
            Need to change what&rsquo;s in your routine based on new goals?
          </p>
          <div className="flex flex-wrap gap-3">
            <Button as={Link} href="/assessment" variant="secondary" size="md">Retake assessment</Button>
            <Button as={Link} href="/pharmacist" variant="quiet" size="md">Ask a pharmacist</Button>
          </div>
        </div>
      </Container>
    </>
  );
}
