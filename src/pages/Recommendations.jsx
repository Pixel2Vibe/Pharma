import React, { useMemo } from "react";
import { cn } from "../components/cn.js";
import { Link, useRouter } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Section, SectionHeading, Eyebrow } from "../components/Section.jsx";
import { Button } from "../components/Button.jsx";
import { EvidenceGrade } from "../components/EvidenceGrade.jsx";
import { loadAnswers, buildRoutine } from "../lib/assessment.js";

const TIMES = [
  { key: "morning", label: "Morning", note: "With breakfast" },
  { key: "afternoon", label: "Afternoon", note: "Early, to protect sleep" },
  { key: "evening", label: "Evening", note: "30–60 min before bed" },
];

const FLAG_TONE = {
  warn: "border-signal-warn text-signal-warn",
  info: "border-ink-900 text-ink-700",
};

function RoutineItem({ item }) {
  const { product, reason } = item;
  return (
    <div className="flex items-start justify-between gap-4 border-b border-rule py-4">
      <div className="min-w-0">
        <Link
          href={`/product/${product.slug}`}
          className="font-display text-xl leading-tight text-ink-900 hover:text-accent"
        >
          {product.name}
        </Link>
        <p className="mt-1 font-body text-sm text-ink-500">{reason}</p>
        <div className="mt-2">
          <EvidenceGrade grade={product.evidenceGrade} />
        </div>
      </div>
      <div className="shrink-0 text-right">
        <p className="font-body text-sm tabular-nums text-ink-900">${product.price}</p>
        <p className="font-body text-xs text-ink-500">{product.count}</p>
      </div>
    </div>
  );
}

export default function Recommendations() {
  const { navigate } = useRouter();
  const answers = useMemo(() => loadAnswers(), []);
  const { routine, flags, excluded } = useMemo(() => buildRoutine(answers), [answers]);

  const allItems = [...routine.morning, ...routine.afternoon, ...routine.evening];
  const monthly = allItems.reduce((sum, it) => sum + it.product.price, 0);

  if (!answers) {
    return (
      <Container className="max-w-[42rem] py-20 md:py-28 text-center">
        <Eyebrow className="justify-center">Personalized guidance</Eyebrow>
        <h1 className="mt-3 font-display text-4xl tracking-tight text-ink-900">
          Let&rsquo;s build your routine.
        </h1>
        <p className="mx-auto mt-4 max-w-md font-body text-lg text-ink-700">
          Answer five short questions and we&rsquo;ll assemble a routine our
          pharmacist logic has already checked against your medications and
          conditions.
        </p>
        <div className="mt-8 flex justify-center">
          <Button variant="accent" size="lg" onClick={() => navigate("/assessment")}>
            Take the assessment
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <>
      {/* Header */}
      <Container className="max-w-[46rem] py-12 md:py-16">
        <Eyebrow>Your routine · Reviewed by pharmacist logic</Eyebrow>
        <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl">
          Built for your goals, checked against your medications.
        </h1>
        <p className="mt-6 font-body text-lg text-ink-700">
          {allItems.length} supplement{allItems.length === 1 ? "" : "s"},
          organized by when to take them. Nothing here was suggested before it
          was screened for interactions with what you told us.
        </p>
      </Container>

      {/* Safety notices first — safety before shopping. */}
      {(flags.length > 0 || excluded.length > 0) && (
        <Section surface="paper-100" divider space="sm">
          <Eyebrow className="mb-4">Before you begin</Eyebrow>
          <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
            {excluded.length > 0 && (
              <div>
                <h2 className="font-body text-sm font-medium uppercase tracking-wide text-ink-900">
                  Left out for your safety
                </h2>
                <ul className="mt-3">
                  {excluded.map((e) => (
                    <li key={e.name} className="border-t border-rule py-3">
                      <p className="font-body text-base text-ink-900">{e.name}</p>
                      <p className="mt-1 font-body text-sm text-ink-500">{e.reason}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {flags.length > 0 && (
              <div>
                <h2 className="font-body text-sm font-medium uppercase tracking-wide text-ink-900">
                  Worth a conversation
                </h2>
                <ul className="mt-3 space-y-3">
                  {flags.map((f, idx) => (
                    <li
                      key={idx}
                      className={cn("flex gap-3 border-l pl-3", FLAG_TONE[f.level] || FLAG_TONE.info)}
                    >
                      <span className="font-body text-sm text-ink-700">{f.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="mt-6">
            <Button as={Link} href="/pharmacist" variant="secondary" size="md">
              Review with a pharmacist
            </Button>
          </div>
        </Section>
      )}

      {/* The routine */}
      <Section divider>
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-3">
          {TIMES.map((t) => {
            const items = routine[t.key];
            if (!items || items.length === 0) return null;
            return (
              <div key={t.key}>
                <div className="flex items-baseline justify-between border-b border-ink-900 pb-2">
                  <h2 className="font-display text-2xl text-ink-900">{t.label}</h2>
                  <span className="font-body text-xs uppercase tracking-wide text-ink-500">
                    {t.note}
                  </span>
                </div>
                {items.map((it) => (
                  <RoutineItem key={it.product.slug} item={it} />
                ))}
              </div>
            );
          })}
        </div>
      </Section>

      {/* Summary + CTA */}
      <Section surface="ink-900" space="lg">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-md">
            <Eyebrow className="text-paper-100/70">Your monthly ritual</Eyebrow>
            <p className="mt-3 font-display text-5xl tracking-tight text-paper-50 tabular-nums">
              ${monthly}
              <span className="ml-2 font-body text-base text-paper-100/70">/ month</span>
            </p>
            <p className="mt-3 font-body text-sm text-paper-100/80">
              Adjustable any time — pause, skip, or change cadence from your
              subscription dashboard. Free pharmacist review included.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button as={Link} href="/subscription" variant="secondary" size="lg" className="border-paper-100/40 text-paper-50 hover:border-paper-50">
              Build this ritual
            </Button>
            <Button variant="quiet" size="lg" className="text-paper-50" onClick={() => navigate("/assessment")}>
              Retake assessment
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
