import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { SITE } from "@/lib/site";

export interface LegalHighlight {
  title: string;
  description: string;
}

export interface LegalTocItem {
  id: string;
  title: string;
}

export interface LegalDocumentProps {
  activePage: "privacy" | "terms";
  title: string;
  lede: string;
  effectiveDate: string;
  lastUpdated: string;
  highlights: LegalHighlight[];
  toc: LegalTocItem[];
  children: React.ReactNode;
}

export const LegalDocument: React.FC<LegalDocumentProps> = ({
  activePage,
  title,
  lede,
  effectiveDate,
  lastUpdated,
  highlights,
  toc,
  children,
}) => {
  const isPrivacy = activePage === "privacy";

  return (
    <div className="w-full flex flex-col items-center">
      <PageIntro
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: isPrivacy ? "Privacy Policy" : "Terms of Service" },
        ]}
        title={title}
        lede={lede}
      />

      <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 flex flex-col gap-10">
        {/* Document Metadata & Cross-Switch Bar */}
        <div className="p-4 sm:px-6 rounded-2xl bg-surface border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted">
            <span>
              Published by{" "}
              <a
                href={SITE.creator.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-fg hover:underline underline-offset-4"
              >
                {SITE.creator.name}
              </a>
            </span>
            <span aria-hidden="true" className="text-border">
              |
            </span>
            <span>
              Effective: <strong className="text-fg font-medium">{effectiveDate}</strong>
            </span>
            <span aria-hidden="true" className="text-border">
              |
            </span>
            <span>
              Updated: <strong className="text-fg font-medium">{lastUpdated}</strong>
            </span>
          </div>

          <div
            role="navigation"
            aria-label="Legal documents"
            className="inline-flex items-center p-1 rounded-full bg-surface-subtle border border-border self-start sm:self-auto"
          >
            <Link
              href="/privacy"
              aria-current={isPrivacy ? "page" : undefined}
              className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                isPrivacy
                  ? "bg-surface text-fg shadow-2xs border border-border"
                  : "text-muted hover:text-fg"
              }`}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              aria-current={!isPrivacy ? "page" : undefined}
              className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                !isPrivacy
                  ? "bg-surface text-fg shadow-2xs border border-border"
                  : "text-muted hover:text-fg"
              }`}
            >
              Terms of Service
            </Link>
          </div>
        </div>

        {/* Plain-English Summary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl bg-surface border border-border flex flex-col gap-1.5"
            >
              <h2 className="text-sm font-bold text-fg">{item.title}</h2>
              <p className="text-xs text-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Sticky Sidebar ToC + Formal Clauses */}
        <div className="grid grid-cols-1 lg:grid-cols-[230px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
          <aside className="lg:sticky lg:top-24">
            <nav
              aria-label="On this page"
              className="p-4 rounded-2xl bg-surface-subtle/70 border border-border flex flex-col gap-2.5"
            >
              <span className="text-xs font-semibold text-fg">On this page</span>
              <ol className="flex flex-col gap-1.5 text-xs">
                {toc.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-baseline gap-2 py-0.5 text-muted hover:text-fg transition-colors"
                    >
                      <span className="font-mono text-[11px] text-subtle shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{item.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0 flex flex-col gap-9 text-sm sm:text-[15px] text-muted leading-relaxed">
            {children}

            {/* Publisher & Companion Proof Card */}
            <div className="mt-2 p-6 rounded-3xl bg-surface-subtle border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <a
                  href={SITE.creator.workUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-2xl bg-[#FCFBF7] border border-border overflow-hidden shrink-0 p-1.5 shadow-xs flex items-center justify-center"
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
                    Questions or technical verification?
                  </span>
                  <span className="text-xs text-muted leading-relaxed">
                    Published by {SITE.creator.name}. Reach us on our{" "}
                    <a
                      href={SITE.creator.contactUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-fg underline underline-offset-4 hover:opacity-80"
                    >
                      contact page
                    </a>{" "}
                    or inspect how the app runs locally.
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  href="/how-it-works"
                  className="px-4 py-2 rounded-full bg-primary text-primary-fg text-xs font-semibold hover:bg-primary-hover transition-colors text-center"
                >
                  How It Works →
                </Link>
                <Link
                  href={isPrivacy ? "/terms" : "/privacy"}
                  className="px-4 py-2 rounded-full border border-border bg-surface text-fg text-xs font-semibold hover:bg-surface-hover transition-colors text-center"
                >
                  {isPrivacy ? "Terms of Service" : "Privacy Policy"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
