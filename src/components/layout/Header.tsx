import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ThemeSwitch } from "@/components/theme";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 dark:border-neutral-800/80 bg-[#fafaf9]/90 dark:bg-[#121212]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            className="w-9 h-9 rounded-xl overflow-hidden shrink-0 shadow-sm flex items-center justify-center group"
            aria-label="GenerateAQRCode Home"
          >
            <Image
              src="/brand/logo.svg"
              alt="GenerateAQRCode Icon"
              width={36}
              height={36}
              className="w-full h-full object-contain transition-transform group-hover:scale-105"
              priority
            />
          </Link>
          <div className="flex flex-col">
            <Link
              href="/"
              className="font-bold text-base tracking-tight text-[#141414] dark:text-[#f7f7f6] transition-colors hover:opacity-80"
            >
              GenerateAQRCode
            </Link>
            <span className="text-[11px] text-neutral-400 dark:text-neutral-500 font-medium -mt-1">
              by{" "}
              <a
                href="https://codemedialabs.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors"
              >
                CodeMediaLabs
              </a>
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-400">
          <Link
            href="/wifi-qr-code-generator"
            className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
          >
            Wi-Fi
          </Link>
          <Link
            href="/vcard-qr-code-generator"
            className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
          >
            vCard
          </Link>
          <Link
            href="/qr-code-with-logo"
            className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
          >
            With Logo
          </Link>
          <Link
            href="/qr-code-with-text"
            className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
          >
            With Text Frame
          </Link>
          <Link
            href="/guides"
            className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
          >
            Guides
          </Link>
          <Link
            href="/how-it-works"
            className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
          >
            Privacy Proof
          </Link>
        </nav>

        {/* Actions (Theme Switch + GitHub) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeSwitch />
          <a
            href="https://github.com/J3rry320/generateaqrcode.git"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#1f1f1f] transition-colors"
            title="Inspect source code on GitHub"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span className="hidden sm:inline">Open Source</span>
          </a>
        </div>
      </div>
    </header>
  );
};
