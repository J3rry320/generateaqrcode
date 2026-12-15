import React from "react";
import Link from "next/link";
import { landingPages } from "@/content/en/landing-pages";
import { guides, GUIDE_CATEGORY_LABELS } from "@/content/en/guides";
import { ALL_TYPES } from "@/components/generator/types-meta";
import { getTypeAccent, QR_COLOR_CONFIG } from "@/lib/accents";

const FEATURED_GUIDE_SLUGS = [
  "static-vs-dynamic-qr-codes",
  "qr-codes-for-business",
  "do-qr-codes-expire",
  "qr-code-with-logo-best-practices",
  "qr-code-size-for-print",
  "svg-vs-png-for-qr-codes",
];

const TYPE_ICON_MAP = new Map(ALL_TYPES.map((t) => [t.type, t.icon]));

export const ToolsDirectory: React.FC = () => {
  const typePages = landingPages.filter((p) => p.kind === "type");
  const featurePages = landingPages.filter((p) => p.kind === "feature");
  const featuredGuides = FEATURED_GUIDE_SLUGS.map((slug) =>
    guides.find((g) => g.slug === slug)
  ).filter((g): g is (typeof guides)[number] => Boolean(g));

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

        {/* Business, Design, Logo & Print Export Tools Strip */}
        <div
          className={`p-5 sm:p-6 rounded-3xl border border-fuchsia-200 dark:border-fuchsia-800 flex flex-col gap-4 ${QR_COLOR_CONFIG.feature.surfaceSoft}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-fg">
              Business, Logo, SVG &amp; Print-Ready Tools
            </h3>
            <span className="text-xs text-muted">
              Free vector SVG, center logos, custom frames, and 300/600 DPI print exports
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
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

      {/* Essential Guides — Compact Minimal Bento Grid */}
      <div className="flex flex-col gap-5 pt-8 border-t border-border-subtle">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold tracking-tight text-fg">
              Helpful QR &amp; Print Guides
            </h2>
            <p className="text-sm text-muted">
              Plain-English references on static vs. dynamic codes, business print, logos, and vector formats.
            </p>
          </div>
          <Link
            href="/guides"
            className="text-xs sm:text-sm font-semibold text-fg hover:underline underline-offset-4 shrink-0"
          >
            Browse all {guides.length} guides →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          {featuredGuides.map((guide, idx) => {
            const isLead = idx < 2;
            const categoryLabel = GUIDE_CATEGORY_LABELS[guide.category];

            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className={`group rounded-2xl border border-border hover:border-fg/40 hover:shadow-sm transition-all flex flex-col justify-between gap-3 ${
                  isLead
                    ? "lg:col-span-6 p-5 bg-surface-subtle/60"
                    : "lg:col-span-3 p-4 bg-surface"
                }`}
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-subtle">
                    <span className="font-semibold text-muted">
                      {categoryLabel}
                    </span>
                    <span className="shrink-0">{guide.minutes} min read</span>
                  </div>
                  <h3
                    className={`font-bold text-fg leading-snug ${
                      isLead ? "text-base" : "text-sm"
                    }`}
                  >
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
            );
          })}
        </div>
      </div>
    </section>
  );
};
