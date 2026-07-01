import React from "react";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Section, SectionHeading, Eyebrow } from "../components/Section.jsx";
import { Button } from "../components/Button.jsx";
import { BottleFigure } from "../components/BottleFigure.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { CATEGORIES, PRODUCTS, ARTICLES } from "../lib/data.js";

/* The four public promises, stated plainly. */
const TRUST = [
  {
    title: "Third-Party Tested",
    body: "Every lot is tested by an independent lab, and the certificate is public. Enter a lot number, read the results.",
    href: "/verify",
    action: "Verify a batch",
  },
  {
    title: "Pharmacist Reviewed",
    body: "A licensed pharmacist checks every formula against medications, allergies, and conditions before we recommend it.",
    href: "/pharmacist",
    action: "Talk to a pharmacist",
  },
  {
    title: "Evidence-Based",
    body: "We grade the strength of the human trials behind each ingredient and show our work, including where it is weak.",
    href: "/ingredients",
    action: "Read the evidence",
  },
  {
    title: "Radically Transparent",
    body: "Source country, manufacturer, and dose for every ingredient. Short labels, because we only dose what you're short on.",
    href: "/transparency",
    action: "Transparency Center",
  },
];

/* The three problems the brand exists to solve. */
const PROBLEMS = [
  {
    n: "01",
    problem: "You can't tell if it's real.",
    answer:
      "Adulteration and mislabeling are rife in this category. So we publish a certificate of analysis for every lot, tied to the number printed on your bottle.",
  },
  {
    n: "02",
    problem: "Nobody asked what else you take.",
    answer:
      "Most recommendations ignore your medications, allergies, and conditions. Ours start there — reviewed through pharmacist-guided logic before anything is suggested.",
  },
  {
    n: "03",
    problem: "Marketing outran the science.",
    answer:
      "The industry sells claims. We lead with the trials, name the dose that was studied, and tell you plainly when the evidence is thin.",
  },
];

export default function Home() {
  const featured = PRODUCTS.slice(0, 3);
  const latest = ARTICLES.slice(0, 3);

  return (
    <>
      {/* Hero ---------------------------------------------------------- */}
      <Container className="grid grid-cols-1 items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-20">
        <div className="order-2 md:order-1">
          <Eyebrow>Evidence-Based Supplements</Eyebrow>
          <h1 className="mt-4 font-display text-5xl leading-[1.02] tracking-tight text-ink-900 md:text-[4.5rem]">
            What supplements actually do.
          </h1>
          <p className="mt-6 max-w-md font-body text-lg text-ink-700">
            Transparent ingredients. Verified batches. Personalized guidance,
            reviewed by a pharmacist before it ever reaches you.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button as={Link} href="/assessment" variant="primary" size="lg">
              Take Assessment
            </Button>
            <Button as={Link} href="/ingredients" variant="quiet" size="lg">
              Browse Ingredients
            </Button>
          </div>
          <p className="mt-8 font-body text-xs uppercase tracking-wider text-ink-500">
            Third-Party Tested · Pharmacist Reviewed · Public Batch Records
          </p>
        </div>

        <div className="order-1 flex justify-center md:order-2">
          <BottleFigure
            label="Apotheca"
            line1="Magnesium"
            line2="Glycinate"
            caption="Lot A-2409-117 · Tested 09/2024"
          />
        </div>
      </Container>

      {/* Trust --------------------------------------------------------- */}
      <Section surface="paper-100" divider>
        <SectionHeading
          eyebrow="Why trust us"
          title="Trust, made checkable."
          lede="Four promises, each one you can independently verify. None of them ask you to take our word."
        />
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map((t) => (
            <div key={t.title} className="flex flex-col border-t border-rule pt-3">
              <h3 className="font-display text-xl text-ink-900">{t.title}</h3>
              <p className="mt-2 flex-1 font-body text-sm text-ink-700">
                {t.body}
              </p>
              <Link
                href={t.href}
                className="mt-4 font-body text-xs uppercase tracking-wide text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900"
              >
                {t.action}
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* The three problems -------------------------------------------- */}
      <Section divider>
        <SectionHeading
          eyebrow="Our reason to exist"
          title="Three things the supplement industry got wrong."
        />
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
          {PROBLEMS.map((p) => (
            <div key={p.n}>
              <p className="font-body text-sm tabular-nums text-ink-500">{p.n}</p>
              <h3 className="mt-3 font-display text-2xl leading-tight text-ink-900">
                {p.problem}
              </h3>
              <p className="mt-3 font-body text-base text-ink-700">{p.answer}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Category navigation ------------------------------------------- */}
      <Section surface="paper-100" divider>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Shop by need" title="Eight considered categories." />
          <Link
            href="/shop"
            className="font-body text-xs uppercase tracking-wide text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900"
          >
            View all supplements
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-1 border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <li
              key={c.slug}
              className="border-b border-rule sm:[&:nth-child(odd)]:border-r lg:border-r lg:[&:nth-child(4n)]:border-r-0"
            >
              <Link
                href={`/category/${c.slug}`}
                className="group flex h-full flex-col px-0 py-5 transition-colors sm:px-4"
              >
                <span className="font-body text-xs tabular-nums text-ink-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 font-display text-2xl leading-tight tracking-tight text-ink-900 group-hover:text-accent">
                  {c.name}
                </span>
                <span className="mt-2 font-body text-sm text-ink-500">
                  {c.tagline}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Featured products --------------------------------------------- */}
      <Section divider>
        <SectionHeading
          eyebrow="A place to start"
          title="Formulated on the evidence, not the trend."
          lede="A few of the best-evidenced compounds we make. Every one leads with its ingredients and its trials — scroll a product page and the marketing comes last, if at all."
        />
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </Section>

      {/* Assessment band ----------------------------------------------- */}
      <Section surface="ink-900" space="xl">
        <div className="max-w-[46rem]">
          <Eyebrow className="text-paper-100/70">Personalized guidance</Eyebrow>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-paper-50 md:text-4xl">
            A five-minute assessment, reviewed like a consultation.
          </h2>
          <p className="mt-4 max-w-[38rem] font-body text-lg text-paper-100/80">
            Goals, lifestyle, diet, medications, and conditions — the last two
            are where most brands stop asking. We start there, then build a
            routine our pharmacist logic has already checked for interactions.
          </p>
          <div className="mt-8">
            <Button as={Link} href="/assessment" variant="secondary" size="lg" className="border-paper-100/40 text-paper-50 hover:border-paper-50">
              Begin the assessment
            </Button>
          </div>
        </div>
      </Section>

      {/* Journal preview ----------------------------------------------- */}
      <Section divider>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="The Journal" title="Science, written to be read." />
          <Link
            href="/journal"
            className="font-body text-xs uppercase tracking-wide text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900"
          >
            All articles
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
          {latest.map((a) => (
            <Link
              key={a.slug}
              href={`/journal/${a.slug}`}
              className="group flex flex-col border-t border-rule pt-3 transition-colors hover:border-ink-900"
            >
              <div className="flex items-center justify-between">
                <span className="font-body text-xs uppercase tracking-wider text-ink-500">
                  {a.kicker}
                </span>
                <span className="font-body text-xs text-ink-500">{a.readingTime}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight text-ink-900">
                {a.title}
              </h3>
              <p className="mt-2 font-body text-sm text-ink-700">{a.dek}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
