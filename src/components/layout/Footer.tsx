import React from "react";
import Link from "next/link";
import Image from "next/image";
import { landingPages } from "@/content/en/landing-pages";
import { SITE } from "@/lib/site";

function CoffeeIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 8h1.5a2.5 2.5 0 010 5H17M5 8h12v6a4 4 0 01-4 4H9a4 4 0 01-4-4V8zM8 3.5c0 1 .7 1.4.7 2.2M12 3.5c0 1 .7 1.4.7 2.2"
      />
    </svg>
  );
}

export const Footer: React.FC = () => {
  const typePages = landingPages.filter((p) => p.kind === "type");
  const featurePages = landingPages.filter((p) => p.kind === "feature");

  return (
    <footer className="w-full border-t border-border bg-surface-subtle mt-auto text-muted text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
        {/* Crawlable Minimal 4-Column Sitemap */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8">
          {/* Brand Summary — Enlarged Clean QR Favicon */}
          <div className="col-span-2 md:col-span-4 flex flex-col gap-3">
            <Link href="/" className="inline-flex items-center gap-3 w-fit group">
              <div className="w-11 h-11 rounded-2xl bg-white border border-border overflow-hidden shrink-0 p-1.5 shadow-xs flex items-center justify-center">
                <Image
                  src={SITE.icon512Path}
                  alt={SITE.name}
                  width={44}
                  height={44}
                  className="w-full h-full object-contain transition-transform group-hover:scale-105"
                />
              </div>
              <span className="font-bold text-sm tracking-tight text-fg">
                {SITE.name}
              </span>
            </Link>
            <p className="text-xs text-muted leading-relaxed max-w-xs">
              Permanent static QR codes generated directly in your browser. Zero
              paywalls, zero trackers, and ready to run offline.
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

          {/* Business & Print */}
          <div className="col-span-1 md:col-span-3 flex flex-col gap-2.5">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-fg">
              Business &amp; Print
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
              <li>
                <Link href="/terms" className="hover:text-fg transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Proof, Code Media Labs Shoutout & Buy Me a Coffee */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 border-t border-border text-[11px] text-subtle">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="font-semibold text-fg">{SITE.name}</span>
            <span>·</span>
            <span>100% Client-Side</span>
            <span>·</span>
            <Link href="/privacy" className="hover:text-fg transition-colors">
              Privacy
            </Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-fg transition-colors">
              Terms
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
            <span>
              Crafted by{" "}
              <a
                href={SITE.creator.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-fg hover:underline underline-offset-4"
              >
                {SITE.creator.name}
              </a>
            </span>
            <span>·</span>
            <a
              href={SITE.creator.supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-fg transition-colors"
            >
              <CoffeeIcon className="w-3 h-3" />
              <span>Buy me a coffee</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
