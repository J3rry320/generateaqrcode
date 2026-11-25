import React from "react";
import Link from "next/link";
import { landingPages } from "@/content/en/landing-pages";
import { guides } from "@/content/en/guides";

const FEATURED_GUIDE_SLUGS = [
  "static-vs-dynamic-qr-codes",
  "do-qr-codes-expire",
  "qr-code-size-for-print",
  "how-to-share-wifi-with-a-qr-code",
];

export const ToolsDirectory: React.FC = () => {
  const typePages = landingPages.filter((p) => p.kind === "type");
  const featurePages = landingPages.filter((p) => p.kind === "feature");
  const featuredGuides = guides.filter((g) =>
    FEATURED_GUIDE_SLUGS.includes(g.slug)
  );

  return (
    <section
      aria-labelledby="tools-directory-heading"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border flex flex-col gap-10"
    >
      {/* Dedicated QR Type Generators */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
            All 9 QR formats &amp; 5 pro tools
          </span>
          <h2
            id="tools-directory-heading"
            className="text-xl sm:text-2xl font-bold tracking-tight text-fg"
          >
            Dedicated generators for every format
          </h2>
          <p className="text-sm text-muted max-w-2xl">
            Jump straight into a preconfigured generator with format-specific
            fields, validation, and scannability tips.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {typePages.map((page) => (
            <Link
              key={page.slug}
              href={`/${page.slug}`}
              className="group p-4 rounded-xl bg-surface border border-border hover:border-fg transition-colors flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-fg">
                  {page.navLabel} QR Code
                </h3>
                <span
                  aria-hidden="true"
                  className="text-xs text-muted group-hover:text-fg group-hover:translate-x-0.5 transition-all"
                >
                  →
                </span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                {page.cardBlurb}
              </p>
            </Link>
          ))}
        </div>

        {/* Design & Print Export Tools */}
        <div className="flex flex-col gap-3 pt-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-subtle">
            Design, Logo &amp; Print-Ready Exports
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {featurePages.map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="group p-3.5 rounded-xl bg-surface-subtle border border-border hover:border-fg hover:bg-surface transition-colors flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-fg">
                    {page.navLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[11px] text-muted group-hover:text-fg"
                  >
                    →
                  </span>
                </div>
                <p className="text-[11px] text-muted leading-relaxed line-clamp-2">
                  {page.cardBlurb}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Essential Guides Strip */}
      <div className="flex flex-col gap-4 pt-8 border-t border-border-subtle">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-lg font-bold tracking-tight text-fg">
              Essential QR &amp; Print Guides
            </h2>
            <p className="text-xs text-muted">
              Plain-English references to make sure every printed code scans on
              the first try.
            </p>
          </div>
          <Link
            href="/guides"
            className="text-xs font-semibold text-fg hover:underline underline-offset-2 shrink-0"
          >
            Browse all {guides.length} guides →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {featuredGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group p-4 rounded-xl bg-surface border border-border hover:border-fg transition-colors flex flex-col justify-between gap-3"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                  {guide.minutes} min read
                </span>
                <h3 className="text-xs font-bold text-fg leading-snug">
                  {guide.title}
                </h3>
                <p className="text-[11px] text-muted leading-relaxed line-clamp-2">
                  {guide.description}
                </p>
              </div>
              <span className="text-[11px] font-semibold text-fg">
                Read guide →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
