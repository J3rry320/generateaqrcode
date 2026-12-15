import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { LiveBrowserProof } from "@/components/how-it-works/LiveBrowserProof";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import type { Faq } from "@/content/types";

export const metadata: Metadata = buildPageMetadata({
  title: "How It Works & Privacy Proof",
  description:
    "See how GenerateAQRCode creates permanent QR codes right inside your browser with zero uploads. Test it offline in Airplane Mode, check your network tab, and see how your browser protects your data.",
  path: "/how-it-works",
  ogImage: "/og/how-it-works.png",
  ogImageAlt: "How It Works & Privacy Proof — GenerateAQRCode",
});

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Your details stay in your tab",
    description:
      "When you type a website link, Wi-Fi password, contact card, or WhatsApp number, your browser formats it into standard QR text right on your screen. You can also strip out link-tracking tags (like UTM parameters) before creating the code.",
  },
  {
    step: "02",
    title: "Your device builds the QR pattern",
    description:
      "The square grid is calculated straight inside your browser using the open QR standard. Built-in error recovery keeps the code readable even if printed small, and automatically steps up to the highest recovery level (30%) whenever you add a center logo.",
  },
  {
    step: "03",
    title: "Styling and logos are drawn locally",
    description:
      "Custom shapes, corner eyes, brand colors, logos, and text frames are drawn directly on your screen. Any logo you add is read from your device memory and never leaves it.",
  },
  {
    step: "04",
    title: "Automatic scan and print check",
    description:
      "Before you download, your browser checks color contrast, estimates safe print dimensions, and runs a real scan test on the preview image to make sure phone cameras read it cleanly.",
  },
  {
    step: "05",
    title: "Files are saved directly to your device",
    description:
      "Clicking Download builds your SVG vector, 300 or 600 DPI PNG, WebP, or print-ready PDF with crop marks straight onto your computer or phone—no server queue and no account wall.",
  },
];

const VERIFICATION_CHECKS = [
  {
    step: "01",
    name: "Try the Airplane Mode Test",
    text: "Load this website once, then switch off Wi-Fi or turn on Airplane Mode. Design a QR code right here and download an SVG, PNG, or PDF completely offline.",
    details:
      "Once the page loads, your browser keeps a local copy of the app. Turning off your internet proves the generator works without talking to any server.",
  },
  {
    step: "02",
    name: "Check Your Browser Network Tab",
    text: "Open Developer Tools (F12 or right-click → Inspect), open the Network tab, and filter by Fetch/XHR. Enter a Wi-Fi password, add a logo, and download a file—you will see 0 outgoing requests.",
    details:
      "Every keystroke, color change, logo upload, and file download happens locally in your browser. Nothing leaves your computer or phone.",
  },
  {
    step: "03",
    name: "Inspect Cookies & Page Rules",
    text: "In Developer Tools, check Application → Cookies to see that this site sets zero tracking cookies, and inspect the page headers to confirm outside connections are blocked.",
    details:
      "Even if someone tried to inject a third-party tracker, the browser itself blocks external connections and form uploads by rule.",
  },
];

const SAFETY_RULES = [
  {
    rule: "connect-src 'self'",
    plain: "Blocks outside connections",
    explanation:
      "Allows this page to load only its own files—blocking analytics services, tracking endpoints, and external servers.",
  },
  {
    rule: "form-action 'none'",
    plain: "Blocks form uploads",
    explanation:
      "Stops any form on this site from sending your links, Wi-Fi passwords, or contact details to a remote server.",
  },
  {
    rule: "Referrer-Policy: no-referrer",
    plain: "Keeps outbound clicks private",
    explanation:
      "When you click an external link from this site, your browser will not tell that website which page you came from.",
  },
  {
    rule: "Permissions-Policy",
    plain: "Never asks for device access",
    explanation:
      "Stops this site from ever requesting access to your camera, microphone, location, or browser ad-targeting data.",
  },
];

const TECHNICAL_FAQS: Faq[] = [
  {
    q: "Why do QR codes made here never expire?",
    a: "Every code created on GenerateAQRCode is a static QR code. Your actual website address, Wi-Fi login, or contact card is written directly into the square pattern itself, with no redirect server sitting in between. Even if this website went offline tomorrow, every code you printed would keep scanning.",
  },
  {
    q: "How can a QR code still scan with a logo in the middle?",
    a: "QR codes include built-in backup data called error correction. When you add a center logo, the generator automatically switches to the highest recovery level (Level H), allowing up to 30% of the pattern to be covered while phone cameras still read the full code cleanly.",
  },
  {
    q: "Where are my Saved QR codes stored?",
    a: "Saved and recent codes live only inside your own browser storage on the device you used. They are never synced to a cloud account, and you can delete individual items or clear everything at any time from the Saved page.",
  },
  {
    q: "How do 300 DPI PNG and Print PDF sizing work without a server?",
    a: "Your browser calculates exact pixel dimensions from your chosen print width in centimeters and writes print-size metadata directly into the PNG file. For PDFs, the crisp vector shapes and optional printer crop marks are built straight in your browser.",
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
          "How to verify GenerateAQRCode runs completely in your browser",
          "Simple checks anyone can run to confirm QR code data stays on their own device.",
          VERIFICATION_CHECKS.map(({ name, text }) => ({ name, text }))
        )}
      />
      <JsonLd data={buildFaqJsonLd(TECHNICAL_FAQS)} />

      <div className="w-full flex flex-col items-center">
        <PageIntro
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "How It Works" },
          ]}
          title="How It Works"
          lede="Every QR code you design here is built inside your own browser. Nothing is uploaded, nothing expires, and you can check that yourself in under a minute."
        />

        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex flex-col gap-12">
          {/* Live Browser Check */}
          <LiveBrowserProof />

          {/* 5-Step Local Pipeline */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-fg">
                From your keyboard to a finished file, all on your device
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Most online generators send your link or logo to a remote server
                and hand back an image. GenerateAQRCode skips the server
                completely and does all five steps inside your browser.
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {PIPELINE_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="p-5 sm:p-6 rounded-3xl bg-surface border border-border flex flex-col gap-3"
                >
                  <span className="w-8 h-8 rounded-full bg-surface-subtle border border-border text-fg flex items-center justify-center font-mono font-semibold text-xs">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold text-fg leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </li>
              ))}
              <li className="p-5 sm:p-6 rounded-3xl bg-surface-subtle border border-border flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-bold text-fg leading-snug">
                    Need logos, custom frames, or print PDFs?
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    Your draft carries straight into the full studio with brand
                    colors, center logos, and crop-marked print exports.
                  </p>
                </div>
                <Link
                  href="/?level=studio"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary text-primary-fg text-xs font-semibold hover:bg-primary-hover transition-colors w-fit"
                >
                  <span>Open Print Studio</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ol>
          </div>

          {/* 3 Reproducible Checks */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-fg">
                Three quick ways to verify it yourself
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Privacy promises are easy to write. Here are three simple checks
                you can run in your own browser to confirm nothing leaves your
                device.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {VERIFICATION_CHECKS.map((check) => (
                <div
                  key={check.step}
                  className="p-6 rounded-3xl bg-surface border border-border flex flex-col gap-3.5"
                >
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-fg flex items-center justify-center font-mono font-bold text-xs">
                    {check.step}
                  </div>
                  <h3 className="text-base font-bold text-fg">{check.name}</h3>
                  <p className="text-xs sm:text-sm text-fg/90 leading-relaxed">
                    {check.text}
                  </p>
                  <p className="text-xs text-muted leading-relaxed pt-2 border-t border-border-subtle">
                    {check.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Static vs Dynamic Permanence */}
          <div className="p-6 sm:p-8 rounded-3xl bg-surface border border-border flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="flex flex-col gap-1.5 max-w-2xl">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-fg">
                  Why codes made here keep working forever
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  A QR code is just a visual way to write text. How long it
                  lasts depends on whether your real destination is written
                  inside the pattern or hidden behind someone else&apos;s link.
                </p>
              </div>
              <Link
                href="/guides/static-vs-dynamic-qr-codes"
                className="text-xs sm:text-sm font-semibold text-fg hover:underline underline-offset-4 shrink-0"
              >
                Read the full static vs. dynamic guide →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex flex-col gap-2">
                <span className="text-sm font-bold text-fg">
                  Direct static codes (GenerateAQRCode)
                </span>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  A phone camera reads your website, Wi-Fi login, or contact
                  card straight from the printed squares. There is no middleman
                  server, no trial countdown, and no scan limit.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-surface-subtle border border-border flex flex-col gap-2">
                <span className="text-sm font-bold text-fg">
                  Hosted redirect codes (typical trial sites)
                </span>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  The pattern holds a short tracking link owned by the
                  generator. Every scan passes through their server first, which
                  lets them track scans—or turn off your printed code when a
                  subscription ends.
                </p>
              </div>
            </div>
          </div>

          {/* Browser-Enforced Safety Rules (CSP) */}
          <div className="p-6 sm:p-8 rounded-3xl bg-surface border border-border flex flex-col gap-6">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-fg">
                Browser safety rules built into every page
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Beyond having no server or database, every page includes
                built-in browser rules that block tracking and data uploads
                automatically.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SAFETY_RULES.map((item) => (
                <div
                  key={item.rule}
                  className="p-4 rounded-2xl bg-surface-subtle/70 border border-border-subtle flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-fg">
                      {item.plain}
                    </span>
                    <code className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-surface border border-border text-muted">
                      {item.rule}
                    </code>
                  </div>
                  <p className="text-xs text-muted leading-relaxed">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </div>

            <details className="group rounded-2xl bg-surface-subtle border border-border px-4 py-3">
              <summary className="text-xs font-semibold text-fg cursor-pointer list-none flex items-center justify-between gap-3 select-none">
                <span>View raw Content-Security-Policy header (for developers)</span>
                <span
                  aria-hidden="true"
                  className="text-muted group-open:rotate-180 transition-transform duration-150"
                >
                  ▾
                </span>
              </summary>
              <div className="mt-3 pt-3 border-t border-border-subtle font-mono text-xs text-muted overflow-x-auto leading-relaxed">
                default-src &apos;self&apos;; script-src &apos;self&apos;
                &apos;unsafe-inline&apos;; style-src &apos;self&apos;
                &apos;unsafe-inline&apos;; img-src &apos;self&apos; data: blob:;
                font-src &apos;self&apos; data:; connect-src &apos;self&apos;;
                worker-src &apos;self&apos;; manifest-src &apos;self&apos;;
                object-src &apos;none&apos;; base-uri &apos;none&apos;;
                form-action &apos;none&apos;; frame-ancestors &apos;none&apos;;
                upgrade-insecure-requests
              </div>
            </details>
          </div>

          {/* Common Questions */}
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-bold tracking-tight text-fg">
              Common questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TECHNICAL_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="p-5 sm:p-6 rounded-3xl bg-surface border border-border flex flex-col gap-2"
                >
                  <h3 className="text-sm sm:text-base font-bold text-fg">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Legal & Policy Links */}
          <div className="p-6 rounded-3xl bg-surface-subtle border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-semibold text-fg text-sm">
                Looking for our formal policies?
              </span>
              <span className="text-xs text-muted">
                Read our plain-English Privacy Policy and commercial-use Terms
                of Service.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/privacy"
                className="px-4 py-2 rounded-full bg-primary text-primary-fg text-xs font-semibold hover:bg-primary-hover transition-colors text-center"
              >
                Privacy Policy →
              </Link>
              <Link
                href="/terms"
                className="px-4 py-2 rounded-full border border-border bg-surface text-fg text-xs font-semibold hover:bg-surface-hover transition-colors text-center"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
