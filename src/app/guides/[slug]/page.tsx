import type { Metadata } from "next";
import { createElement } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { guides } from "@/content/en/guides";
import { SITE } from "@/lib/site";
import { landingPages } from "@/content/en/landing-pages";
import { ALL_TYPES } from "@/components/generator/types-meta";
import { getLandingAccent } from "@/lib/accents";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

const TYPE_ICON_MAP = new Map(ALL_TYPES.map((t) => [t.type, t.icon]));

function ToolTypeIcon({
  type,
  className,
}: {
  type: (typeof ALL_TYPES)[number]["type"];
  className?: string;
}) {
  const Icon = TYPE_ICON_MAP.get(type);
  if (!Icon) return null;
  return createElement(Icon, { className });
}

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};

  return buildPageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    ogImage: `/og/guides/${guide.slug}.png`,
    ogImageAlt: `${guide.h1} — GenerateAQRCode Guide`,
    ogType: "article",
    publishedTime: guide.published,
    modifiedTime: guide.updated,
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) {
    notFound();
  }

  let GuideContent: React.ComponentType;
  try {
    const mdxModule = await import(`@/content/en/guides/${guide.slug}.mdx`);
    GuideContent = mdxModule.default;
  } catch (err) {
    console.error(`Failed to load MDX guide for slug: ${guide.slug}`, err);
    notFound();
  }

  const relatedTools = landingPages.filter((t) =>
    guide.relatedTools.includes(t.slug)
  );
  const primaryTool = relatedTools[0];
  const primaryAccent = primaryTool
    ? getLandingAccent(primaryTool.kind, primaryTool.type)
    : null;
  const curatedGuides = guide.relatedGuides
    ? guide.relatedGuides
        .map((relatedSlug) => guides.find((g) => g.slug === relatedSlug))
        .filter((g): g is (typeof guides)[number] => Boolean(g && g.slug !== guide.slug))
    : [];
  const moreGuides =
    curatedGuides.length > 0
      ? curatedGuides.slice(0, 3)
      : guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={buildArticleJsonLd(guide)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ])}
      />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Wide Article Column */}
          <article className="lg:col-span-8 min-w-0 flex flex-col gap-10">
            {/* Breadcrumb Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="text-xs text-muted flex items-center gap-2"
            >
              <Link href="/" className="hover:text-fg transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/guides" className="hover:text-fg transition-colors">
                Guides
              </Link>
              <span>/</span>
              <span className="text-fg font-medium truncate max-w-[200px] sm:max-w-none">
                {guide.title}
              </span>
            </nav>

            {/* Article Header */}
            <header className="flex flex-col gap-4 border-b border-border pb-8">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-subtle text-fg border border-border font-medium">
                  {guide.minutes} min read
                </span>
                <span>•</span>
                <span>Updated {guide.updated}</span>
                <span>•</span>
                <span>By {SITE.creator.name}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-fg leading-tight text-balance">
                {guide.h1}
              </h1>

              <p className="text-base sm:text-lg text-muted leading-relaxed">
                {guide.description}
              </p>

              {/* Mobile-only inline CTA (desktop has sticky conversion sidebar) */}
              {primaryTool && (
                <div
                  data-qr-theme={primaryTool.type}
                  className="lg:hidden mt-2 p-4 rounded-2xl bg-surface border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-fg">
                      Make a {primaryTool.navLabel} QR code free
                    </span>
                    <span className="text-xs text-muted">
                      {primaryTool.cardBlurb}
                    </span>
                  </div>
                  <Link
                    href={`/${primaryTool.slug}`}
                    className="px-4 py-2 rounded-full bg-primary text-primary-fg hover:bg-primary-hover text-xs font-semibold transition-colors shrink-0 text-center"
                  >
                    Open {primaryTool.navLabel} Tool →
                  </Link>
                </div>
              )}
            </header>

            {/* MDX Body Content */}
            <div className="prose dark:prose-invert max-w-none text-fg leading-relaxed">
              <GuideContent />
            </div>

            {/* Bottom High-Conversion Banner */}
            {primaryTool && primaryAccent && (
              <section
                data-qr-theme={primaryTool.type}
                aria-label="Create your QR code"
                className={`p-6 sm:p-7 rounded-3xl border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${primaryAccent.surfaceSoft}`}
              >
                <div className="flex flex-col gap-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-fg">
                    Ready to create your {primaryTool.navLabel} QR code?
                  </h2>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-lg">
                    No sign-up, no expiry, and nothing uploaded. Export crisp SVG,
                    high-DPI PNG, or print-ready PDF in seconds.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    href={`/${primaryTool.slug}`}
                    className="px-5 py-2.5 rounded-full bg-primary text-primary-fg hover:bg-primary-hover text-xs sm:text-sm font-semibold transition-colors text-center"
                  >
                    Open {primaryTool.navLabel} Generator →
                  </Link>
                </div>
              </section>
            )}

            {/* Related Tool Generators */}
            {relatedTools.length > 0 && (
              <aside className="p-6 rounded-3xl bg-surface-subtle border border-border flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-fg">
                    Matching free QR tools
                  </h2>
                  <Link
                    href="/"
                    className="text-xs font-semibold text-fg hover:underline underline-offset-4"
                  >
                    All tools →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {relatedTools.map((tool) => {
                    const toolAccent = getLandingAccent(tool.kind, tool.type);
                    const Icon = TYPE_ICON_MAP.get(tool.type);
                    return (
                      <Link
                        key={tool.slug}
                        href={`/${tool.slug}`}
                        className="group p-4 rounded-2xl bg-surface border border-border hover:border-fg/40 transition-colors flex flex-col gap-2"
                      >
                        <div className="flex items-center gap-2">
                          {Icon && (
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${toolAccent.iconBg}`}
                            >
                              <Icon className="w-3.5 h-3.5" />
                            </span>
                          )}
                          <span className="text-xs font-bold text-fg">
                            {tool.navLabel}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-fg leading-snug">
                          {tool.h1}
                        </span>
                        <span className="text-[11px] text-muted line-clamp-2 leading-relaxed">
                          {tool.cardBlurb}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </aside>
            )}

            {/* Continue Reading */}
            {moreGuides.length > 0 && (
              <section className="pt-8 border-t border-border flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-fg">Continue reading</h2>
                  <Link
                    href="/guides"
                    className="text-xs font-semibold text-fg hover:underline underline-offset-4"
                  >
                    All {guides.length} guides →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {moreGuides.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/guides/${other.slug}`}
                      className="p-4 rounded-2xl bg-surface border border-border hover:border-fg/40 transition-colors flex flex-col gap-1.5"
                    >
                      <span className="text-[11px] font-medium text-subtle">
                        {other.minutes} min read
                      </span>
                      <span className="text-xs font-bold text-fg leading-snug">
                        {other.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Sticky Right Conversion Sidebar */}
          {primaryTool && primaryAccent && (
            <aside className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-24 flex-col gap-5">
              <div
                data-qr-theme={primaryTool.type}
                className="p-6 rounded-3xl bg-surface border border-border shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${primaryAccent.iconBg}`}
                  >
                    <ToolTypeIcon type={primaryTool.type} className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-fg">
                      {primaryTool.navLabel} QR Generator
                    </span>
                    <span className="text-xs text-muted">
                      Free &amp; instant in browser
                    </span>
                  </div>
                </div>

                <p className="text-xs text-muted leading-relaxed">
                  {primaryTool.cardBlurb}
                </p>

                <ul className="flex flex-col gap-1.5 text-xs text-fg">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">✓</span>
                    <span>Static &amp; never expires</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">✓</span>
                    <span>Zero sign-up or watermarks</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">✓</span>
                    <span>SVG, high-DPI PNG &amp; Print PDF</span>
                  </li>
                </ul>

                <Link
                  href={`/${primaryTool.slug}`}
                  className="w-full py-2.5 px-4 rounded-full bg-primary text-primary-fg hover:bg-primary-hover text-xs font-semibold transition-colors text-center"
                >
                  Create {primaryTool.navLabel} QR Code →
                </Link>

                <Link
                  href="/"
                  className="text-xs font-medium text-muted hover:text-fg text-center transition-colors"
                >
                  Or explore all 9 QR formats →
                </Link>
              </div>

              <a
                href={SITE.creator.workUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-surface-subtle border border-border hover:border-border-strong transition-colors flex items-center gap-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FCFBF7] border border-border overflow-hidden shrink-0 p-1 flex items-center justify-center">
                  <Image
                    src={SITE.creator.logoPath}
                    alt={`${SITE.creator.name} logo`}
                    width={44}
                    height={44}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-semibold text-fg">
                    Published by {SITE.creator.name}
                  </span>
                  <span className="text-[11px] text-muted truncate">
                    Forever-free, client-side tools
                  </span>
                </div>
              </a>
            </aside>
          )}
        </div>
      </div>
    </>
  );
}
