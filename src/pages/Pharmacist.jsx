import React, { useState } from "react";
import { cn } from "../components/cn.js";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Section, SectionHeading, Eyebrow } from "../components/Section.jsx";
import { Button } from "../components/Button.jsx";
import { Input } from "../components/Input.jsx";

/* Four ways to reach a pharmacist. */
const CHANNELS = [
  {
    id: "chat",
    label: "Live chat",
    hours: "Mon–Sat, 8am–8pm ET",
    body: "A licensed pharmacist, not a bot and not a script. Typical reply under two minutes during hours.",
    cta: "Start a chat",
  },
  {
    id: "callback",
    label: "Schedule a callback",
    hours: "Same or next day",
    body: "Pick a time and a pharmacist calls you. Better for anything you'd rather talk through than type.",
    cta: "Book a time",
  },
  {
    id: "review",
    label: "Medication interaction review",
    hours: "Within 24 hours",
    body: "Send your current medications and we'll check every supplement against them, in writing, before you buy.",
    cta: "Request a review",
  },
  {
    id: "safety",
    label: "Supplement safety guidance",
    hours: "Within 24 hours",
    body: "Pregnancy, a condition, an upcoming procedure — ask whether something is safe for your situation.",
    cta: "Ask a question",
  },
];

const FAQ = [
  ["Is this really a pharmacist?", "Yes — every consultation is handled by a licensed pharmacist registered in your region. We'll tell you their name and license number on request."],
  ["Does it cost anything?", "No. Interaction reviews and safety questions are free, whether or not you buy. It's part of selling supplements responsibly."],
  ["Will you tell me not to buy something?", "Regularly. If the evidence is thin for your goal, or something interacts with your medication, we'll say so — even if it means no sale."],
  ["What do you do with my health information?", "It's used only to answer your question, stored encrypted, and never sold. You can ask us to delete it at any time."],
];

export default function Pharmacist() {
  const [channel, setChannel] = useState("review");
  const [sent, setSent] = useState(false);

  return (
    <>
      {/* Hero */}
      <Container className="py-12 md:py-16">
        <div className="max-w-[46rem]">
          <Eyebrow>Pharmacist Support</Eyebrow>
          <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink-900 md:text-5xl">
            Talk to a pharmacist before you spend a cent.
          </h1>
          <p className="mt-6 font-body text-lg text-ink-700">
            Supplements interact with medications, conditions, and each other.
            A licensed pharmacist will review your situation and tell you plainly
            what&rsquo;s safe, what isn&rsquo;t, and what simply isn&rsquo;t worth
            it — free, and with no obligation to buy.
          </p>
        </div>
      </Container>

      {/* Channels */}
      <Section divider>
        <SectionHeading eyebrow="How we can help" title="Four ways to reach us." />
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
          {CHANNELS.map((c) => (
            <div
              key={c.id}
              className={cn(
                "flex flex-col border-t pt-4 transition-colors",
                channel === c.id ? "border-ink-900" : "border-rule"
              )}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl text-ink-900">{c.label}</h3>
                <span className="font-body text-xs uppercase tracking-wide text-ink-500">{c.hours}</span>
              </div>
              <p className="mt-2 flex-1 font-body text-base text-ink-700">{c.body}</p>
              <div className="mt-4">
                <Button
                  variant={channel === c.id ? "primary" : "secondary"}
                  size="md"
                  onClick={() => {
                    setChannel(c.id);
                    setSent(false);
                    document.getElementById("consult")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  {c.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Consult form */}
      <Section surface="paper-100" divider id="consult">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Eyebrow>Start a consultation</Eyebrow>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink-900">
              Tell us what you take. We&rsquo;ll do the checking.
            </h2>
            <p className="mt-4 font-body text-base text-ink-700">
              Share your medications and any conditions. A pharmacist reviews
              every interaction and replies in writing — usually within a day,
              sooner over live chat.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Licensed pharmacists, registered in your region",
                "Free, with no obligation to purchase",
                "Encrypted, never sold, deletable on request",
              ].map((point) => (
                <li key={point} className="flex items-baseline gap-3 border-t border-rule pt-3 font-body text-sm text-ink-700">
                  <span className="mt-1 h-1 w-1 shrink-0 bg-ink-900" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div>
            {sent ? (
              <div className="border border-ink-900 p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-2 w-2 rounded-full bg-signal-good" aria-hidden="true" />
                  <Eyebrow>Request received</Eyebrow>
                </div>
                <h3 className="mt-3 font-display text-2xl text-ink-900">
                  A pharmacist is on it.
                </h3>
                <p className="mt-3 font-body text-base text-ink-700">
                  We&rsquo;ve logged your request. You&rsquo;ll hear back at the
                  contact you provided, typically within 24 hours. Nothing has
                  been charged — this is free.
                </p>
                <div className="mt-5">
                  <Button variant="secondary" size="md" onClick={() => setSent(false)}>
                    Send another
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-6"
              >
                <fieldset>
                  <legend className="font-body text-xs uppercase tracking-wider text-ink-500">I&rsquo;d like</legend>
                  <div className="mt-2 flex flex-wrap gap-4">
                    {CHANNELS.map((c) => (
                      <label key={c.id} className="flex cursor-pointer items-center gap-2 font-body text-sm text-ink-700">
                        <input
                          type="radio"
                          name="channel"
                          checked={channel === c.id}
                          onChange={() => setChannel(c.id)}
                          className="h-2 w-2 accent-ink-900"
                        />
                        {c.label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Input label="Name" placeholder="Your name" required />
                  <Input label="Email" type="email" placeholder="you@email.com" required />
                </div>
                <Input
                  label="Current medications"
                  placeholder="e.g. Levothyroxine, Sertraline"
                  helper="List everything, including anything over-the-counter."
                />
                <div>
                  <label htmlFor="msg" className="block font-body text-xs uppercase tracking-wide text-ink-500 mb-1">
                    Your question
                  </label>
                  <textarea
                    id="msg"
                    rows={4}
                    placeholder="What would you like a pharmacist to check?"
                    className="w-full rounded-none border-0 border-b border-rule bg-transparent px-0 py-1 font-body text-base text-ink-900 placeholder:text-ink-500 focus:border-ink-900 focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="accent" size="lg" full>
                  Send to a pharmacist
                </Button>
                <p className="text-center font-body text-xs text-ink-500">
                  This is a demo — no message is actually transmitted.
                </p>
              </form>
            )}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section divider>
        <SectionHeading eyebrow="Good to know" title="Questions people ask first." />
        <dl className="mt-10 max-w-[52rem]">
          {FAQ.map(([q, a]) => (
            <div key={q} className="border-t border-rule py-6 md:grid md:grid-cols-[16rem_1fr] md:gap-8">
              <dt className="font-display text-xl text-ink-900">{q}</dt>
              <dd className="mt-2 font-body text-base text-ink-700 md:mt-0">{a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 font-body text-sm text-ink-500">
          Have a routine in mind already?{" "}
          <Link href="/assessment" className="text-ink-900 underline decoration-rule decoration-1 underline-offset-4 hover:decoration-ink-900">
            Take the assessment
          </Link>{" "}
          and a pharmacist will review the result.
        </p>
      </Section>
    </>
  );
}
