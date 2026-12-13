import React from "react";
import Link from "next/link";
import Image from "next/image";
import { landingPages } from "@/content/en/landing-pages";
import { SITE } from "@/lib/site";

export const Footer: React.FC = () => {
  const typePages = landingPages.filter((p) => p.kind === "type");
  const featurePages = landingPages.filter((p) => p.kind === "feature");

  return (
    <footer className="w-full border-t border-border bg-surface-subtle mt-auto text-muted text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
        {/* Studio & Sponsorship Banner */}
        <div className="p-5 sm:p-6 rounded-3xl bg-surface border border-border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href={SITE.creator.workUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-2xl bg-[#FCFBF7] border border-border overflow-hidden shrink-0 shadow-xs p-1 flex items-center justify-center"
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
              <p className="text-sm font-semibold text-fg">
                Free for everyone, built by{" "}
                <a
                  href={SITE.creator.workUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-border hover:decoration-fg underline-offset-4"
                >
                  {SITE.creator.name}
                </a>
              </p>
              <p className="text-xs text-muted leading-relaxed">
                No ads, no accounts, and nothing uploaded. Want to build a product together or support this tool?
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={SITE.creator.workUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-surface-subtle hover:bg-surface-hover text-xs font-semibold text-fg transition-colors"
            >
              <span>View our work</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={SITE.creator.sponsorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-fg hover:bg-primary-hover text-xs font-semibold transition-colors"
            >
              <span>Sponsor this site</span>
            </a>
          </div>
        </div>

        {/* Crawlable Minimal 4-Column Sitemap */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pt-2">
          {/* Brand Summary */}
          <div className="col-span-2 md:col-span-4 flex flex-col gap-3">
            <Link href="/" className="inline-flex items-center gap-3 w-fit">
              <div className="w-12 h-12 rounded-2xl bg-white border border-border overflow-hidden shrink-0 p-1 shadow-xs flex items-center justify-center">
                <Image
                  src={SITE.logoPath}
                  alt={SITE.name}
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-sm tracking-tight text-fg">
                {SITE.name}
              </span>
            </Link>
            <p className="text-xs text-muted leading-relaxed max-w-xs">
              Static QR codes generated right in your browser. Nothing uploaded,
              no expiry, no scan limits, and works offline.
            </p>
            <span className="font-mono text-[11px] text-subtle">
              {SITE.domain}
            </span>
          </div>

          {/* QR Types */}
          <div className="col-span-1 md:col-span-3 flex flex-col gap-2.5">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-fg">
              QR Generators
            </h2>
            <ul className="grid grid-cols-1 gap-1.5">
              {typePages.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/${page.slug}`}
                    className="hover:text-fg transition-colors"
                  >
                    {page.navLabel} QR Code
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Design & Export */}
          <div className="col-span-1 md:col-span-3 flex flex-col gap-2.5">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-fg">
              Design &amp; Print
            </h2>
            <ul className="flex flex-col gap-1.5">
              {featurePages.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/${page.slug}`}
                    className="hover:text-fg transition-colors"
                  >
                    {page.navLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/saved" className="hover:text-fg transition-colors">
                  Saved on this device
                </Link>
              </li>
            </ul>
          </div>

          {/* Learn & Trust */}
          <div className="col-span-2 md:col-span-2 flex flex-col gap-2.5">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-fg">
              Learn &amp; Trust
            </h2>
            <ul className="flex flex-col gap-1.5">
              <li>
                <Link href="/guides" className="hover:text-fg transition-colors">
                  All Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/static-vs-dynamic-qr-codes"
                  className="hover:text-fg transition-colors"
                >
                  Static vs Dynamic
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/qr-code-size-for-print"
                  className="hover:text-fg transition-colors"
                >
                  Print Size Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-fg transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-fg transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-fg transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Proof Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 border-t border-border text-[11px] text-subtle">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="font-semibold text-fg">{SITE.name}</span>
            <span>·</span>
            <span>100% Client-Side</span>
            <span>·</span>
            <span>Zero Cookies</span>
            <span>·</span>
            <a
              href={SITE.creator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fg transition-colors"
            >
              Built by {SITE.creator.name}
            </a>
          </div>

          <a
            href="/llms.txt"
            className="font-mono hover:text-fg transition-colors"
          >
            llms.txt
          </a>
        </div>
      </div>
    </footer>
  );
};
