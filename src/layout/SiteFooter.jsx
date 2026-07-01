import React from "react";
import { Container } from "../components/Container.jsx";
import { Wordmark } from "../components/Wordmark.jsx";
import { Eyebrow } from "../components/Section.jsx";
import { Link } from "../lib/router.jsx";

/**
 * SiteFooter
 *
 * A calm sitemap set on the secondary paper tone. Columns are grouped by the
 * four questions every page answers — what, trust, safety, next — rather than
 * by internal team boundaries.
 */
const COLUMNS = [
  {
    heading: "Shop",
    links: [
      { href: "/shop", label: "All Supplements" },
      { href: "/category/daily-vitality", label: "Daily Vitality" },
      { href: "/category/sleep", label: "Sleep" },
      { href: "/category/immunity", label: "Immunity" },
      { href: "/subscription", label: "Build a Ritual" },
    ],
  },
  {
    heading: "Trust",
    links: [
      { href: "/verify", label: "Batch Verification" },
      { href: "/transparency", label: "Transparency Center" },
      { href: "/ingredients", label: "Ingredient Encyclopedia" },
      { href: "/journal", label: "The Journal" },
    ],
  },
  {
    heading: "Guidance",
    links: [
      { href: "/assessment", label: "Take the Assessment" },
      { href: "/pharmacist", label: "Talk to a Pharmacist" },
      { href: "/pharmacist", label: "Medication Review" },
      { href: "/account", label: "Your Account" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-paper-100">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Wordmark showByline />
            <p className="mt-4 font-body text-sm text-ink-500">
              The most trusted destination for evidence-based supplements.
              Third-party tested, pharmacist reviewed, radically transparent.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <Eyebrow className="mb-3">{col.heading}</Eyebrow>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="font-body text-sm text-ink-700 hover:text-ink-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-rule pt-4">
          <p className="font-body text-xs leading-normal text-ink-500">
            These statements have not been evaluated by the Food and Drug
            Administration. Our products are not intended to diagnose, treat,
            cure, or prevent any disease. Guidance provided here is educational
            and does not replace advice from your physician.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-body text-xs text-ink-500">
              © {new Date().getFullYear()} Apotheca. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {[
                "Privacy",
                "Terms",
                "Accessibility",
                "Contact",
              ].map((l) => (
                <li key={l}>
                  <span className="font-body text-xs uppercase tracking-wide text-ink-500 hover:text-ink-900">
                    {l}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default SiteFooter;
