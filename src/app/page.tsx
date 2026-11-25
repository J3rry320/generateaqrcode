import type { Metadata } from "next";
import Link from "next/link";
import { Generator } from "@/components/generator/Generator";
import { FaqList } from "@/components/content/FaqList";
import { UseCaseShowcase } from "@/components/marketing/UseCaseShowcase";
import { ArchitectureDiagram } from "@/components/marketing/ArchitectureDiagram";
import { ToolsDirectory } from "@/components/marketing/ToolsDirectory";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeFaqs } from "@/content/en/home";
import {
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebApplicationJsonLd,
} from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Free QR Code Generator",
  absoluteTitle: "Free QR Code Generator: No Ads, No Sign-up, 100% Private",
  description:
    "Generate permanent static QR codes in your browser. URL, Wi-Fi, vCard, WhatsApp, Email, and SMS. 100% client-side: nothing uploaded, stored, or tracked.",
  path: "/",
  ogImage: SITE.ogDefaultPath,
  ogImageAlt: `${SITE.name} — Free, private, static QR code generator`,
});

const TRUST_PILLARS = [
  {
    title: "No vendor lock-in",
    description:
      "Every code is static. Your link, Wi-Fi, or contact card lives directly inside the pattern with no redirect server in between.",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Never expires, zero limits",
    description:
      "No 14-day trials, no scan caps, and no paywalls that break printed flyers after you distribute them.",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "100% client-side privacy",
    description:
      "Generated entirely in your browser. Passwords, links, and logos never leave your device, and it works offline.",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "All formats free forever",
    description:
      "Export crisp vector SVG, 300/600 DPI PNG, WebP, and print-ready PDF with crop marks — zero watermarks.",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildWebApplicationJsonLd()} />
      <JsonLd data={buildFaqJsonLd(homeFaqs)} />

      <div className="w-full flex flex-col items-center">
        {/* Tool-First Above the Fold */}
        <section className="w-full min-w-0">
          <Generator
            initialType="url"
            defaultLevel="simple"
            hero={{
              title: "Free QR Code Generator",
              lede: "Create permanent static QR codes directly in your browser. No sign-up, no expiry, no tracking.",
              showValueStrip: true,
            }}
          />
        </section>

        {/* Everyday Use-Case Visual Showcase */}
        <UseCaseShowcase />

        {/* Static vs. Dynamic Visual Flow & Honest Comparison */}
        <ArchitectureDiagram />

        {/* Core Guarantees */}
        <section
          aria-labelledby="trust-pillars-heading"
          className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border flex flex-col gap-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                Privacy &amp; permanence
              </span>
              <h2
                id="trust-pillars-heading"
                className="text-xl sm:text-2xl font-bold tracking-tight text-fg"
              >
                Built to stay free, private, and permanent
              </h2>
              <p className="text-sm text-muted max-w-2xl">
                No hidden redirects, no subscriptions, and no tracking scripts —
                just static QR codes generated locally on your device.
              </p>
            </div>
            <Link
              href="/how-it-works"
              className="text-xs font-semibold text-fg hover:underline underline-offset-2 shrink-0"
            >
              Verify how it works →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_PILLARS.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-surface border border-border flex flex-col gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-surface-subtle border border-border text-fg flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
                <p className="text-xs text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Complete Crawlable Directory of All 14 Tools & Essential Guides */}
        <ToolsDirectory />

        {/* Full FAQ Section */}
        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border">
          <FaqList
            faqs={homeFaqs}
            title="Common Questions"
            description="Straight answers about expiry, privacy, commercial use, logos, and print formats."
            className="max-w-none"
          />
        </section>
      </div>
    </>
  );
}
