import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { Prose } from "@/components/content/Prose";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: `About ${SITE.name} & ${SITE.creator.name}`,
  description:
    "Learn about GenerateAQRCode.online and CodeMediaLabs. Why we built a forever-free, 100% client-side QR code generator without vendor lock-in or expiry.",
  path: "/about",
  ogImage: "/og/about.png",
  ogImageAlt: `About ${SITE.name} — Built by ${SITE.creator.name}`,
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <div className="w-full flex flex-col items-center">
        <PageIntro
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "About" },
          ]}
          title="Forever Free, 100% Client-Side"
          lede="Built by CodeMediaLabs so anyone can generate permanent QR codes without sign-ups, redirects, or expiry traps."
        />

        <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <Prose>
            <article className="flex flex-col gap-3">
              <div className="flex items-center gap-4 mb-1">
                <div className="w-14 h-14 rounded-2xl bg-white border border-border overflow-hidden shrink-0 p-1 shadow-xs flex items-center justify-center">
                  <Image
                    src={SITE.logoPath}
                    alt={`${SITE.name} logo`}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-fg">
                  Why we built GenerateAQRCode
                </h2>
              </div>
              <p className="text-muted leading-relaxed">
                Searching for a free QR code generator today too often leads to
                banner ads, forced sign-ups, and &ldquo;dynamic&rdquo; redirect
                links that deactivate printed flyers after a short trial unless
                you pay a monthly subscription.
              </p>
              <p className="text-muted leading-relaxed">
                We built <strong>{SITE.domain}</strong> to do one job cleanly:
                generate permanent static QR codes directly in your browser with
                zero vendor lock-in, zero scan limits, and zero data leaving
                your device.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted text-sm pl-2">
                <li>
                  <strong>Zero server storage:</strong> Wi-Fi passwords,
                  contact cards, and links never leave your browser.
                </li>
                <li>
                  <strong>Permanent static codes:</strong> Your data is encoded
                  directly into the pattern — nothing can expire or be switched
                  off.
                </li>
                <li>
                  <strong>Print-ready precision:</strong> Vector SVGs, PDFs with
                  crop marks, and 300/600 DPI PNGs free for personal and
                  commercial use.
                </li>
              </ul>
            </article>

            {/* Studio Spotlight */}
            <section className="p-6 sm:p-7 rounded-2xl bg-surface border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 my-2">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#FCFBF7] border border-border overflow-hidden shrink-0 flex items-center justify-center p-1 shadow-xs">
                  <Image
                    src={SITE.creator.logoPath}
                    alt={`${SITE.creator.name} logo`}
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-bold text-fg text-base">
                    Built by {SITE.creator.name}
                  </h3>
                  <p className="text-xs text-muted">
                    A digital product studio crafting fast web apps, custom
                    software, and clean interfaces.
                  </p>
                </div>
              </div>

              <a
                href={SITE.creator.workUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-primary text-primary-fg text-xs font-semibold hover:bg-primary-hover transition-colors shrink-0"
              >
                View our work &amp; hire us →
              </a>
            </section>

            {/* Sponsorship */}
            <article
              id="sponsor"
              className="p-6 sm:p-7 rounded-2xl bg-surface-subtle border border-border flex flex-col gap-3"
            >
              <h2 className="text-xl font-bold tracking-tight text-fg">
                Sponsor GenerateAQRCode
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                This tool stays 100% free, ad-free, and client-side with no
                paywalls. If your company would like to support the site and
                showcase your brand to our visitors, reach out through our
                studio contact page.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={SITE.creator.sponsorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-primary text-primary-fg text-xs font-semibold hover:bg-primary-hover transition-colors"
                >
                  Become a sponsor →
                </a>
                <Link
                  href="/how-it-works"
                  className="px-4 py-2.5 rounded-xl border border-border bg-surface text-fg text-xs font-semibold hover:bg-surface-hover transition-colors"
                >
                  Verify our privacy proof
                </Link>
              </div>
            </article>
          </Prose>
        </section>
      </div>
    </>
  );
}
