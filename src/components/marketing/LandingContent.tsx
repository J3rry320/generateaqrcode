import React from "react";
import Link from "next/link";
import type { LandingPage } from "@/content/types";
import { landingPages } from "@/content/en/landing-pages";
import { RichText } from "@/components/ui/RichText";

export interface LandingContentProps {
  page: LandingPage;
}

export const LandingContent: React.FC<LandingContentProps> = ({ page }) => {
  const siblingTools = landingPages
    .filter((p) => p.slug !== page.slug)
    .sort((a, b) => {
      // Prioritize same kind or complementary feature pages
      const aScore = a.kind === "feature" && page.kind === "type" ? 1 : 0;
      const bScore = b.kind === "feature" && page.kind === "type" ? 1 : 0;
      return bScore - aScore;
    })
    .slice(0, 4);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border flex flex-col gap-12">
      {/* 3-Step Quick Guide */}
      {page.steps.length > 0 && (
        <section aria-labelledby="how-to-steps-heading" className="flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
              Step by step
            </span>
            <h2
              id="how-to-steps-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-fg"
            >
              {page.kind === "feature"
                ? `How to create a ${page.h1.toLowerCase().replace("generator", "").replace(/\s+/g, " ").trim()}`
                : `How to create a ${page.navLabel} QR code`}
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {page.steps.map((step, idx) => (
              <li
                key={step.name}
                className="p-5 rounded-2xl bg-surface border border-border flex flex-col gap-2.5"
              >
                <span className="w-7 h-7 rounded-full bg-primary text-primary-fg font-mono text-[11px] font-bold flex items-center justify-center">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-sm font-semibold text-fg">{step.name}</h3>
                <p className="text-xs text-muted leading-relaxed">
                  <RichText content={step.text} />
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Rich Human-Centric Sections */}
      {page.sections.length > 0 && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {page.sections.map((section) => (
            <article
              key={section.heading}
              className="p-6 rounded-2xl bg-surface border border-border flex flex-col gap-3"
            >
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-fg">
                {section.heading}
              </h2>

              {section.body.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-xs sm:text-sm text-muted leading-relaxed"
                >
                  <RichText content={paragraph} />
                </p>
              ))}

              {section.list && section.list.length > 0 && (
                <ul className="flex flex-col gap-2 pt-1 text-xs sm:text-sm text-muted">
                  {section.list.map((item, lIdx) => (
                    <li key={lIdx} className="flex items-start gap-2 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-fg/60 shrink-0"
                      />
                      <span>
                        <RichText content={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>
      )}

      {/* Practical Scan & Print Tips */}
      {page.tips.length > 0 && (
        <section
          aria-labelledby="tips-heading"
          className="p-6 rounded-2xl bg-surface-subtle border border-border flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
              Quick checklist
            </span>
            <h2
              id="tips-heading"
              className="text-base sm:text-lg font-bold tracking-tight text-fg"
            >
              Best practices before you share or print
            </h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-muted">
            {page.tips.map((tip, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-surface border border-border-subtle leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="font-bold text-fg shrink-0"
                >
                  ✓
                </span>
                <span>
                  <RichText content={tip} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Sibling Tools Cross-Links */}
      <section aria-labelledby="more-tools-heading" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="more-tools-heading" className="text-base font-bold text-fg">
            More free QR tools
          </h2>
          <Link
            href="/"
            className="text-xs font-semibold text-fg hover:underline underline-offset-2"
          >
            All-in-one generator →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {siblingTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/${tool.slug}`}
              className="group p-3.5 rounded-xl border border-border bg-surface hover:border-fg transition-colors flex flex-col gap-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-fg">
                  {tool.navLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[11px] text-muted group-hover:text-fg"
                >
                  →
                </span>
              </div>
              <p className="text-[11px] text-muted line-clamp-2 leading-relaxed">
                {tool.cardBlurb}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
