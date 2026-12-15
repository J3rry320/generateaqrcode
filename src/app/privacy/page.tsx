import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy: Zero Tracking, Zero Stored Data",
  description:
    "Plain-English privacy policy for GenerateAQRCode.online, published by Code Media Labs. We collect no personal data, set zero cookies, and keep all QR generation on your device.",
  path: "/privacy",
  ogImage: "/og/privacy.png",
  ogImageAlt: "Privacy Policy — GenerateAQRCode",
});

const HIGHLIGHTS = [
  {
    title: "Zero data collected",
    description:
      "Links, Wi-Fi passwords, contact details, messages, and uploaded logos never leave your device.",
  },
  {
    title: "Zero cookies",
    description:
      "We do not set advertising, session, or tracking cookies anywhere on GenerateAQRCode.online.",
  },
  {
    title: "Zero analytics scripts",
    description:
      "No Google Analytics, Meta Pixel, heatmaps, or third-party telemetry scripts are loaded.",
  },
  {
    title: "100% on-device storage",
    description:
      "Optional saved codes, style preferences, and offline cache stay strictly inside your browser.",
  },
];

const TOC = [
  { id: "overview", title: "Overview & Publisher" },
  { id: "no-collection", title: "Information We Do Not Collect" },
  { id: "client-side", title: "On-Device Processing" },
  { id: "storage-inventory", title: "Browser Storage Inventory" },
  { id: "cookies-analytics", title: "Cookies & Third-Party Scripts" },
  { id: "hosting", title: "Static Hosting Infrastructure" },
  { id: "external-links", title: "External Links & Destinations" },
  { id: "children", title: "Children's Privacy" },
  { id: "privacy-rights", title: "Your Privacy Rights" },
  { id: "changes-contact", title: "Policy Updates & Contact" },
];

const STORAGE_INVENTORY = [
  {
    key: "gaqr_saved_codes_v1",
    store: "localStorage",
    purpose:
      "Stores up to 50 saved or recently downloaded QR codes on your device so you can reopen or edit them from the Saved page.",
    retention: "Until you delete items on /saved or clear site data",
  },
  {
    key: "gaqr_saved_style_v1 & gaqr_remember_style_optin",
    store: "localStorage",
    purpose:
      "Stores your opt-in color, shape, and frame preferences only when you turn on Remember Style.",
    retention: "Until you turn off Remember Style or clear site data",
  },
  {
    key: "theme",
    store: "localStorage",
    purpose: "Remembers your Light or Dark appearance selection.",
    retention: "Until you clear site data",
  },
  {
    key: "gaqr_draft_state_v1",
    store: "sessionStorage",
    purpose:
      "Keeps your active form inputs and style intact while switching between editor modes in the same tab.",
    retention: "Cleared automatically when the tab closes",
  },
  {
    key: "gaqr_strip_tracking & gaqr_original_url",
    store: "sessionStorage",
    purpose:
      "Remembers your URL tracking-parameter cleaner toggle and original link during the current tab session.",
    retention: "Cleared automatically when the tab closes",
  },
  {
    key: "gaqr-v*",
    store: "Cache Storage",
    purpose:
      "Precaches static HTML, CSS, JavaScript, and app icons via /sw.js so the generator continues working offline.",
    retention: "Updated automatically on new releases or when site data is cleared",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />

      <LegalDocument
        activePage="privacy"
        title="Privacy Policy"
        lede={`Published by ${SITE.creator.name}. A clear, auditable account of how ${SITE.domain} handles privacy by processing everything locally on your device.`}
        effectiveDate="October 5, 2026"
        lastUpdated="December 14, 2026"
        highlights={HIGHLIGHTS}
        toc={TOC}
      >
        <article id="overview" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            1. Overview &amp; Publisher
          </h2>
          <p>
            This Privacy Policy explains how{" "}
            <strong className="text-fg">{SITE.name}</strong> ({SITE.url}),
            published and maintained by{" "}
            <strong className="text-fg">{SITE.creator.name}</strong> (
            {SITE.creator.location}), treats your information when you visit the
            site or create QR codes.
          </p>
          <p>
            GenerateAQRCode is built as a pure static web application with no
            application server, no backend database, and no user accounts. Your
            QR inputs are transformed into downloadable files strictly inside
            your own web browser.
          </p>
        </article>

        <article id="no-collection" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            2. Information We Do Not Collect
          </h2>
          <p>
            When you create, style, verify, or download QR codes on{" "}
            {SITE.domain}, we do not collect, transmit, inspect, or store any of
            the following:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>
              Destination URLs, plain text notes, Wi-Fi network names (SSIDs) or
              passwords, contact card (vCard) fields, WhatsApp numbers, phone
              numbers, email addresses, SMS messages, or calendar events.
            </li>
            <li>
              Brand logos, icons, or other image files you select from your
              device to place in the center of a QR code.
            </li>
            <li>
              Scan statistics, scan locations, or visitor counts for any QR code
              you generate (every code is static and encodes your data directly).
            </li>
            <li>
              Account credentials, names, billing details, or email addresses—no
              sign-up or login exists on this site.
            </li>
          </ul>
        </article>

        <article id="client-side" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            3. On-Device Processing &amp; Offline Execution
          </h2>
          <p>
            All QR encoding, geometry styling, contrast checking, scannability
            verification, and file creation (SVG, PNG, WebP, and Print PDF) run
            in your browser&apos;s local memory using client-side JavaScript,
            HTML5 Canvas, and DOM APIs. Downloaded files are generated as local
            browser blobs directly on your computer or phone.
          </p>
          <p>
            You can verify this behavior yourself using your browser&apos;s
            Network inspector or Airplane Mode by following our{" "}
            <Link
              href="/how-it-works"
              className="font-medium text-fg underline underline-offset-4 hover:opacity-80"
            >
              How It Works verification steps
            </Link>
            .
          </p>
        </article>

        <article
          id="storage-inventory"
          className="scroll-mt-24 flex flex-col gap-4"
        >
          <h2 className="text-xl font-bold tracking-tight text-fg">
            4. Complete Browser Storage Inventory
          </h2>
          <p>
            To make the app convenient and offline-capable without any cloud
            account, your browser stores a small set of local entries solely on
            your own device. None of these entries are transmitted to{" "}
            {SITE.creator.name} or any third party:
          </p>

          <div className="rounded-2xl border border-border bg-surface overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-surface-subtle border-b border-border text-fg">
                    <th className="py-3 px-4 font-semibold">Storage Key</th>
                    <th className="py-3 px-4 font-semibold">Mechanism</th>
                    <th className="py-3 px-4 font-semibold">Purpose</th>
                    <th className="py-3 px-4 font-semibold">Retention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {STORAGE_INVENTORY.map((row) => (
                    <tr key={row.key} className="align-top">
                      <td className="py-3 px-4 font-mono text-[11px] text-fg whitespace-nowrap">
                        {row.key}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-subtle whitespace-nowrap">
                        {row.store}
                      </td>
                      <td className="py-3 px-4 text-muted leading-relaxed min-w-[220px]">
                        {row.purpose}
                      </td>
                      <td className="py-3 px-4 text-muted leading-relaxed min-w-[160px]">
                        {row.retention}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs sm:text-sm">
            You can remove saved QR codes at any time from the{" "}
            <Link
              href="/saved"
              className="font-medium text-fg underline underline-offset-4 hover:opacity-80"
            >
              Saved page
            </Link>
            , or wipe all locally stored entries and offline caches through your
            browser&apos;s Clear Site Data settings.
          </p>
        </article>

        <article
          id="cookies-analytics"
          className="scroll-mt-24 flex flex-col gap-3"
        >
          <h2 className="text-xl font-bold tracking-tight text-fg">
            5. Cookies, Analytics &amp; Third-Party Scripts
          </h2>
          <p>
            GenerateAQRCode does not set cookies, load advertising networks, or
            embed third-party analytics SDKs such as Google Analytics or social
            tracking pixels.
          </p>
          <p>
            Our static host serves strict HTTP security headers—including{" "}
            <code className="px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-mono text-xs text-fg">
              Content-Security-Policy: connect-src &apos;self&apos;; form-action
              &apos;none&apos;
            </code>
            ,{" "}
            <code className="px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-mono text-xs text-fg">
              Referrer-Policy: no-referrer
            </code>
            , and a restrictive{" "}
            <code className="px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-mono text-xs text-fg">
              Permissions-Policy
            </code>
            —so your browser enforces these boundaries automatically.
          </p>
        </article>

        <article id="hosting" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            6. Static Hosting &amp; Network Infrastructure
          </h2>
          <p>
            {SITE.domain} is delivered as precompiled static files over HTTPS
            via a content delivery network (Netlify). As with any website on the
            public internet, standard network delivery involves transient
            connection metadata (such as IP address, requested static file path,
            and timestamp) processed by the hosting provider for routing, TLS
            delivery, abuse prevention, and aggregate bandwidth reporting.
          </p>
          <p>
            We do not access, combine, or use hosting logs to identify
            individual visitors, and because your QR payloads are never sent
            over the network, infrastructure logs contain zero QR content.
          </p>
        </article>

        <article
          id="external-links"
          className="scroll-mt-24 flex flex-col gap-3"
        >
          <h2 className="text-xl font-bold tracking-tight text-fg">
            7. External Links &amp; Generated QR Destinations
          </h2>
          <p>
            Our site includes outbound links to external pages operated by{" "}
            <a
              href={SITE.creator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-fg underline underline-offset-4 hover:opacity-80"
            >
              {SITE.creator.name}
            </a>{" "}
            and optional creator support links. External websites maintain their
            own privacy policies, which apply once you leave {SITE.domain}.
          </p>
          <p>
            Similarly, when someone scans a QR code you created, they interact
            directly with the destination URL, Wi-Fi network, contact card, or
            service you encoded—not with {SITE.domain}.
          </p>
        </article>

        <article id="children" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            8. Children&apos;s Privacy
          </h2>
          <p>
            Because GenerateAQRCode collects zero personal information from any
            visitor, we do not knowingly collect, store, or process personal
            data from children under the age of 13 (or the applicable age of
            digital consent in your jurisdiction).
          </p>
        </article>

        <article
          id="privacy-rights"
          className="scroll-mt-24 flex flex-col gap-3"
        >
          <h2 className="text-xl font-bold tracking-tight text-fg">
            9. Your Privacy Rights (GDPR, CCPA &amp; India DPDP Act)
          </h2>
          <p>
            Whether you visit from the European Economic Area, the United
            Kingdom, California, India, or elsewhere, you have strong statutory
            rights regarding personal data—including rights to access, correct,
            export, or erase data held about you.
          </p>
          <p>
            Because {SITE.domain} does not collect or store personal data on any
            server, there is no remote profile to request or delete. All
            optional history and preferences remain exclusively in your own
            browser under your direct control, and can be exported or erased
            instantly on your device. If you have questions or privacy
            inquiries, you may contact us using the channels below.
          </p>
        </article>

        <article
          id="changes-contact"
          className="scroll-mt-24 flex flex-col gap-3"
        >
          <h2 className="text-xl font-bold tracking-tight text-fg">
            10. Policy Updates &amp; Contact Information
          </h2>
          <p>
            If we ever introduce a feature that changes how local storage or
            data handling works, we will update this Privacy Policy and revise
            the &ldquo;Updated&rdquo; date at the top of this page before the
            change takes effect.
          </p>
          <p>
            For privacy questions, security disclosures, or inquiries regarding{" "}
            {SITE.domain}, please reach {SITE.creator.name} via our{" "}
            <a
              href={SITE.creator.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-fg underline underline-offset-4 hover:opacity-80"
            >
              contact page
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${SITE.creator.email}`}
              className="font-medium text-fg underline underline-offset-4 hover:opacity-80"
            >
              {SITE.creator.email}
            </a>
            . Use of the site is also governed by our{" "}
            <Link
              href="/terms"
              className="font-medium text-fg underline underline-offset-4 hover:opacity-80"
            >
              Terms of Service
            </Link>
            .
          </p>
        </article>
      </LegalDocument>
    </>
  );
}
