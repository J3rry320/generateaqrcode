import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { Prose } from "@/components/content/Prose";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildHowToJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "How It Works & Technical Privacy Proof",
  description:
    "Verify how GenerateAQRCode works 100% in your browser. Run the DevTools network check, Airplane Mode offline test, and inspect our strict Content Security Policy.",
  path: "/how-it-works",
  ogImage: "/og/how-it-works.png",
  ogImageAlt: "Technical Privacy Proof — GenerateAQRCode",
});

const VERIFICATION_STEPS = [
  {
    name: "Run the DevTools Network Test",
    text: "Open browser Developer Tools (F12), switch to the Network tab filtered by Fetch/XHR, then type a Wi-Fi password or paste a URL and upload a logo. Observe zero outgoing requests.",
  },
  {
    name: "Run the Airplane Mode Offline Test",
    text: "Load the site once, disconnect your internet or switch on Airplane Mode, then generate, verify, and download SVG/PNG/PDF QR codes completely offline.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How It Works", path: "/how-it-works" },
        ])}
      />
      <JsonLd
        data={buildHowToJsonLd(
          "How to verify GenerateAQRCode runs 100% client-side",
          "Two quick browser checks to confirm your QR code data never leaves your device.",
          VERIFICATION_STEPS
        )}
      />

      <div className="w-full flex flex-col items-center">
        <PageIntro
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "How It Works" },
          ]}
          title="Technical Privacy Proof"
          lede="Don't just take our word for it. Here is how you can technically prove that your data never leaves your device."
        />

        <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 flex flex-col gap-10">
          {/* 2 Verification Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-surface border border-border shadow-xs flex flex-col gap-4">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-fg flex items-center justify-center font-mono font-bold text-xs">
                01
              </div>
              <h2 className="text-lg font-bold text-fg">
                The DevTools Network Test
              </h2>
              <p className="text-xs text-muted leading-relaxed">
                Open your browser Developer Tools (
                <kbd className="px-1.5 py-0.5 rounded border border-border bg-surface-subtle font-mono text-[11px]">
                  F12
                </kbd>{" "}
                or right-click &gt; <strong>Inspect</strong>). Switch to the{" "}
                <strong>Network</strong> tab and filter by{" "}
                <strong>Fetch/XHR</strong>.
              </p>
              <p className="text-xs text-muted leading-relaxed">
                Type a Wi-Fi password or paste a link. Customize colors and
                upload a logo.{" "}
                <strong>
                  Observe the network log: exactly 0 requests are transmitted.
                </strong>{" "}
                Everything is computed locally in browser memory.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface border border-border shadow-xs flex flex-col gap-4">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-fg flex items-center justify-center font-mono font-bold text-xs">
                02
              </div>
              <h2 className="text-lg font-bold text-fg">
                The Airplane Mode Offline Test
              </h2>
              <p className="text-xs text-muted leading-relaxed">
                Load this page once. Now disconnect your internet: turn off
                Wi-Fi or switch your phone to <strong>Airplane Mode</strong>.
              </p>
              <p className="text-xs text-muted leading-relaxed">
                Generate any QR code, download SVG/PNG/PDF files, and run the
                scannability verification check.{" "}
                <strong>It still works seamlessly without internet access</strong>{" "}
                because our service worker caches the static bundle locally.
              </p>
            </div>
          </div>

          {/* Architecture Deep Dive */}
          <Prose>
            <article className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-fg">
                Under the Hood: Pure Static Architecture
              </h2>
              <p className="text-muted leading-relaxed">
                GenerateAQRCode has no backend database, no server-side API
                routes, and no external tracking pixels. When you load the
                website, your browser receives precompiled static HTML, CSS, and
                JavaScript QR encoding routines.
              </p>
              <p className="text-muted leading-relaxed">
                When you press &ldquo;Download&rdquo;, HTML5 Canvas, SVG DOM
                nodes, and client-side PDF generation create the file directly
                as a local browser blob. Your confidential payloads never touch
                a network wire.
              </p>
            </article>

            <article className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-fg">
                Strict Content Security Policy (CSP)
              </h2>
              <p className="text-muted leading-relaxed">
                Every page response sent from our static host includes a strict
                HTTP Content-Security-Policy header:
              </p>
              <div className="p-4 rounded-xl bg-surface-subtle border border-border font-mono text-xs text-fg overflow-x-auto">
                default-src &apos;self&apos;; connect-src &apos;self&apos;;
                img-src &apos;self&apos; data: blob:; form-action
                &apos;none&apos;; frame-ancestors &apos;none&apos;;
              </div>
              <p className="text-xs text-muted leading-relaxed">
                The <code>connect-src &apos;self&apos;</code> rule restricts any
                browser fetches strictly to same-origin static assets and
                offline service worker updates—blocking all third-party
                analytics endpoints, external APIs, or tracking telemetry by
                design. Combined with <code>form-action &apos;none&apos;</code>{" "}
                and <code>Referrer-Policy: no-referrer</code>, no third party
                can receive your data.
              </p>
            </article>

            <div className="p-6 rounded-2xl bg-surface-subtle border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-fg text-sm">
                  Want to inspect the formal legal policy?
                </span>
                <span className="text-xs text-muted">
                  Read our plain-English commitment to zero data collection.
                </span>
              </div>
              <Link
                href="/privacy"
                className="px-4 py-2 rounded-xl bg-primary text-primary-fg text-xs font-semibold hover:bg-primary-hover transition-colors shrink-0 text-center"
              >
                Privacy Policy →
              </Link>
            </div>
          </Prose>
        </section>
      </div>
    </>
  );
}
