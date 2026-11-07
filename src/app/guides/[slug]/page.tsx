import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { guides } from "@/content/en/guides";
import { landingPages } from "@/content/en/landing-pages";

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

  return {
    title: `${guide.title} | GenerateAQRCode Guides`,
    description: guide.description,
    alternates: {
      canonical: `https://generateaqrcode.online/guides/${guide.slug}`,
    },
    openGraph: {
      title: `${guide.title} | GenerateAQRCode`,
      description: guide.description,
      url: `https://generateaqrcode.online/guides/${guide.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.title} | GenerateAQRCode`,
      description: guide.description,
    },
  };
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

  // Cross-reference related landing tools
  const relatedTools = landingPages.filter((page) =>
    guide.relatedTools.includes(page.slug)
  );

  // Dynamic import of the MDX file matching this slug
  let GuideContent: React.ComponentType;
  try {
    const mod = await import(`@/content/en/guides/${guide.slug}.mdx`);
    GuideContent = mod.default;
  } catch (err) {
    console.error(`Failed to load MDX for guide "${guide.slug}":`, err);
    notFound();
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://generateaqrcode.online",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: "https://generateaqrcode.online/guides",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title,
        item: `https://generateaqrcode.online/guides/${guide.slug}`,
      },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    author: {
      "@type": "Organization",
      name: "CodeMediaLabs",
      url: "https://codemedialabs.in",
    },
    publisher: {
      "@type": "Organization",
      name: "CodeMediaLabs",
      logo: {
        "@type": "ImageObject",
        url: "https://generateaqrcode.online/brand/codemedialabs-logo.svg",
      },
    },
    dateModified: "2026-10-05",
    mainEntityOfPage: `https://generateaqrcode.online/guides/${guide.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-2">
          <Link href="/" className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors">
            Guides
          </Link>
          <span>/</span>
          <span className="text-neutral-800 dark:text-neutral-200 font-medium truncate max-w-[200px] sm:max-w-none">
            {guide.title}
          </span>
        </nav>

        {/* Article Header */}
        <header className="flex flex-col gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
          <div className="flex items-center gap-3 text-xs text-neutral-500">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-[#202020] text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 font-semibold">
              {guide.minutes} min read
            </span>
            <span>•</span>
            <span>Updated {guide.updated}</span>
            <span>•</span>
            <span>By CodeMediaLabs Research</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#141414] dark:text-[#f7f7f6] leading-tight">
            {guide.h1}
          </h1>

          <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {guide.description}
          </p>
        </header>

        {/* MDX Body Content */}
        <div className="prose dark:prose-invert max-w-none text-neutral-800 dark:text-neutral-200">
          <GuideContent />
        </div>

        {/* Related Tool Generators CTA */}
        {relatedTools.length > 0 && (
          <aside className="p-8 rounded-3xl bg-neutral-100/70 dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-5 mt-10">
            <h2 className="text-lg font-bold text-[#141414] dark:text-[#f7f7f6]">
              Recommended Free Tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {relatedTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}`}
                  className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-neutral-200 dark:border-neutral-700 hover:border-[#141414] dark:hover:border-[#f7f7f6] transition-colors flex flex-col gap-1.5"
                >
                  <span className="text-xs font-semibold text-neutral-500 font-mono">
                    {tool.navLabel}
                  </span>
                  <span className="text-sm font-bold text-[#141414] dark:text-[#f7f7f6]">
                    {tool.h1}
                  </span>
                  <span className="text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-2">
                    {tool.cardBlurb}
                  </span>
                </Link>
              ))}
            </div>
          </aside>
        )}
      </article>
    </>
  );
}
