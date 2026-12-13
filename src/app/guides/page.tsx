import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/content/en/guides";
import { PageIntro } from "@/components/layout/PageIntro";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildGuidesCollectionJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "QR Code Guides & Best Practices: Printing, Sizing & Security",
  description:
    "Plain-English guides on QR codes: static vs dynamic, print sizes, error correction levels L–H, Wi-Fi sharing, security risks, and scanning troubleshooting.",
  path: "/guides",
  ogImage: "/og/guides.png",
  ogImageAlt: "QR Code Guides & Print Best Practices — GenerateAQRCode",
});

export default function GuidesIndexPage() {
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
          lede="Everything you need to know about designing, sizing, and printing QR codes that scan reliably on every device."
        />

        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group p-6 rounded-2xl border border-border bg-surface hover:border-fg transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span className="font-mono text-[11px] font-semibold text-fg">
                      {guide.minutes} min read
                    </span>
                    <span>Updated {guide.updated}</span>
                  </div>
                  <h2 className="text-lg font-bold text-fg group-hover:text-primary transition-colors">
                    {guide.title}
                  </h2>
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

          <div className="p-6 rounded-2xl bg-surface-subtle border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-bold text-fg">
                Ready to make a permanent QR code?
              </h2>
              <p className="text-xs text-muted">
                Generate static URL, Wi-Fi, vCard, or print-ready PDF codes in
                your browser with zero sign-up.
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
