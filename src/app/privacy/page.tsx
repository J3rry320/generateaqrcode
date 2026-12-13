import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { Prose } from "@/components/content/Prose";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy: Zero Tracking, Zero Stored Data",
  description:
    "Plain-English privacy policy for GenerateAQRCode.online. We collect no personal data, run zero analytics scripts, and store no user content.",
  path: "/privacy",
  ogImage: "/og/privacy.png",
  ogImageAlt: "Plain-English Privacy Policy — GenerateAQRCode",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />

      <div className="w-full flex flex-col items-center">
        <PageIntro
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy" },
          ]}
          title="Privacy Policy"
          lede="Published by CodeMediaLabs. Zero tracking, zero storage, and zero ads."
        />

        <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <Prose>
            <article className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-fg">
                Our Core Privacy Principle
              </h2>
              <p className="text-muted leading-relaxed">
                GenerateAQRCode was built specifically to eliminate the
                tracking, dark patterns, and paywalls common in online QR
                generators. Our business model is not based on monetizing your
                personal data or your visitors&apos; scan traffic.
              </p>
            </article>

            <article className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-fg">
                What Information We Collect: Zero
              </h2>
              <p className="text-muted leading-relaxed">
                When you use GenerateAQRCode to generate QR codes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted text-sm pl-2">
                <li>
                  We do not collect or record your destination URL, text, Wi-Fi
                  credentials, contact details, phone numbers, or emails.
                </li>
                <li>
                  We do not upload or store any logos or images you insert.
                </li>
                <li>
                  We do not record the number of times your generated QR codes
                  are scanned.
                </li>
                <li>
                  We do not require user accounts, email sign-up, or payments.
                </li>
              </ul>
            </article>

            <article className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-fg">
                Local Browser Execution
              </h2>
              <p className="text-muted leading-relaxed">
                All QR code matrix calculations, shape styling, vector
                rendering, and scannability tests happen entirely inside your
                web browser using JavaScript. Data never leaves your local
                computer or phone.
              </p>
            </article>

            <article className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-fg">
                Local Storage (Device-Only)
              </h2>
              <p className="text-muted leading-relaxed">
                Saved QR codes and optional design preferences live exclusively
                inside your own browser&apos;s local storage so you can revisit
                them offline. Nothing is synced to any server, and you can clear
                them anytime from the Saved page or your browser settings.
              </p>
            </article>

            <article className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-fg">
                Third-Party Analytics &amp; Cookies
              </h2>
              <p className="text-muted leading-relaxed">
                We do not use Google Analytics, Meta Pixel, tracking cookies, or
                advertising SDKs. Our static hosting infrastructure provides
                only aggregate bandwidth metrics without identifying individual
                users.
              </p>
            </article>

            <div className="p-6 rounded-2xl bg-surface-subtle border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <a
                  href={SITE.creator.workUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-2xl bg-[#FCFBF7] border border-border overflow-hidden shrink-0 p-1 shadow-xs flex items-center justify-center"
                  aria-label={SITE.creator.name}
                >
                  <Image
                    src={SITE.creator.logoPath}
                    alt={`${SITE.creator.name} logo`}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </a>
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-fg text-sm">
                    Want to verify this technically?
                  </span>
                  <span className="text-xs text-muted">
                    Published by {SITE.creator.name}. Run our step-by-step browser network and offline tests.
                  </span>
                </div>
              </div>
              <Link
                href="/how-it-works"
                className="px-4 py-2 rounded-xl bg-primary text-primary-fg text-xs font-semibold hover:bg-primary-hover transition-colors shrink-0 text-center"
              >
                Verify Technical Proof →
              </Link>
            </div>
          </Prose>
        </section>
      </div>
    </>
  );
}
