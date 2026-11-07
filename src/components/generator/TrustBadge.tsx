import React from "react";
import Link from "next/link";

export const TrustBadge: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div
      className={`flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 text-[#141414] dark:text-[#f7f7f6] text-xs ${className}`}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-full bg-neutral-200/80 dark:bg-[#252525] flex items-center justify-center text-neutral-800 dark:text-neutral-200 shrink-0">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-xs text-[#141414] dark:text-[#f7f7f6]">
            100% Client-Side &amp; Private
          </span>
          <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
            Rendered inside your browser. Nothing uploaded or tracked.
          </span>
        </div>
      </div>
      <Link
        href="/how-it-works"
        className="shrink-0 font-medium text-xs text-neutral-800 dark:text-neutral-200 underline underline-offset-2 hover:text-[#141414] dark:hover:text-white transition-colors ml-2"
      >
        Verify →
      </Link>
    </div>
  );
};
