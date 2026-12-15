"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "@/components/theme";
import { Menu } from "@/components/ui/Menu";
import { landingPages } from "@/content/en/landing-pages";
import { getLandingAccent } from "@/lib/accents";
import { getSavedQrCodes, SAVED_CODES_EVENT } from "@/lib/qr/saved-codes";
import { SITE } from "@/lib/site";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(0);

  const typePages = landingPages.filter((p) => p.kind === "type");
  const featurePages = landingPages.filter((p) => p.kind === "feature");

  useEffect(() => {
    const updateCount = () => {
      setSavedCount(getSavedQrCodes().length);
    };
    updateCount();
    window.addEventListener(SAVED_CODES_EVENT, updateCount);
    window.addEventListener("storage", updateCount);
    return () => {
      window.removeEventListener(SAVED_CODES_EVENT, updateCount);
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const qrTypeMenuItems = [
    ...typePages.map((p) => {
      const accent = getLandingAccent(p.kind, p.type);
      return {
        id: p.slug,
        label: p.navLabel,
        icon: <span className={`w-2 h-2 rounded-full ${accent.dotBg}`} aria-hidden="true" />,
        href: `/${p.slug}`,
        section: "QR Types",
      };
    }),
    ...featurePages.map((p) => {
      const accent = getLandingAccent(p.kind, p.type);
      return {
        id: p.slug,
        label: p.navLabel,
        icon: <span className={`w-2 h-2 rounded-full ${accent.dotBg}`} aria-hidden="true" />,
        href: `/${p.slug}`,
        section: "Business & Print",
      };
    }),
  ];

  const isFormatRoute = landingPages.some((p) => pathname === `/${p.slug}`);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 z-50 px-4 py-2 bg-primary text-primary-fg rounded-full shadow-lg text-sm font-semibold focus-visible:outline-2 focus-visible:outline-ring"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 w-full border-b border-border bg-bg/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label={`${SITE.name} Home`}
          >
            <div className="w-8 h-8 rounded-xl bg-white border border-border overflow-hidden shrink-0 shadow-xs flex items-center justify-center p-0.5">
              <Image
                src={SITE.iconPath}
                alt={`${SITE.name} Logo`}
                width={28}
                height={28}
                className="w-full h-full object-contain transition-transform group-hover:scale-105"
                priority
              />
            </div>
            <span className="font-bold text-sm sm:text-base tracking-tight text-fg">
              {SITE.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 text-sm font-medium"
          >
            <Link
              href="/"
              className={`px-3.5 py-1.5 rounded-full transition-colors ${
                pathname === "/"
                  ? "bg-surface text-fg font-semibold border border-border shadow-2xs"
                  : "text-muted hover:text-fg hover:bg-surface-subtle"
              }`}
            >
              Create
            </Link>

            <Menu
              align="left"
              trigger={({ isOpen, toggle }) => (
                <button
                  type="button"
                  onClick={toggle}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full transition-colors cursor-pointer select-none ${
                    isFormatRoute
                      ? "bg-surface text-fg font-semibold border border-border shadow-2xs"
                      : "text-muted hover:text-fg hover:bg-surface-subtle"
                  }`}
                >
                  <span>QR Types</span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              )}
              items={qrTypeMenuItems}
            />

            <Link
              href="/guides"
              className={`px-3.5 py-1.5 rounded-full transition-colors ${
                pathname?.startsWith("/guides")
                  ? "bg-surface text-fg font-semibold border border-border shadow-2xs"
                  : "text-muted hover:text-fg hover:bg-surface-subtle"
              }`}
            >
              Guides
            </Link>

            <Link
              href="/how-it-works"
              className={`px-3.5 py-1.5 rounded-full transition-colors ${
                pathname === "/how-it-works"
                  ? "bg-surface text-fg font-semibold border border-border shadow-2xs"
                  : "text-muted hover:text-fg hover:bg-surface-subtle"
              }`}
            >
              How It Works
            </Link>

            <Link
              href="/saved"
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-colors ${
                pathname === "/saved"
                  ? "bg-surface text-fg font-semibold border border-border shadow-2xs"
                  : "text-muted hover:text-fg hover:bg-surface-subtle"
              }`}
            >
              <span>Saved</span>
              {savedCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-semibold bg-accent text-accent-fg leading-tight">
                  {savedCount}
                </span>
              )}
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <ThemeSwitch />

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-xl border border-border bg-surface text-fg hover:bg-surface-hover transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-surface px-4 py-4 shadow-xl flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-surface-subtle text-center text-fg"
              >
                Create QR
              </Link>
              <Link
                href="/saved"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-surface-subtle text-center text-fg"
              >
                Saved ({savedCount})
              </Link>
            </div>

            <div className="flex flex-col gap-1.5 pt-2 border-t border-border-subtle">
              <span className="px-2 text-[11px] font-semibold text-subtle">
                QR Types
              </span>
              <div className="grid grid-cols-2 min-[400px]:grid-cols-3 gap-1.5 text-xs">
                {typePages.map((p) => {
                  const accent = getLandingAccent(p.kind, p.type);
                  return (
                    <Link
                      key={p.slug}
                      href={`/${p.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[40px] px-2.5 py-2 rounded-xl hover:bg-surface-subtle text-muted hover:text-fg font-medium flex items-center gap-1.5"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${accent.dotBg}`} aria-hidden="true" />
                      <span className="truncate">{p.navLabel}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 pt-2 border-t border-border-subtle">
              <span className="px-2 text-[11px] font-semibold text-subtle">
                Business &amp; Print
              </span>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {featurePages.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/${p.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-xl hover:bg-surface-subtle text-muted hover:text-fg font-medium"
                  >
                    {p.navLabel}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-border-subtle text-xs font-medium">
              <Link
                href="/guides"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-xl hover:bg-surface-subtle text-muted hover:text-fg"
              >
                Guides
              </Link>
              <Link
                href="/how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-xl hover:bg-surface-subtle text-muted hover:text-fg"
              >
                How It Works
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-xl hover:bg-surface-subtle text-muted hover:text-fg"
              >
                About
              </Link>
              <Link
                href="/privacy"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-xl hover:bg-surface-subtle text-muted hover:text-fg"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-xl hover:bg-surface-subtle text-muted hover:text-fg"
              >
                Terms
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
