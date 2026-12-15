import React from "react";
import Link from "next/link";
import type { LandingPage } from "@/content/types";
import { landingPages } from "@/content/en/landing-pages";
import { ALL_TYPES } from "@/components/generator/types-meta";
import { RichText } from "@/components/ui/RichText";
import { getLandingAccent } from "@/lib/accents";

export interface LandingContentProps {
  page: LandingPage;
}

const TYPE_ICON_MAP = new Map(ALL_TYPES.map((t) => [t.type, t.icon]));

export const LandingContent: React.FC<LandingContentProps> = ({ page }) => {
  const accent = getLandingAccent(page.kind, page.type);
  const hasOddSections = page.sections.length % 2 === 1;

  const siblingTools = landingPages
    .filter((p) => p.slug !== page.slug)
    .sort((a, b) => {
      const aScore = a.kind === "feature" && page.kind === "type" ? 1 : 0;
      const bScore = b.kind === "feature" && page.kind === "type" ? 1 : 0;
      return bScore - aScore;
    })
    .slice(0, 4);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-border flex flex-col gap-14">
      {/* 3-Step Quick Guide */}
      {page.steps.length > 0 && (
        <section aria-labelledby="how-to-steps-heading" className="flex flex-col gap-6">
          <h2
            id="how-to-steps-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-fg"
          >
            {page.stepsHeading ??
              (page.kind === "feature"
                ? `How to create a ${page.h1
                    .toLowerCase()
                    .replace("generator", "")
                    .replace(/\bqr code\b/g, "QR code")
                    .replace(/\bsvg\b/g, "SVG")
                    .replace(/\s+/g, " ")
                    .trim()}`
                : `How to create a ${page.navLabel} QR code`)}
          </h2>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {page.steps.map((step, idx) => (
              <li
                key={step.name}
                className="p-6 rounded-3xl bg-surface border border-border flex flex-col gap-3 shadow-2xs"
              >
                <span
                  className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center ${accent.iconBg}`}
                >
                  {idx + 1}
                </span>
                <h3 className="text-base font-bold text-fg">{step.name}</h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  <RichText content={step.text} />
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Balanced Editorial Sections — No Orphan Empty Columns */}
      {page.sections.length > 0 && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {page.sections.map((section, idx) => {
            const isFullWidthSplit =
              hasOddSections && idx === page.sections.length - 1;

            if (isFullWidthSplit) {
              return (
                <article
                  key={section.heading}
                  className="md:col-span-2 p-6 sm:p-8 rounded-3xl bg-surface border border-border grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                >
                  <div className="lg:col-span-4 flex flex-col gap-2">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-fg leading-snug">
                      {section.heading}
                    </h2>
                  </div>

                  <div className="lg:col-span-8 flex flex-col gap-3.5 max-w-prose">
                    {section.body.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm text-muted leading-relaxed"
                      >
                        <RichText content={paragraph} />
                      </p>
                    ))}

                    {section.list && section.list.length > 0 && (
                      <ul className="flex flex-col gap-2.5 pt-1 text-sm text-muted">
                        {section.list.map((item, lIdx) => (
                          <li key={lIdx} className="flex items-start gap-2.5 leading-relaxed">
                            <span
                              aria-hidden="true"
                              className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${accent.dotBg}`}
                            />
                            <span>
                              <RichText content={item} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            }

            return (
              <article
                key={section.heading}
                className="p-6 sm:p-7 rounded-3xl bg-surface border border-border flex flex-col gap-3.5"
              >
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-fg">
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
                  <ul className="flex flex-col gap-2.5 pt-1 text-xs sm:text-sm text-muted">
                    {section.list.map((item, lIdx) => (
                      <li key={lIdx} className="flex items-start gap-2.5 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${accent.dotBg}`}
                        />
                        <span>
                          <RichText content={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* Balanced 2-Column Editorial Checklist (works evenly for 2, 3, 4, or 5 tips) */}
      {page.tips.length > 0 && (
        <section
          aria-labelledby="tips-heading"
          className={`p-6 sm:p-8 rounded-3xl border border-border grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start ${accent.surfaceSoft}`}
        >
          <div className="lg:col-span-4 flex flex-col gap-2">
            <h2
              id="tips-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-fg leading-snug"
            >
              Best practices before you share or print
            </h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Quick checks to make sure every phone camera reads your code on the
              first try.
            </p>
          </div>

          <ul className="lg:col-span-8 flex flex-col gap-2.5 text-xs sm:text-sm text-muted">
            {page.tips.map((tip, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface border border-border/70 leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-200 flex items-center justify-center shrink-0 text-xs font-bold"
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
      <section aria-labelledby="more-tools-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="more-tools-heading" className="text-lg font-bold text-fg">
            More free QR tools
          </h2>
          <Link
            href="/"
            className="text-xs sm:text-sm font-semibold text-fg hover:underline underline-offset-4"
          >
            All-in-one generator →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {siblingTools.map((tool) => {
            const toolAccent = getLandingAccent(tool.kind, tool.type);
            const Icon = TYPE_ICON_MAP.get(tool.type);
            return (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="group p-4 rounded-2xl border border-border bg-surface hover:border-fg/40 hover:shadow-sm transition-all flex items-start gap-3"
              >
                {Icon && (
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${toolAccent.iconBg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                )}
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-fg">
                      {tool.navLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-muted group-hover:text-fg group-hover:translate-x-0.5 transition-transform"
                    >
                      →
                    </span>
                  </div>
                  <p className="text-[11px] text-muted line-clamp-2 leading-relaxed">
                    {tool.cardBlurb}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
