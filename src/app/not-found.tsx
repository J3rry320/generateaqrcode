import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 gap-6">
      <div className="w-16 h-16 rounded-3xl bg-neutral-100 dark:bg-[#202020] text-[#141414] dark:text-[#f7f7f6] flex items-center justify-center font-bold text-2xl border border-neutral-200 dark:border-neutral-700">
        404
      </div>
      <div className="flex flex-col gap-2 max-w-md">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#141414] dark:text-[#f7f7f6]">
          Page Not Found
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          The page you are looking for doesn&apos;t exist or has been moved. You can return to our free generator or browse our guides.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="px-5 py-2.5 rounded-xl bg-[#141414] text-[#fafaf9] dark:bg-[#f7f7f6] dark:text-[#121212] font-semibold text-sm hover:bg-[#282828] dark:hover:bg-[#e5e5e3] transition-colors shadow-sm"
        >
          Back to Generator
        </Link>
        <Link
          href="/guides"
          className="px-5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 font-semibold text-sm hover:bg-neutral-100 dark:hover:bg-[#202020] transition-colors"
        >
          Browse Guides
        </Link>
      </div>
    </div>
  );
}
