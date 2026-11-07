import React from "react";
import Link from "next/link";
import Image from "next/image";
import { landingPages } from "@/content/en/landing-pages";
import { guides } from "@/content/en/guides";

export const Footer: React.FC = () => {
  const typePages = landingPages.filter((p) => p.kind === "type");
  const featurePages = landingPages.filter((p) => p.kind === "feature");

  return (
    <footer className="w-full border-t border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-[#121212] pt-16 pb-12 mt-20 text-neutral-600 dark:text-neutral-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Subtle Agency Banner */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-10 relative overflow-hidden shrink-0 flex items-center justify-center">
              <Image
                src="/brand/codemedialabs-logo.svg"
                alt="CodeMediaLabs"
                width={120}
                height={30}
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-[#141414] dark:text-[#f7f7f6] text-sm">
                Crafted for the web by CodeMediaLabs
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                A public utility built for the betterment of users: no ads, no trackers, no paywalls.
              </span>
            </div>
          </div>
          <a
            href="https://codemedialabs.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#141414] dark:text-[#f7f7f6] hover:opacity-75 flex items-center gap-1 shrink-0 group transition-opacity"
          >
            <span>Need custom software or product design? Explore agency work</span>
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </a>
        </div>

        {/* Directory Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* QR Types */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#f7f7f6]">
              QR Code Types
            </span>
            <ul className="flex flex-col gap-2 text-xs">
              {typePages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
                  >
                    {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#f7f7f6]">
              Customization
            </span>
            <ul className="flex flex-col gap-2 text-xs">
              {featurePages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
                  >
                    {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#f7f7f6]">
              Guides &amp; Advice
            </span>
            <ul className="flex flex-col gap-2 text-xs">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Legal */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#141414] dark:text-[#f7f7f6]">
              Trust &amp; Transparency
            </span>
            <ul className="flex flex-col gap-2 text-xs">
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
                >
                  How it Works &amp; Privacy Proof
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
                >
                  Privacy Policy (No Logs)
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
                >
                  About CodeMediaLabs
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/J3rry320/generateaqrcode.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors"
                >
                  GitHub Source Code (MIT)
                </a>
              </li>
              <li>
                <span className="text-neutral-400 dark:text-neutral-500">Contact: hello@codemedialabs.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & badge */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} CodeMediaLabs. MIT License. Free for personal &amp; commercial use.</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-neutral-700 dark:text-neutral-300 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#141414] dark:bg-[#f7f7f6]" />
              100% Client-Side • Zero Trackers
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
