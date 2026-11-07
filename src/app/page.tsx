import type { Metadata } from "next";
import Link from "next/link";
import { Generator } from "@/components/generator/Generator";
import { homeSections, homeFaqs } from "@/content/en/home";
import { landingPages } from "@/content/en/landing-pages";
import { RichText } from "@/components/ui/RichText";

export const metadata: Metadata = {
  title: "Free QR Code Generator: No Ads, No Sign-up, 100% Private",
  description:
    "Generate custom QR codes in your browser. URL, Wi-Fi, vCard, WhatsApp, Email, and SMS. 100% client-side: nothing uploaded, stored or tracked. Free, static, permanent.",
  alternates: {
    canonical: "https://generateaqrcode.online",
  },
};

export default function HomePage() {
  const typePages = landingPages.filter((p) => p.kind === "type");
  const featurePages = landingPages.filter((p) => p.kind === "feature");

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "GenerateAQRCode",
    url: "https://generateaqrcode.online",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires modern web browser with JavaScript support",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    isAccessibleForFree: true,
    featureList: [
      "Client-side QR generation",
      "URL, Wi-Fi, vCard, WhatsApp, SMS, Email, Calendar",
      "Custom colors and contrast checking",
      "Center logo with Reed-Solomon error correction",
      "Text frames on top, bottom, and sides",
      "SVG vector and 300/600 DPI PNG export",
      "Vector PDF export with printer crop marks",
      "In-browser scan verification",
    ],
    creator: {
      "@type": "Organization",
      name: "CodeMediaLabs",
      url: "https://codemedialabs.in",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1"),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webAppJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="w-full flex flex-col items-center">
        {/* Hero Section */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-[#1c1c1c] border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-[#141414] dark:text-[#f7f7f6] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#141414] dark:bg-[#f7f7f6]" />
            100% In-Browser • Zero Trackers • No Sign-Up
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#141414] dark:text-[#f7f7f6] max-w-4xl leading-tight">
            Free QR Code Generator: <br className="hidden sm:inline" />
            <span>No Ads, No Sign-up, 100% Private</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
            Create custom QR codes in your browser. URL, Wi-Fi, vCard, WhatsApp, and plain text.
            Generated locally on your device — nothing is uploaded, stored, or redirected.
          </p>
        </section>

        {/* Primary Interactive Generator Section */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <Generator initialType="url" mode="standard" />
        </section>

        {/* 4 Pillars Privacy Banner */}
        <section className="w-full bg-neutral-100/70 dark:bg-[#181818]/60 border-y border-neutral-200 dark:border-neutral-800 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
            <div className="text-center flex flex-col items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
                A QR Code Tool Built Around Honest Privacy
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
                Most &ldquo;free&rdquo; generators quietly route your visitors through intermediary tracking servers,
                only to hold your printed codes hostage behind subscription paywalls later. We built the exact opposite.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-[#222222] text-[#141414] dark:text-[#f7f7f6] w-fit border border-neutral-200 dark:border-neutral-700">
                  100%
                </span>
                <h3 className="font-bold text-[#141414] dark:text-[#f7f7f6] text-base">
                  Client-Side Engine
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Every matrix cell and vector curve is drawn inside your browser&apos;s JavaScript memory.
                  Turn off your Wi-Fi and the entire generator continues to work offline.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-[#222222] text-[#141414] dark:text-[#f7f7f6] w-fit border border-neutral-200 dark:border-neutral-700">
                  0 B
                </span>
                <h3 className="font-bold text-[#141414] dark:text-[#f7f7f6] text-base">
                  Nothing Uploaded
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Your Wi-Fi passwords, contact cards, private links, and logo images are never sent to any server.
                  Open DevTools Network tab — you will see zero requests when generating.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-[#222222] text-[#141414] dark:text-[#f7f7f6] w-fit border border-neutral-200 dark:border-neutral-700">
                  PERMANENT
                </span>
                <h3 className="font-bold text-[#141414] dark:text-[#f7f7f6] text-base">
                  Never Expires
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  All codes are static. Your destination data is encoded directly into the physical pattern.
                  There is no redirect URL in between, meaning codes can never be shut down or paywalled.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-[#222222] text-[#141414] dark:text-[#f7f7f6] w-fit border border-neutral-200 dark:border-neutral-700">
                  ZERO
                </span>
                <h3 className="font-bold text-[#141414] dark:text-[#f7f7f6] text-base">
                  Zero Tracking &amp; Ads
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  No Google Analytics, no Meta pixels, no tracking cookies, and no display advertisements.
                  A clean, respectful utility published as an open service by CodeMediaLabs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Directory Grid of 9 QR Types */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
              Supported QR Code Types
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Pick the right format for your audience. Optimized for instant scanning across Apple iOS and Android.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {typePages.map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="group p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-[#141414] dark:hover:border-[#f7f7f6] bg-white dark:bg-[#181818] transition-all hover:shadow-md flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-[#202020] text-neutral-800 dark:text-neutral-200">
                      {page.navLabel}
                    </span>
                    <span className="text-xs text-neutral-400 group-hover:text-[#141414] dark:group-hover:text-[#f7f7f6] transition-colors">
                      Open Tool →
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#141414] dark:text-[#f7f7f6] transition-colors">
                    {page.h1}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {page.cardBlurb}
                  </p>
                </div>
                <div className="text-[11px] text-neutral-400 dark:text-neutral-500 flex items-center gap-1 font-mono">
                  <span>Static</span> • <span>No Expiration</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Feature & Customization Showcase */}
        <section className="w-full bg-neutral-100/70 dark:bg-[#181818]/60 border-y border-neutral-200 dark:border-neutral-800 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
                Design &amp; Print Customization
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                Tailor your codes for brand identity and commercial printing without breaking scan reliability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featurePages.map((page) => (
                <Link
                  key={page.slug}
                  href={`/${page.slug}`}
                  className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-[#141414] dark:hover:border-[#f7f7f6] bg-white dark:bg-[#181818] transition-all hover:shadow-md flex flex-col gap-2.5"
                >
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-[#202020] text-neutral-800 dark:text-neutral-200 w-fit">
                    {page.navLabel}
                  </span>
                  <h3 className="text-base font-bold text-[#141414] dark:text-[#f7f7f6]">
                    {page.h1}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {page.cardBlurb}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Editorial Articles / Educational Sections from homeSections */}
        <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col gap-12">
          {homeSections.map((sec, idx) => (
            <article key={idx} className="flex flex-col gap-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
                {sec.heading}
              </h2>
              <div className="flex flex-col gap-3 text-neutral-800 dark:text-neutral-200 text-base leading-relaxed">
                {sec.body.map((p, pIdx) => (
                  <p key={pIdx}>
                    <RichText content={p} />
                  </p>
                ))}
              </div>
            </article>
          ))}
        </section>

        {/* FAQ Section */}
        <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Straightforward answers about our free, client-side QR code generator.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {homeFaqs.map((faq, idx) => (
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
      </div>
    </>
  );
}
