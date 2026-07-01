import React from "react";
import { Link, useRouter } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Section, SectionHeading, Eyebrow } from "../components/Section.jsx";
import { Button } from "../components/Button.jsx";
import { CertCard } from "../components/TrustMarks.jsx";
import { CTA } from "../components/CTA.jsx";
import { CERTIFICATIONS } from "../lib/data.js";

/* The commitments, stated as things you can check rather than values we hold. */
const COMMITMENTS = [
  {
    n: "01",
    title: "Every lot is tested, and the results are public.",
    body: "We publish a certificate of analysis under the lot number on your bottle. Identity, potency, heavy metals, microbials — the numbers, not a seal.",
    href: "/verify",
    action: "Verify a batch",
  },
  {
    n: "02",
    title: "We name the source country of every ingredient.",
    body: "Where a compound is made changes its quality. So we print the origin on every product page, ingredient by ingredient.",
    href: "/ingredients",
    action: "Read the encyclopedia",
  },
  {
    n: "03",
    title: "We grade our own evidence, including where it's weak.",
    body: "Each ingredient carries a Limited / Moderate / Strong grade for the human data behind it. We'd rather tell you it's thin than imply it isn't.",
    href: "/journal/what-third-party-testing-means",
    action: "How we grade",
  },
  {
    n: "04",
    title: "A pharmacist can veto a sale.",
    body: "If something interacts with your medication or isn't right for your condition, our pharmacist will say so — even when it costs us the order.",
    href: "/pharmacist",
    action: "Talk to a pharmacist",
  },
];

/* Regulatory facts, plainly. */
const COMPLIANCE = [
  ["Manufacturing", "All products are made in facilities registered with the FDA and audited to current Good Manufacturing Practice (cGMP)."],
  ["Labeling", "Supplement Facts panels follow 21 CFR 101.36. We add source country and per-lot testing beyond what the regulation requires."],
  ["Claims", "We make structure/function claims only, carry the required FDA disclaimer, and do not claim to diagnose, treat, cure, or prevent disease."],
  ["Adverse events", "We maintain a monitored channel for adverse event reports as required, and act on them regardless of volume."],
  ["Data & privacy", "Health information you share is encrypted, used only to serve you, never sold, and deleted on request."],
  ["Recalls", "Any recall or failed lot is posted here and emailed to affected customers. To date: none."],
];

export default function Transparency() {
  const { navigate } = useRouter();

  return (
    <>
      {/* Hero */}
      <Container className="py-12 md:py-20">
        <div className="max-w-[52rem]">
          <Eyebrow>Compliance & Transparency Center</Eyebrow>
          <h1 className="mt-4 font-display text-5xl leading-[1.03] tracking-tight text-ink-900 md:text-6xl">
            The whole point is that you don&rsquo;t have to trust us.
          </h1>
          <p className="mt-6 font-body text-lg text-ink-700">
            Trust in this industry has been spent on marketing. We&rsquo;re
            trying to earn it back with things you can independently check —
            lab results, source countries, evidence grades, and a pharmacist who
            can tell you no. Here is all of it, in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} href="/verify" variant="primary" size="lg">Verify a batch</Button>
            <Button as={Link} href="/ingredients" variant="secondary" size="lg">Read the evidence</Button>
          </div>
        </div>
      </Container>

      {/* Commitments */}
      <Section surface="paper-100" divider>
        <SectionHeading eyebrow="Our commitments" title="Four promises you can verify yourself." />
        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
          {COMMITMENTS.map((c) => (
            <div key={c.n} className="border-t border-rule pt-4">
              <p className="font-body text-sm tabular-nums text-ink-500">{c.n}</p>
              <h3 className="mt-2 font-display text-2xl leading-tight text-ink-900">{c.title}</h3>
              <p className="mt-3 font-body text-base text-ink-700">{c.body}</p>
              <Link
                href={c.href}
                className="mt-4 inline-block font-body text-xs uppercase tracking-wide text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900"
              >
                {c.action} →
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Certifications explained */}
      <Section divider>
        <SectionHeading
          eyebrow="The seals, decoded"
          title="What each certification actually verifies."
          lede="A badge is only worth the testing behind it. Here's what ours mean — and, on any product, we only show the ones that apply to that specific formula."
        />
        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-4 md:grid-cols-2">
          {Object.keys(CERTIFICATIONS).map((cert) => (
            <CertCard key={cert} cert={cert} />
          ))}
        </div>
      </Section>

      {/* Regulatory */}
      <Section surface="paper-100" divider>
        <SectionHeading eyebrow="Regulatory" title="Where we stand with the rules." />
        <dl className="mt-10 max-w-[52rem]">
          {COMPLIANCE.map(([k, v]) => (
            <div key={k} className="border-t border-rule py-6 md:grid md:grid-cols-[14rem_1fr] md:gap-8">
              <dt className="font-display text-xl text-ink-900">{k}</dt>
              <dd className="mt-2 font-body text-base text-ink-700 md:mt-0">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 font-body text-xs leading-normal text-ink-500">
          These statements have not been evaluated by the Food and Drug
          Administration. Our products are not intended to diagnose, treat, cure,
          or prevent any disease.
        </p>
      </Section>

      <CTA
        eyebrow="Still deciding?"
        title="Start with what's safe for you."
        body="The assessment checks any routine against your medications and conditions before you buy a thing. It's the most honest place to begin."
        actionLabel="Take the assessment"
        onAction={() => navigate("/assessment")}
        secondaryLabel="Talk to a pharmacist"
        onSecondary={() => navigate("/pharmacist")}
      />
    </>
  );
}
