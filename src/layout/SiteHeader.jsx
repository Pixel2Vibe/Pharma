import React, { useState } from "react";
import { cn } from "../components/cn.js";
import { Container } from "../components/Container.jsx";
import { Wordmark } from "../components/Wordmark.jsx";
import { Link, useRouter } from "../lib/router.jsx";

/**
 * SiteHeader
 *
 * A single hairline-ruled bar: wordmark left, primary navigation, and quiet
 * account / assessment actions right. No mega-menu, no dropdowns on desktop —
 * the shop lives on one page. On small screens the nav collapses to a plain
 * disclosure list, still hairline-ruled, never a dark overlay.
 */
const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/verify", label: "Verify a Batch" },
  { href: "/pharmacist", label: "Pharmacist" },
  { href: "/journal", label: "Journal" },
];

function isActive(path, href) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(href + "/");
}

export function SiteHeader() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper-50/95 backdrop-blur-[2px]">
      <Container className="flex h-8 items-center justify-between gap-4 md:h-10">
        <Link href="/" aria-label="Apotheca — home" className="shrink-0">
          <Wordmark />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "font-body text-xs uppercase tracking-wide transition-colors",
                isActive(path, item.href)
                  ? "text-ink-900"
                  : "text-ink-500 hover:text-ink-900"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <Link
            href="/account"
            className={cn(
              "hidden font-body text-xs uppercase tracking-wide sm:inline",
              isActive(path, "/account") ? "text-ink-900" : "text-ink-500 hover:text-ink-900"
            )}
          >
            Account
          </Link>
          <Link
            href="/assessment"
            className="font-body text-xs uppercase tracking-wide text-ink-900 underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink-900"
          >
            Take Assessment
          </Link>

          {/* Mobile disclosure toggle */}
          <button
            type="button"
            className="md:hidden font-body text-xs uppercase tracking-wide text-ink-900"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </Container>

      {/* Mobile nav */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="border-t border-rule bg-paper-50 md:hidden"
        >
          <Container className="flex flex-col py-2">
            {[...NAV, { href: "/account", label: "Account" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "border-b border-rule py-2 font-body text-sm uppercase tracking-wide last:border-b-0",
                  isActive(path, item.href) ? "text-ink-900" : "text-ink-500"
                )}
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}

export default SiteHeader;
