import type { Metadata } from "next";
import Link from "next/link";
import { guides, GUIDE_CATEGORIES } from "@/content/en/guides";
import { PageIntro } from "@/components/layout/PageIntro";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildGuidesCollectionJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "QR Code Guides & Best Practices: Business, Print & Design",
  description:
    "Plain-English guides on static vs. dynamic QR codes, business deployment, logos, SVG vs. PNG vs. PDF formats, print sizing, Wi-Fi sharing, and privacy.",
  path: "/guides",
  ogImage: "/og/guides.png",
  ogImageAlt: "QR Code Guides & Print Best Practices — GenerateAQRCode",
});

export default function GuidesIndexPage() {
  const categorizedGuides = GUIDE_CATEGORIES.map((category) => ({
    ...category,
    items: guides.filter((g) => g.category === category.id),
  })).filter((section) => section.items.length > 0);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <JsonLd data={buildGuidesCollectionJsonLd(guides)} />

      <div className="w-full flex flex-col items-center">
        <PageIntro
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Guides" },
          ]}
          title="QR Code Guides & Best Practices"
          lede="Plain-English references organized by topic, covering static vs. dynamic codes, business rollouts, design, and commercial print."
        />

        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex flex-col gap-12">
          {/* Quick Topic Jump Pills */}
          <nav
            aria-label="Guide topics"
            className="flex flex-wrap items-center gap-2"
          >
            {categorizedGuides.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-surface hover:border-fg/40 text-xs font-semibold text-fg transition-colors"
              >
                <span>{section.label}</span>
                <span className="text-[11px] font-mono text-muted">
                  {section.items.length}
                </span>
              </a>
            ))}
          </nav>

          {/* Broad Topic Sections */}
          <div className="flex flex-col gap-12">
            {categorizedGuides.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="scroll-mt-24 flex flex-col gap-5"
              >
                <div className="flex flex-col gap-1 border-b border-border pb-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-fg">
                      {section.label}
                    </h2>
                    <span className="text-xs font-mono text-subtle shrink-0">
                      {section.items.length}{" "}
                      {section.items.length === 1 ? "guide" : "guides"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted">
                    {section.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {section.items.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/guides/${guide.slug}`}
                      className="group p-5 rounded-2xl border border-border bg-surface hover:border-fg/50 hover:shadow-sm transition-all flex flex-col justify-between gap-4"
                    >
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between text-[11px] text-muted">
                          <span className="font-mono font-semibold text-fg">
                            {guide.minutes} min read
                          </span>
                          <span>Updated {guide.updated}</span>
                        </div>
                        <h3 className="text-base font-bold text-fg leading-snug group-hover:text-primary transition-colors">
                          {guide.title}
                        </h3>
                        <p className="text-xs text-muted leading-relaxed line-clamp-3">
                          {guide.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs font-semibold text-fg pt-3 border-t border-border-subtle">
                        <span>Read Guide</span>
                        <span className="group-hover:translate-x-1 transition-transform">
                          →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-surface-subtle border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-bold text-fg">
                Ready to make a permanent QR code without sign-up?
              </h2>
              <p className="text-xs text-muted">
                Generate static URL, Wi-Fi, WhatsApp, vCard, or print-ready SVG
                and PDF codes in your browser with no expiration.
              </p>
            </div>
            <Link
              href="/"
              className="px-4 py-2.5 rounded-xl bg-primary text-primary-fg text-xs font-semibold hover:bg-primary-hover transition-colors shrink-0 text-center"
            >
              Open Free Generator →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
