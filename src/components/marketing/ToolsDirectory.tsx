import React from "react";
import Link from "next/link";
import { landingPages } from "@/content/en/landing-pages";
import { guides } from "@/content/en/guides";
import { ALL_TYPES } from "@/components/generator/types-meta";
import { getTypeAccent, QR_COLOR_CONFIG } from "@/lib/accents";

const FEATURED_GUIDE_SLUGS = [
  "static-vs-dynamic-qr-codes",
  "do-qr-codes-expire",
  "qr-code-size-for-print",
  "how-to-share-wifi-with-a-qr-code",
];

const TYPE_ICON_MAP = new Map(ALL_TYPES.map((t) => [t.type, t.icon]));

export const ToolsDirectory: React.FC = () => {
  const typePages = landingPages.filter((p) => p.kind === "type");
  const featurePages = landingPages.filter((p) => p.kind === "feature");
  const featuredGuides = guides.filter((g) =>
    FEATURED_GUIDE_SLUGS.includes(g.slug)
  );

  return (
    <section
      aria-labelledby="tools-directory-heading"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-border flex flex-col gap-10"
    >
      {/* Dedicated QR Type Generators */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <h2
            id="tools-directory-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-fg"
          >
            Dedicated tools for every format
          </h2>
          <p className="text-sm sm:text-base text-muted max-w-2xl">
            Jump straight into a pre-set generator with the exact fields and
            scanning tips you need.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {typePages.map((page) => {
            const accent = getTypeAccent(page.type);
            const Icon = TYPE_ICON_MAP.get(page.type);

            return (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="group p-4 rounded-2xl bg-surface border border-border hover:border-fg/40 hover:shadow-sm transition-all flex items-start gap-3.5"
              >
                {Icon && (
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${accent.iconBg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                )}
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-fg">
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
                </div>
              </Link>
            );
          })}
        </div>

        {/* Design & Print Export Tools Strip */}
        <div
          className={`p-5 sm:p-6 rounded-3xl border border-fuchsia-200 dark:border-fuchsia-800 flex flex-col gap-4 ${QR_COLOR_CONFIG.feature.surfaceSoft}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-fg">
              Design, Logo &amp; Print-Ready Exports
            </h3>
            <span className="text-xs text-muted">
              Free vector SVG, custom frames, and high-DPI print downloads
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {featurePages.map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="group p-3.5 rounded-2xl bg-surface border border-border hover:border-fuchsia-500 dark:hover:border-fuchsia-400 transition-colors flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold text-fg">
                    {page.navLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xs text-muted group-hover:text-fg group-hover:translate-x-0.5 transition-transform"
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
      <div className="flex flex-col gap-5 pt-8 border-t border-border-subtle">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold tracking-tight text-fg">
              Helpful QR &amp; Print Guides
            </h2>
            <p className="text-sm text-muted">
              Plain-English references so every printed code scans on the first try.
            </p>
          </div>
          <Link
            href="/guides"
            className="text-xs sm:text-sm font-semibold text-fg hover:underline underline-offset-4 shrink-0"
          >
            Browse all {guides.length} guides →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group p-5 rounded-2xl bg-surface border border-border hover:border-fg/40 hover:shadow-sm transition-all flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-medium text-subtle">
                  {guide.minutes} min read
                </span>
                <h3 className="text-sm font-bold text-fg leading-snug">
                  {guide.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed line-clamp-2">
                  {guide.description}
                </p>
              </div>
              <span className="text-xs font-semibold text-fg group-hover:underline underline-offset-4">
                Read guide →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
