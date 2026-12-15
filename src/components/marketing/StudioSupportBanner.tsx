import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

function CoffeeIcon({ className = "w-4 h-4" }: { className?: string }) {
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

export const StudioSupportBanner: React.FC = () => {
  return (
    <section
      aria-label="Studio and independent support"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-2"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Code Media Labs Studio Card */}
        <div className="lg:col-span-7 relative overflow-hidden rounded-3xl bg-[#161412] text-[#faf8f5] border border-[#2c2723] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(250, 248, 245, 0.3) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 flex items-start gap-4 sm:gap-5">
            <a
              href={SITE.creator.workUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#FCFBF7] border border-[#3a342f] overflow-hidden shrink-0 p-2 flex items-center justify-center shadow-sm transition-transform duration-300 hover:scale-[1.03]"
              aria-label={SITE.creator.name}
            >
              <Image
                src={SITE.creator.logoPath}
                alt={`${SITE.creator.name} logo`}
                width={64}
                height={64}
                className="w-full h-full object-contain"
              />
            </a>
            <div className="flex flex-col gap-1.5 min-w-0">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#faf8f5]">
                Built by {SITE.creator.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#c7c1ba] leading-relaxed max-w-lg">
                A multidisciplinary studio crafting brand systems, custom web
                and mobile apps, and commercial media—and shipping honest
                browser tools in the open.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#2c2723]">
            <a
              href={SITE.creator.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#faf8f5] text-[#161412] text-xs font-semibold hover:bg-[#ece6de] transition-colors"
            >
              <span>Hire us</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={SITE.creator.workUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#3a342f] bg-[#211e1b] text-[#faf8f5] text-xs font-semibold hover:bg-[#2c2723] transition-colors"
            >
              <span>Explore codemedialabs.in</span>
            </a>
            <Link
              href="/about"
              className="px-2 py-1.5 text-xs font-medium text-[#c7c1ba] hover:text-[#faf8f5] transition-colors"
            >
              Read our story
            </Link>
          </div>
        </div>

        {/* Independent Support — Buy Me a Coffee Card */}
        <div className="lg:col-span-5 rounded-3xl bg-surface border border-border p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:border-fg/25">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-surface-subtle border border-border shrink-0 flex items-center justify-center text-fg">
              <CoffeeIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex flex-col gap-1.5 min-w-0">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-fg">
                Saved you from a subscription trap?
              </h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                GenerateAQRCode runs cleanly without paywalls, trackers, or ads.
                If it rescued a print run or saved a monthly fee, chip in a
                coffee to back more tools built this way.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border-subtle">
            <a
              href={SITE.creator.supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-fg text-xs font-semibold hover:bg-primary-hover transition-colors"
            >
              <CoffeeIcon className="w-3.5 h-3.5" />
              <span>Buy me a coffee</span>
              <span aria-hidden="true">→</span>
            </a>
            <Link
              href="/how-it-works"
              className="text-xs font-medium text-muted hover:text-fg transition-colors"
            >
              Verify offline &amp; privacy →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
