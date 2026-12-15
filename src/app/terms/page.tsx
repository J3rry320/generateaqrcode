import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service & Commercial Use License",
  description:
    "Clear, plain-English Terms of Service for GenerateAQRCode.online, operated by Code Media Labs. Free personal and commercial use of static QR codes, acceptable use rules, and print proofing guidance.",
  path: "/terms",
  ogImage: "/og/terms.png",
  ogImageAlt: "Terms of Service — GenerateAQRCode",
});

const HIGHLIGHTS = [
  {
    title: "Free commercial use",
    description:
      "Use your generated SVG, PNG, WebP, and PDF QR codes on menus, packaging, signage, and client work with zero royalties.",
  },
  {
    title: "You own your outputs",
    description:
      "You keep full ownership and responsibility for the links, text, contact cards, and brand logos you encode.",
  },
  {
    title: "Always test-scan proofs",
    description:
      "Static codes cannot be edited after printing. Always scan a physical test print across devices before bulk runs.",
  },
  {
    title: "Lawful use only",
    description:
      "Using the tool for phishing, malware, fraud, or infringing trademarks is strictly prohibited.",
  },
];

const TOC = [
  { id: "acceptance", title: "Acceptance & Service Overview" },
  { id: "license", title: "Personal & Commercial License" },
  { id: "user-content", title: "Your Content & Responsibility" },
  { id: "acceptable-use", title: "Acceptable Use Policy" },
  { id: "print-proofing", title: "Print Proofing & Scannability" },
  { id: "static-permanence", title: "Static Permanence & Links" },
  { id: "intellectual-property", title: "Intellectual Property & Trademarks" },
  { id: "availability", title: "Availability & Modifications" },
  { id: "warranties", title: "Disclaimer of Warranties" },
  { id: "liability", title: "Limitation of Liability" },
  { id: "governing-law", title: "Governing Law & Jurisdiction" },
  { id: "contact", title: "Updates & Contact" },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />

      <LegalDocument
        activePage="terms"
        title="Terms of Service"
        lede={`Clear terms governing the use of ${SITE.domain}, operated by ${SITE.creator.name}. Free for personal and commercial projects, with straightforward responsibilities.`}
        effectiveDate="December 14, 2026"
        lastUpdated="December 14, 2026"
        highlights={HIGHLIGHTS}
        toc={TOC}
      >
        <article id="acceptance" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            1. Acceptance of Terms &amp; Service Overview
          </h2>
          <p>
            By accessing or using{" "}
            <strong className="text-fg">{SITE.name}</strong> ({SITE.url}),
            operated by{" "}
            <strong className="text-fg">{SITE.creator.name}</strong> (
            {SITE.creator.location}), you agree to be bound by these Terms of
            Service and our{" "}
            <Link
              href="/privacy"
              className="font-medium text-fg underline underline-offset-4 hover:opacity-80"
            >
              Privacy Policy
            </Link>
            . If you do not agree with these terms, please discontinue use of
            the website.
          </p>
          <p>
            GenerateAQRCode provides a free, client-side static QR code
            generator and educational guides. All encoding and file exports run
            directly in your browser without requiring an account or paid
            subscription.
          </p>
        </article>

        <article id="license" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            2. Free Personal &amp; Commercial License
          </h2>
          <p>
            QR code files you generate and export from {SITE.domain}—including
            SVG vectors, high-resolution PNGs, WebP images, and print-ready
            PDFs—may be used freely for both personal and commercial purposes,
            including business cards, restaurant menus, retail packaging,
            marketing materials, signage, software interfaces, and client
            deliverables.
          </p>
          <p>
            There are no scan limits, expiration dates, watermarks, royalties,
            or attribution requirements attached to your generated QR code files.
          </p>
        </article>

        <article id="user-content" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            3. Ownership &amp; Responsibility for Your Content
          </h2>
          <p>
            You retain full ownership of all data, URLs, contact information,
            text, and logo artwork you input into the generator, as well as the
            resulting QR code outputs. Because {SITE.domain} runs locally in
            your browser, {SITE.creator.name} never receives, views, or claims
            any rights over your inputs or outputs.
          </p>
          <p>
            You represent and warrant that you own or have lawful permission to
            use any logos, trademarks, brand assets, or third-party links you
            encode into a QR code, and you accept sole responsibility for the
            accuracy, legality, and safety of the content your codes link to.
          </p>
        </article>

        <article
          id="acceptable-use"
          className="scroll-mt-24 flex flex-col gap-3"
        >
          <h2 className="text-xl font-bold tracking-tight text-fg">
            4. Acceptable Use Policy
          </h2>
          <p>
            You agree to use {SITE.domain} lawfully and responsibly. You may not
            use this service or QR codes generated with it to:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>
              Conduct phishing (&ldquo;quishing&rdquo;), credential harvesting,
              payment fraud, impersonation, or deceptive redirection.
            </li>
            <li>
              Distribute malware, spyware, ransomware, or links to harmful
              software.
            </li>
            <li>
              Infringe intellectual property rights, trademarks, copyrights, or
              privacy rights of any person or organization.
            </li>
            <li>
              Promote unlawful, defamatory, abusive, or regulated illegal
              activities under applicable local or international law.
            </li>
            <li>
              Attempt to disrupt, overload, scrape maliciously, or compromise
              the static hosting infrastructure serving {SITE.domain}.
            </li>
          </ul>
        </article>

        <article
          id="print-proofing"
          className="scroll-mt-24 flex flex-col gap-3"
        >
          <h2 className="text-xl font-bold tracking-tight text-fg">
            5. Print Proofing &amp; Scannability Responsibility
          </h2>
          <p>
            Every QR code produced on {SITE.domain} is a{" "}
            <strong className="text-fg">static QR code</strong>: once printed on
            paper, packaging, or signage, the encoded destination cannot be
            changed without printing a new code.
          </p>
          <p>
            While GenerateAQRCode provides helpful engineering safeguards—such
            as live contrast checks, error correction level elevation for center
            logos, print sizing calculations, and in-browser scan
            verification—real-world scanning also depends on paper stock,
            surface finish, ink bleed, lighting, and camera hardware.{" "}
            <strong className="text-fg">
              You are solely responsible for verifying accuracy and testing a
              physical proof across multiple smartphones before approving any
              commercial print run or distribution.
            </strong>
          </p>
        </article>

        <article
          id="static-permanence"
          className="scroll-mt-24 flex flex-col gap-3"
        >
          <h2 className="text-xl font-bold tracking-tight text-fg">
            6. Static Permanence &amp; Third-Party Destinations
          </h2>
          <p>
            GenerateAQRCode does not route your QR codes through a proprietary
            short-link server, so codes do not expire or deactivate due to a
            subscription ending on our platform. However, a QR code&apos;s
            continued usefulness still depends on the destination you encoded
            (for example, keeping your website domain active, maintaining your
            page URL, or keeping your Wi-Fi password unchanged).
          </p>
        </article>

        <article
          id="intellectual-property"
          className="scroll-mt-24 flex flex-col gap-3"
        >
          <h2 className="text-xl font-bold tracking-tight text-fg">
            7. Intellectual Property, Open Source &amp; Trademarks
          </h2>
          <p>
            The {SITE.name} brand identity, interface design, custom graphics,
            and written guides published on {SITE.domain} are owned by{" "}
            <strong className="text-fg">{SITE.creator.name}</strong> unless
            explicitly stated otherwise. Where source code is published under
            the MIT License, its terms apply to that software distribution.
          </p>
          <p>
            <strong className="text-fg">QR Code</strong> is a registered
            trademark of DENSO WAVE INCORPORATED in Japan and in other
            countries. All other product names, logos, and brands referenced in
            guides (such as Wi-Fi, WhatsApp, Apple, Android, Figma, or Adobe
            Illustrator) belong to their respective owners and are used purely
            for descriptive clarity.
          </p>
        </article>

        <article id="availability" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            8. Service Availability, Offline Mode &amp; Modifications
          </h2>
          <p>
            {SITE.domain} is offered free of charge without a guaranteed
            service-level agreement (SLA). We may update, improve, reorganize,
            or discontinue features, export presets, or guides at any time without
            prior notice.
          </p>
          <p>
            Offline functionality relies on your browser&apos;s Service Worker
            and local cache storage, which may be cleared automatically by your
            browser or operating system according to device storage policies.
          </p>
        </article>

        <article id="warranties" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            9. Disclaimer of Warranties
          </h2>
          <p>
            {SITE.name} and all accompanying guides, tools, and export features
            are provided on an{" "}
            <strong className="text-fg">&ldquo;AS IS&rdquo;</strong> and{" "}
            <strong className="text-fg">&ldquo;AS AVAILABLE&rdquo;</strong>{" "}
            basis. To the fullest extent permitted by applicable law,{" "}
            {SITE.creator.name} disclaims all warranties of any kind, whether
            express, implied, or statutory, including implied warranties of
            merchantability, fitness for a particular purpose, accuracy,
            non-infringement, and uninterrupted availability.
          </p>
        </article>

        <article id="liability" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            10. Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by applicable law,{" "}
            {SITE.creator.name} and its team shall not be liable for any
            indirect, incidental, special, consequential, or punitive damages,
            or any loss of profits, revenue, data, business opportunities, or
            printing and reprinting expenses arising out of or related to your
            use of—or inability to use—{SITE.domain} or any QR code generated
            with it, even if advised of the possibility of such damages.
          </p>
        </article>

        <article
          id="governing-law"
          className="scroll-mt-24 flex flex-col gap-3"
        >
          <h2 className="text-xl font-bold tracking-tight text-fg">
            11. Governing Law &amp; Jurisdiction
          </h2>
          <p>
            These Terms of Service and any dispute or claim arising out of or in
            connection with them or the use of {SITE.domain} shall be governed
            by and construed in accordance with the laws of{" "}
            <strong className="text-fg">India</strong>, without regard to
            conflict-of-law principles.
          </p>
          <p>
            You agree that the competent courts located in{" "}
            <strong className="text-fg">Cuttack, Odisha, India</strong> shall
            have exclusive jurisdiction to resolve any dispute arising under or
            relating to these Terms.
          </p>
        </article>

        <article id="contact" className="scroll-mt-24 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-tight text-fg">
            12. Updates to These Terms &amp; Contact
          </h2>
          <p>
            We may revise these Terms of Service periodically to reflect product
            improvements or legal clarifications. Updated terms take effect upon
            publication on this page with an updated effective date. Continued
            use of {SITE.domain} after revisions are posted constitutes
            acceptance of the updated Terms.
          </p>
          <p>
            If you have questions about these Terms or commercial licensing,
            please reach {SITE.creator.name} through our{" "}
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
            .
          </p>
        </article>
      </LegalDocument>
    </>
  );
}
