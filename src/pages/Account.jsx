import React from "react";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Section, Eyebrow } from "../components/Section.jsx";
import { Button } from "../components/Button.jsx";
import { Badge } from "../components/Badge.jsx";

const ORDERS = [
  { id: "AP-10428", date: "12 June 2026", items: "The Daily, Omega-3, Magnesium", total: "$94", status: "Delivered", lot: "M-2410-088" },
  { id: "AP-10192", date: "13 April 2026", items: "The Daily, Omega-3, Magnesium", total: "$94", status: "Delivered", lot: "A-2409-117" },
  { id: "AP-09955", date: "12 February 2026", items: "The Daily, Omega-3", total: "$66", status: "Delivered", lot: "O-2409-330" },
];

const CONSULTS = [
  { date: "10 June 2026", subject: "Iron alongside levothyroxine", status: "Answered", by: "Dr. N. Feld, PharmD" },
  { date: "2 March 2026", subject: "Omega-3 before a procedure", status: "Answered", by: "Dr. R. Menon, MD" },
];

function Row({ children, className = "" }) {
  return <div className={`border-t border-rule py-4 ${className}`}>{children}</div>;
}

export default function Account() {
  return (
    <>
      {/* Header */}
      <Container className="py-12 md:py-16">
        <Eyebrow>Your Account</Eyebrow>
        <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl">
          Good evening, Elena.
        </h1>
        <p className="mt-4 font-body text-lg text-ink-700">
          Everything in one calm place — your health profile, your ritual, your
          orders, and every certificate for what you&rsquo;ve taken.
        </p>
      </Container>

      {/* Health profile — the thing that makes recommendations safe */}
      <Section surface="paper-100" divider>
        <div className="flex items-baseline justify-between">
          <Eyebrow>Health profile</Eyebrow>
          <button className="font-body text-xs uppercase tracking-wide text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900">
            Edit
          </button>
        </div>
        <p className="mt-3 max-w-xl font-body text-base text-ink-700">
          This is what our pharmacist logic checks every recommendation against.
          Keep it current and we&rsquo;ll keep flagging anything that
          doesn&rsquo;t fit.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
          <div>
            <Eyebrow className="mb-3">Medications</Eyebrow>
            <div className="flex flex-wrap gap-2">
              <Badge>Levothyroxine</Badge>
            </div>
          </div>
          <div>
            <Eyebrow className="mb-3">Allergies</Eyebrow>
            <div className="flex flex-wrap gap-2">
              <Badge tone="warn">Shellfish</Badge>
            </div>
          </div>
          <div>
            <Eyebrow className="mb-3">Conditions</Eyebrow>
            <div className="flex flex-wrap gap-2">
              <Badge>Thyroid — managed</Badge>
            </div>
          </div>
        </div>
        <div className="mt-8 border-l-2 border-ink-900 pl-4">
          <p className="font-body text-sm text-ink-700">
            <span className="font-medium text-ink-900">Active advisory.</span>{" "}
            Iron and magnesium in your routine are spaced four hours from your
            levothyroxine. <Link href="/pharmacist" className="underline decoration-rule underline-offset-4 hover:decoration-ink-900">Ask a pharmacist</Link> if anything changes.
          </p>
        </div>
      </Section>

      {/* Subscription snapshot */}
      <Section divider>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>Your ritual</Eyebrow>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900">
              4 supplements · next 12 August
            </h2>
            <p className="mt-3 max-w-md font-body text-base text-ink-700">
              Ships every 60 days. Morning: The Daily, Omega-3. Afternoon:
              L-Theanine. Evening: Magnesium Glycinate.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button as={Link} href="/subscription" variant="secondary" size="md">Manage ritual</Button>
              <Button as={Link} href="/subscription" variant="quiet" size="md">Skip next shipment</Button>
            </div>
          </div>
          <div className="border-l border-rule pl-8">
            <Eyebrow className="mb-3">Saved certificates</Eyebrow>
            <ul className="space-y-2">
              {["M-2410-088", "A-2409-117", "O-2409-330"].map((lot) => (
                <li key={lot}>
                  <Link
                    href={`/verify?lot=${lot}`}
                    className="font-body text-sm tabular-nums text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900"
                  >
                    {lot}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Orders */}
      <Section surface="paper-100" divider>
        <Eyebrow className="mb-6">Order history</Eyebrow>
        <div>
          <div className="hidden border-b border-ink-900 pb-2 font-body text-xs uppercase tracking-wide text-ink-500 md:grid md:grid-cols-[8rem_1fr_6rem_7rem_6rem] md:gap-4">
            <span>Order</span><span>Items</span><span>Total</span><span>Status</span><span className="text-right">Batch</span>
          </div>
          {ORDERS.map((o) => (
            <Row key={o.id} className="md:grid md:grid-cols-[8rem_1fr_6rem_7rem_6rem] md:items-baseline md:gap-4">
              <div>
                <p className="font-body text-sm tabular-nums text-ink-900">{o.id}</p>
                <p className="font-body text-xs text-ink-500">{o.date}</p>
              </div>
              <p className="mt-1 font-body text-sm text-ink-700 md:mt-0">{o.items}</p>
              <p className="mt-1 font-body text-sm tabular-nums text-ink-900 md:mt-0">{o.total}</p>
              <p className="mt-1 font-body text-xs uppercase tracking-wide text-signal-good md:mt-0">{o.status}</p>
              <Link href={`/verify?lot=${o.lot}`} className="mt-1 block font-body text-xs tabular-nums text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900 md:mt-0 md:text-right">
                {o.lot}
              </Link>
            </Row>
          ))}
        </div>
      </Section>

      {/* Consultations */}
      <Section divider>
        <div className="flex items-baseline justify-between">
          <Eyebrow>Pharmacist consultations</Eyebrow>
          <Button as={Link} href="/pharmacist" variant="quiet" size="md">New consultation</Button>
        </div>
        <div className="mt-6">
          {CONSULTS.map((c) => (
            <Row key={c.subject} className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-body text-base text-ink-900">{c.subject}</p>
                <p className="font-body text-xs text-ink-500">{c.date} · {c.by}</p>
              </div>
              <span className="font-body text-xs uppercase tracking-wide text-signal-good">{c.status}</span>
            </Row>
          ))}
        </div>
      </Section>
    </>
  );
}
