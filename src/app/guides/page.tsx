import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/content/en/guides";

export const metadata: Metadata = {
  title: "QR Code Guides & Best Practices: Printing, Sizing & Security",
  description:
    "Expert guides on QR codes: static vs dynamic, print sizes, error correction levels L-H, Wi-Fi sharing, security risks, and scanning troubleshooting.",
  alternates: {
    canonical: "https://generateaqrcode.online/guides",
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      {/* Header */}
      <div className="flex flex-col gap-3 text-center sm:text-left">
        <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center justify-center sm:justify-start gap-2 mb-2">
          <Link href="/" className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-neutral-800 dark:text-neutral-200 font-medium">Guides</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
          QR Code Guides &amp; Best Practices
        </h1>
        <p className="text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
          Everything you need to know about designing, sizing, and printing QR codes that scan reliably on every device.
        </p>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group p-6 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181818] hover:border-[#141414] dark:hover:border-[#f7f7f6] transition-all hover:shadow-md flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-semibold text-neutral-600 dark:text-neutral-300">
                  {guide.minutes} min read
                </span>
                <span>Updated Oct 2026</span>
              </div>
              <h2 className="text-lg font-bold text-[#141414] dark:text-[#f7f7f6] transition-colors">
                {guide.title}
              </h2>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {guide.description}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs font-semibold text-[#141414] dark:text-[#f7f7f6] pt-2 border-t border-neutral-100 dark:border-neutral-800">
              <span>Read Guide</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
