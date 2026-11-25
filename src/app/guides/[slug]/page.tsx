import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { guides } from "@/content/en/guides";
import { landingPages } from "@/content/en/landing-pages";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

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
  const moreGuides = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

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

      <article className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-10">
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
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-subtle text-fg border border-border font-mono text-[11px] font-medium">
              {guide.minutes} min read
            </span>
            <span>•</span>
            <span>Updated {guide.updated}</span>
            <span>•</span>
            <span>By CodeMediaLabs</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-fg leading-tight">
            {guide.h1}
          </h1>

          <p className="text-base sm:text-lg text-muted leading-relaxed">
            {guide.description}
          </p>

          {primaryTool && (
            <div className="mt-2 p-4 rounded-2xl bg-surface-subtle border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-semibold text-fg">
                  Need to make one right now?
                </span>
                <span className="text-xs text-muted">
                  {primaryTool.cardBlurb}
                </span>
              </div>
              <Link
                href={`/${primaryTool.slug}`}
                className="px-3.5 py-2 rounded-xl bg-primary text-primary-fg hover:bg-primary-hover text-xs font-semibold transition-colors shrink-0 text-center"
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

        {/* Related Tool Generators */}
        {relatedTools.length > 0 && (
          <aside className="p-6 rounded-2xl bg-surface-subtle border border-border flex flex-col gap-4 mt-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-fg">
                Try the matching free tools
              </h2>
              <Link
                href="/"
                className="text-xs font-semibold text-fg hover:underline underline-offset-2"
              >
                All tools →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {relatedTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}`}
                  className="p-3.5 rounded-xl bg-surface border border-border hover:border-fg transition-colors flex flex-col gap-1"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    {tool.navLabel}
                  </span>
                  <span className="text-xs font-bold text-fg">{tool.h1}</span>
                  <span className="text-[11px] text-muted line-clamp-2">
                    {tool.cardBlurb}
                  </span>
                </Link>
              ))}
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
                className="text-xs font-semibold text-fg hover:underline underline-offset-2"
              >
                All {guides.length} guides →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {moreGuides.map((other) => (
                <Link
                  key={other.slug}
                  href={`/guides/${other.slug}`}
                  className="p-4 rounded-xl bg-surface border border-border hover:border-fg transition-colors flex flex-col gap-1.5"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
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
    </>
  );
}
