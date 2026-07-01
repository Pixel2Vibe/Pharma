import React from "react";
import { Link } from "../lib/router.jsx";
import { Container } from "../components/Container.jsx";
import { Eyebrow } from "../components/Section.jsx";
import { CTA } from "../components/CTA.jsx";
import { useRouter } from "../lib/router.jsx";
import { articleBySlug, ARTICLES } from "../lib/data.js";

/**
 * Article — a single measured reading column. Serif drop-in lede, generous
 * measure, hairline metadata. Nothing in the margins competing for attention.
 */
export default function Article({ slug }) {
  const { navigate } = useRouter();
  const article = articleBySlug(slug);

  if (!article) {
    return (
      <Container className="py-20">
        <h1 className="font-display text-3xl text-ink-900">Article not found.</h1>
        <p className="mt-3 font-body text-base text-ink-700">
          <Link href="/journal" className="underline decoration-rule underline-offset-4 hover:decoration-ink-900">Back to the Journal</Link>.
        </p>
      </Container>
    );
  }

  const more = ARTICLES.filter((a) => a.slug !== slug).slice(0, 2);
  const [first, ...body] = article.body;

  return (
    <>
      <article>
        {/* Header */}
        <Container className="py-12 md:py-16">
          <div className="mx-auto max-w-[44rem]">
            <nav className="mb-8 font-body text-xs uppercase tracking-wide text-ink-500">
              <Link href="/journal" className="hover:text-ink-900">The Journal</Link>
              <span className="mx-2">/</span>
              <span className="text-ink-900">{article.kicker}</span>
            </nav>
            <Eyebrow>{article.kicker}</Eyebrow>
            <h1 className="mt-4 font-display text-4xl leading-[1.08] tracking-tight text-ink-900 md:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 font-body text-xl text-ink-700">{article.dek}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-rule pt-4 font-body text-xs uppercase tracking-wide text-ink-500">
              <span>{article.author}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime} read</span>
            </div>
          </div>
        </Container>

        {/* Body */}
        <Container className="pb-16">
          <div className="mx-auto max-w-[40rem]">
            <p className="font-body text-lg leading-relaxed text-ink-900 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-ink-900">
              {first}
            </p>
            {body.map((para, idx) => (
              <p key={idx} className="mt-6 font-body text-lg leading-relaxed text-ink-700">
                {para}
              </p>
            ))}

            <div className="mt-10 border-t border-rule pt-6">
              <p className="font-body text-sm text-ink-500">
                Written by {article.author}. Reviewed for accuracy by our
                pharmacist team. Citations available on request.
              </p>
            </div>
          </div>
        </Container>
      </article>

      {/* Keep reading */}
      <Container className="border-t border-rule py-12 md:py-16">
        <Eyebrow className="mb-8">Keep reading</Eyebrow>
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
          {more.map((a) => (
            <Link
              key={a.slug}
              href={`/journal/${a.slug}`}
              className="group border-t border-rule pt-3 transition-colors hover:border-ink-900"
            >
              <span className="font-body text-xs uppercase tracking-wider text-ink-500">{a.kicker}</span>
              <h3 className="mt-2 font-display text-2xl leading-tight tracking-tight text-ink-900 group-hover:text-accent">
                {a.title}
              </h3>
              <p className="mt-2 font-body text-sm text-ink-700">{a.dek}</p>
            </Link>
          ))}
        </div>
      </Container>

      <CTA
        eyebrow="Put it into practice"
        title="Not sure what applies to you?"
        body="Five questions, reviewed by pharmacist logic against your medications and conditions. It's the fastest way from reading to a routine that's actually right for you."
        actionLabel="Take the assessment"
        onAction={() => navigate("/assessment")}
        secondaryLabel="Browse ingredients"
        onSecondary={() => navigate("/ingredients")}
      />
    </>
  );
}
