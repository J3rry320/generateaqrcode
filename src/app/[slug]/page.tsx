import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { landingPages } from "@/content/en/landing-pages";
import { guides } from "@/content/en/guides";
import { Generator } from "@/components/generator/Generator";
import { RichText } from "@/components/ui/RichText";

export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: `https://generateaqrcode.online/${page.slug}`,
    },
    openGraph: {
      title: `${page.title} | GenerateAQRCode`,
      description: page.description,
      url: `https://generateaqrcode.online/${page.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | GenerateAQRCode`,
      description: page.description,
    },
  };
}

export default async function LandingRoutePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) {
    notFound();
  }

  // Cross-reference related guides
  const relatedGuideObjects = guides.filter((g) =>
    page.relatedGuides.includes(g.slug)
  );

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
        name: page.h1,
        item: `https://generateaqrcode.online/${page.slug}`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1"),
      },
    })),
  };

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${page.h1} - GenerateAQRCode`,
    url: `https://generateaqrcode.online/${page.slug}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    isAccessibleForFree: true,
    creator: {
      "@type": "Organization",
      name: "CodeMediaLabs",
      url: "https://codemedialabs.in",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webAppJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="w-full flex flex-col items-center">
        {/* Breadcrumb Bar */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-2">
            <Link href="/" className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-neutral-800 dark:text-neutral-200 font-medium">
              {page.navLabel}
            </span>
          </nav>
        </div>

        {/* Hero Header with Pre-Selected Type Information */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 flex flex-col items-center text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141414] dark:text-[#f7f7f6] max-w-3xl leading-tight">
            {page.h1}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
            {page.lede}
          </p>
        </section>

        {/* Interactive Generator Island Configured for this Page */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <Generator
            initialType={page.type}
            initialStyle={page.preset}
            openPanel={page.openPanel}
            mode={page.kind === "type" ? "focused" : "standard"}
          />
        </section>

        {/* How-To 3-Step Walkthrough */}
        <section className="w-full bg-neutral-100/70 dark:bg-[#181818]/60 border-y border-neutral-200 dark:border-neutral-800 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
                How to make a {page.navLabel} QR code in 3 steps
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                No design skills required. Everything generates instantly in your browser.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {page.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-[#141414] text-[#fafaf9] dark:bg-[#f7f7f6] dark:text-[#121212] flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <h3 className="font-bold text-[#141414] dark:text-[#f7f7f6] text-base">
                    {step.name}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Editorial Sections */}
        <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col gap-12">
          {page.sections.map((sec, idx) => (
            <article key={idx} className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
                {sec.heading}
              </h2>
              <div className="flex flex-col gap-3 text-neutral-800 dark:text-neutral-200 text-base leading-relaxed">
                {sec.body.map((p, pIdx) => (
                  <p key={pIdx}>
                    <RichText content={p} />
                  </p>
                ))}
              </div>
              {sec.list && sec.list.length > 0 && (
                <ul className="list-disc list-inside space-y-2 text-neutral-800 dark:text-neutral-200 text-sm">
                  {sec.list.map((item, lIdx) => (
                    <li key={lIdx}>
                      <RichText content={item} />
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>

        {/* Tips Box */}
        {page.tips.length > 0 && (
          <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <div className="p-6 sm:p-8 rounded-3xl bg-neutral-100 dark:bg-[#1a1a1a] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-4">
              <h2 className="text-base font-bold text-[#141414] dark:text-[#f7f7f6]">
                Best practices for {page.navLabel} QR codes
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                {page.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#141414] dark:text-[#f7f7f6] font-bold">—</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Related Guides Cross-linking */}
        {relatedGuideObjects.length > 0 && (
          <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 flex flex-col gap-4">
            <h2 className="text-xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
              Helpful Guides &amp; Best Practices
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedGuideObjects.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181818] hover:border-[#141414] dark:hover:border-[#f7f7f6] transition-colors flex flex-col gap-1.5"
                >
                  <span className="text-xs text-neutral-500 font-medium">{guide.minutes} min read</span>
                  <h3 className="font-bold text-sm text-[#141414] dark:text-[#f7f7f6]">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2">
                    {guide.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Page FAQs */}
        {page.faqs.length > 0 && (
          <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex flex-col gap-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
              Frequently Asked Questions
            </h2>
            <div className="flex flex-col gap-3">
              {page.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#181818] p-5 transition-colors"
                >
                  <summary className="font-semibold text-base text-[#141414] dark:text-[#f7f7f6] cursor-pointer list-none flex items-center justify-between select-none">
                    <span>{faq.q}</span>
                    <span className="text-neutral-400 group-open:rotate-180 transition-transform">
                      ↓
                    </span>
                  </summary>
                  <div className="pt-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed border-t border-neutral-100 dark:border-neutral-800 mt-3">
                    <RichText content={faq.a} />
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
