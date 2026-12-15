import React from "react";
import Link from "next/link";
import { QR_COLOR_CONFIG } from "@/lib/accents";

const GUARANTEES = [
  {
    title: "No vendor lock-in",
    description:
      "Your link, Wi-Fi, or contact card lives inside the pattern itself with no redirect middleman.",
    iconClass: QR_COLOR_CONFIG.url.iconBg,
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "No expiration, zero limits",
    description:
      "No 14-day trials, no scan caps, and no paywalls that break printed flyers or packaging after you ship them.",
    iconClass: QR_COLOR_CONFIG.wifi.iconBg,
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Private & offline-ready",
    description:
      "Runs directly inside your browser with zero uploads. Disconnect Wi-Fi or switch to Airplane Mode and it still works.",
    iconClass: QR_COLOR_CONFIG.vcard.iconBg,
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "All formats free forever",
    description:
      "Download crisp vector SVG, 300/600 DPI PNG, WebP, and print-ready PDF with crop marks.",
    iconClass: QR_COLOR_CONFIG.whatsapp.iconBg,
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Expiration",
    here: "No expiration — your data lives directly inside the QR",
    typical: "Stops working when a 14-day trial ends",
  },
  {
    feature: "Without sign-up",
    here: "No account, no email gate, no ads",
    typical: "Requires sign-up right before downloading",
  },
  {
    feature: "Your privacy & offline use",
    here: "Runs locally in your browser—zero trackers and works offline",
    typical: "Logs every link and scan on their server; requires an account",
  },
  {
    feature: "SVG & print quality",
    here: "Free SVG vector, 600 DPI PNG, and PDF with crop marks",
    typical: "Vector and high-res exports locked behind paywalls",
  },
  {
    feature: "Scan limits",
    here: "Unlimited scans forever",
    typical: "Capped on free plans",
  },
];

export const ArchitectureDiagram: React.FC = () => {
  return (
    <section
      aria-labelledby="static-vs-dynamic-heading"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-border flex flex-col gap-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <h2
            id="static-vs-dynamic-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-fg"
          >
            Why our free stays free, without paywalls or trackers
          </h2>
          <p className="text-sm sm:text-base text-muted max-w-2xl">
            Most &ldquo;free&rdquo; QR sites quietly wrap your link in a tracking
            redirect and hold printed flyers hostage behind a paywall once a
            14-day trial expires. Every code here is static, built directly in
            your browser, and works even when you are completely offline.
          </p>
        </div>

        <Link
          href="/how-it-works"
          className="text-xs sm:text-sm font-semibold text-fg hover:underline underline-offset-4 shrink-0"
        >
          See how it works →
        </Link>
      </div>

      {/* Visual Story Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Direct Static Path */}
        <div className="p-6 rounded-3xl bg-surface border border-emerald-400 dark:border-emerald-700 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-base font-bold text-fg">
              GenerateAQRCode
            </span>
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              Direct &amp; Permanent
            </span>
          </div>

          <div className="grid grid-cols-3 items-center gap-2 py-4 px-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-center">
            <div className="flex flex-col items-center gap-1.5">
              <span className="w-9 h-9 rounded-xl bg-white dark:bg-surface border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
              </span>
              <span className="text-xs font-semibold text-fg">Your Flyer</span>
              <span className="text-[11px] text-muted">Holds your link</span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="w-full flex items-center justify-center gap-1 text-emerald-700 dark:text-emerald-300">
                <span className="h-0.5 flex-1 bg-emerald-300 dark:bg-emerald-700 rounded-full" />
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white dark:bg-surface border border-emerald-200 dark:border-emerald-800">
                  Direct
                </span>
                <span className="h-0.5 flex-1 bg-emerald-300 dark:bg-emerald-700 rounded-full" />
              </div>
              <span className="text-[11px] text-muted">No middleman</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="w-9 h-9 rounded-xl bg-white dark:bg-surface border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-xs font-semibold text-fg">Opens Instantly</span>
              <span className="text-[11px] text-muted">Works forever</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            Phones read your website, Wi-Fi password, or contact card straight
            from the pattern. Even if our site disappeared tomorrow, every code
            you printed keeps working.
          </p>
        </div>

        {/* Typical Dynamic Trap */}
        <div className="p-6 rounded-3xl bg-surface border border-border flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-base font-semibold text-muted">
              Typical &ldquo;Free&rdquo; QR Sites
            </span>
            <span className="text-xs font-medium text-rose-700 dark:text-rose-300">
              14-Day Trial Trap
            </span>
          </div>

          <div className="grid grid-cols-3 items-center gap-2 py-4 px-3 rounded-2xl bg-rose-50 dark:bg-rose-950 border border-rose-200 dark:border-rose-800 text-center">
            <div className="flex flex-col items-center gap-1.5">
              <span className="w-9 h-9 rounded-xl bg-white dark:bg-surface border border-border flex items-center justify-center text-muted">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101" />
                </svg>
              </span>
              <span className="text-xs font-medium text-fg">Short Link</span>
              <span className="text-[11px] text-muted">Not your URL</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="w-9 h-9 rounded-xl bg-white dark:bg-surface border border-dashed border-rose-300 dark:border-rose-700 flex items-center justify-center text-rose-700 dark:text-rose-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
              <span className="text-xs font-medium text-fg">Their Server</span>
              <span className="text-[11px] text-muted">Tracks &amp; gates</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="w-9 h-9 rounded-xl bg-white dark:bg-surface border border-border flex items-center justify-center text-rose-700 dark:text-rose-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
              </span>
              <span className="text-xs font-medium text-fg">Paywall Screen</span>
              <span className="text-[11px] text-muted">When trial ends</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            Dynamic codes send every scan through a third-party server. Once a
            free trial expires or you cancel a plan, your printed menus and
            business cards stop working.
          </p>
        </div>
      </div>

      {/* Unified 4 Humane Guarantees */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GUARANTEES.map((item) => (
          <div
            key={item.title}
            className="p-5 rounded-3xl bg-surface border border-border flex flex-col gap-3"
          >
            <div
              className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${item.iconClass}`}
            >
              {item.icon}
            </div>
            <h3 className="text-sm font-bold text-fg">{item.title}</h3>
            <p className="text-xs text-muted leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* Clean Side-by-Side Comparison */}
      <div className="rounded-3xl border border-border bg-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-surface-subtle border-b border-border text-fg">
                <th className="py-3.5 px-5 font-semibold w-1/4">What matters</th>
                <th className="py-3.5 px-5 font-bold w-[37.5%]">
                  GenerateAQRCode
                </th>
                <th className="py-3.5 px-5 font-semibold text-muted w-[37.5%]">
                  Typical &ldquo;free&rdquo; generators
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-3.5 px-5 font-medium text-fg">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-5 text-fg font-medium">
                    <span className="inline-flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-emerald-700 dark:text-emerald-400 font-bold"
                      >
                        ✓
                      </span>
                      <span>{row.here}</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-muted">{row.typical}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3.5 bg-surface-subtle border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted">
          <span>
            <strong className="text-fg">Helpful tip:</strong> Static QR codes
            can&apos;t change after printing. If you might update the destination later,
            point the code to a page on your own website you control.
          </span>
          <Link
            href="/guides/static-vs-dynamic-qr-codes"
            className="font-semibold text-fg hover:underline underline-offset-4 shrink-0"
          >
            Static vs. dynamic QR codes guide →
          </Link>
        </div>
      </div>
    </section>
  );
};
