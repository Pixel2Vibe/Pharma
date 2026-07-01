import React, { useEffect, useState } from "react";
import { cn } from "../components/cn.js";
import { Link, getQuery } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Section, Eyebrow } from "../components/Section.jsx";
import { Button } from "../components/Button.jsx";
import { Input } from "../components/Input.jsx";
import { TrustMarks } from "../components/TrustMarks.jsx";
import { BATCHES, batchByLot } from "../lib/data.js";

const SAMPLE_LOTS = Object.keys(BATCHES);

/* One certificate line: test name, result, pass indicator. */
function TestRow({ test }) {
  return (
    <tr className="border-b border-rule align-baseline">
      <td className="py-2 pr-4 font-body text-base text-ink-700">{test.name}</td>
      <td className="py-2 pr-4 text-right font-body text-base tabular-nums text-ink-900">
        {test.result}
      </td>
      <td className="py-2 text-right">
        <span
          className={cn(
            "font-body text-xs uppercase tracking-wide",
            test.status === "good" ? "text-signal-good" : "text-signal-warn"
          )}
        >
          {test.status === "good" ? "Pass" : "Review"}
        </span>
      </td>
    </tr>
  );
}

function Certificate({ lot, batch }) {
  return (
    <div className="border border-ink-900">
      {/* Certificate header */}
      <div className="flex flex-col gap-4 border-b border-ink-900 p-5 md:flex-row md:items-center md:justify-between md:p-6">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-2 w-2 rounded-full bg-signal-good" aria-hidden="true" />
            <Eyebrow>Verified · Certificate of Analysis</Eyebrow>
          </div>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900">
            {batch.product}
          </h2>
          <p className="mt-1 font-body text-sm tabular-nums text-ink-500">Lot {lot}</p>
        </div>
        <Link
          href={`/product/${batch.productSlug}`}
          className="font-body text-xs uppercase tracking-wide text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900"
        >
          View product →
        </Link>
      </div>

      {/* Meta */}
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-rule p-5 md:grid-cols-4 md:p-6">
        {[
          ["Manufactured", batch.manufactured],
          ["Best before", batch.expiry],
          ["Facility", batch.facility],
          ["Testing standard", batch.standard],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="font-body text-xs uppercase tracking-wide text-ink-500">{k}</dt>
            <dd className="mt-1 font-body text-sm text-ink-900">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Results */}
      <div className="p-5 md:p-6">
        <Eyebrow className="mb-3">Laboratory results</Eyebrow>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-ink-900">
              <th className="py-1 font-body text-xs font-medium uppercase tracking-wide text-ink-500">Assay</th>
              <th className="py-1 text-right font-body text-xs font-medium uppercase tracking-wide text-ink-500">Result / spec</th>
              <th className="py-1 text-right font-body text-xs font-medium uppercase tracking-wide text-ink-500">Status</th>
            </tr>
          </thead>
          <tbody>
            {batch.tests.map((t) => (
              <TestRow key={t.name} test={t} />
            ))}
          </tbody>
        </table>

        <div className="mt-6 border-t border-rule pt-5">
          <Eyebrow className="mb-3">Third-party certifications for this lot</Eyebrow>
          <TrustMarks certs={batch.certs} size="lg" />
        </div>
      </div>
    </div>
  );
}

export default function BatchVerification() {
  const [lot, setLot] = useState("");
  const [submitted, setSubmitted] = useState(null); // null | { lot, batch|null }

  // Deep link support: /verify?lot=A-2409-117
  useEffect(() => {
    const q = getQuery().get("lot");
    if (q) {
      setLot(q);
      setSubmitted({ lot: q.toUpperCase(), batch: batchByLot(q) });
    }
  }, []);

  function onSubmit(e) {
    e.preventDefault();
    const clean = lot.trim().toUpperCase();
    if (!clean) return;
    setSubmitted({ lot: clean, batch: batchByLot(clean) });
  }

  return (
    <>
      <Container className="py-12 md:py-16">
        <div className="max-w-[46rem]">
          <Eyebrow>Public Batch Records</Eyebrow>
          <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl">
            Verify what&rsquo;s in your bottle.
          </h1>
          <p className="mt-6 font-body text-lg text-ink-700">
            Enter the lot number printed on the base of any Apotheca bottle to
            open its certificate of analysis — the same lab results our own team
            releases each batch on. No account, no login.
          </p>
        </div>

        {/* Lookup */}
        <form onSubmit={onSubmit} className="mt-10 max-w-md">
          <div className="flex items-end gap-4">
            <Input
              label="Lot number"
              placeholder="e.g. A-2409-117"
              value={lot}
              onChange={(e) => setLot(e.target.value)}
              wrapperClassName="flex-1"
            />
            <Button type="submit" variant="primary" size="lg">Verify</Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-body text-xs text-ink-500">Try a sample:</span>
            {SAMPLE_LOTS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setLot(s);
                  setSubmitted({ lot: s, batch: batchByLot(s) });
                }}
                className="font-body text-xs tabular-nums text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900"
              >
                {s}
              </button>
            ))}
          </div>
        </form>
      </Container>

      {/* Result */}
      {submitted && (
        <Container className="pb-16">
          {submitted.batch ? (
            <Certificate lot={submitted.lot} batch={submitted.batch} />
          ) : (
            <div className="max-w-xl border-l-2 border-signal-warn pl-5">
              <p className="font-body text-sm uppercase tracking-wide text-signal-warn">
                No record for lot {submitted.lot}
              </p>
              <p className="mt-2 font-body text-base text-ink-700">
                We couldn&rsquo;t find a certificate for that lot. Check the
                number against the base of the bottle — or if it looks right and
                still won&rsquo;t verify, that&rsquo;s worth reporting to us.
              </p>
              <div className="mt-4">
                <Button as={Link} href="/pharmacist" variant="secondary" size="md">
                  Report to our team
                </Button>
              </div>
            </div>
          )}
        </Container>
      )}

      {/* How it works */}
      <Section surface="paper-100" divider>
        <Eyebrow className="mb-8">How verification works</Eyebrow>
        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            ["01", "Every lot is tested", "Before a batch ships, an independent lab tests identity, potency, and contaminants against a public specification."],
            ["02", "Results are published", "We upload the certificate under its lot number here — the good numbers and, if it ever happened, the ones that failed and were destroyed."],
            ["03", "You check your bottle", "Match the lot on your bottle to the record. What you take and what the lab tested are the same thing."],
          ].map(([n, title, body]) => (
            <li key={n}>
              <p className="font-body text-sm tabular-nums text-ink-500">{n}</p>
              <h3 className="mt-2 font-display text-xl text-ink-900">{title}</h3>
              <p className="mt-2 font-body text-sm text-ink-700">{body}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
