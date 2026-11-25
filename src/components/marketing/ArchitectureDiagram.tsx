import React from "react";
import Link from "next/link";

const COMPARISON_ROWS = [
  {
    feature: "Code expiry",
    here: "Never — data lives directly in the QR",
    typical: "Breaks when 14-day trial or plan ends",
  },
  {
    feature: "Account & ads",
    here: "No sign-up, no email gate, no ads",
    typical: "Forced login before download",
  },
  {
    feature: "Data privacy",
    here: "100% in-browser — zero server uploads",
    typical: "Payloads & every scan logged on their server",
  },
  {
    feature: "Print formats",
    here: "Free SVG, 300/600 DPI PNG, PDF + crop marks",
    typical: "Vector & high-res locked behind paywall",
  },
  {
    feature: "Scan limits",
    here: "Unlimited scans forever",
    typical: "Capped on free tiers",
  },
  {
    feature: "Offline & verification",
    here: "Works offline + built-in scan health check",
    typical: "Requires cloud server connection",
  },
];

export const ArchitectureDiagram: React.FC = () => {
  return (
    <section
      aria-labelledby="static-vs-dynamic-heading"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border flex flex-col gap-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
            Static vs. Dynamic
          </span>
          <h2
            id="static-vs-dynamic-heading"
            className="text-xl sm:text-2xl font-bold tracking-tight text-fg"
          >
            Why codes made here never expire
          </h2>
          <p className="text-sm text-muted max-w-2xl">
            Many &ldquo;free&rdquo; QR sites wrap your link in their own
            redirect URL so they can gate scans later. Every code generated here
            is static—encoded locally in your browser with no middleman.
          </p>
        </div>

        <Link
          href="/how-it-works"
          className="text-xs font-semibold text-fg hover:underline underline-offset-2 shrink-0"
        >
          Verify with DevTools test →
        </Link>
      </div>

      {/* Minimal Architectural Flow Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* GenerateAQRCode Flow */}
        <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-fg/25 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-fg">
              GenerateAQRCode (Static &amp; Local)
            </span>
            <span className="px-2 py-0.5 rounded-full bg-primary text-primary-fg text-[10px] font-semibold">
              Direct path
            </span>
          </div>

          <div className="grid grid-cols-3 items-center gap-2 py-3 px-2 rounded-xl bg-surface-subtle border border-border-subtle text-center">
            <div className="flex flex-col items-center gap-1">
              <span className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-fg">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
              </span>
              <span className="text-[11px] font-semibold text-fg">
                Static QR
              </span>
              <span className="text-[10px] text-muted">
                Holds real data
              </span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="w-full flex items-center justify-center gap-1 text-fg">
                <span className="h-px flex-1 bg-border" />
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface border border-border text-fg">
                  0 hops
                </span>
                <span className="h-px flex-1 bg-border" />
              </div>
              <span className="text-[10px] text-muted">
                No server in between
              </span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-fg">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-[11px] font-semibold text-fg">
                Your Destination
              </span>
              <span className="text-[10px] text-muted">
                Works forever
              </span>
            </div>
          </div>

          <p className="text-xs text-muted leading-relaxed">
            Phones decode your exact URL, Wi-Fi password, or vCard directly from
            the squares. Even if our website went offline tomorrow, your printed
            codes keep working.
          </p>
        </div>

        {/* Typical Dynamic Generator Flow */}
        <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-muted">
              Typical &ldquo;Free&rdquo; QR Sites (Dynamic)
            </span>
            <span className="px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-[10px] font-medium text-muted">
              Vendor middleman
            </span>
          </div>

          <div className="grid grid-cols-3 items-center gap-2 py-3 px-2 rounded-xl bg-surface-subtle border border-border-subtle text-center opacity-85">
            <div className="flex flex-col items-center gap-1">
              <span className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-muted">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101" />
                </svg>
              </span>
              <span className="text-[11px] font-medium text-muted">
                Short Link QR
              </span>
              <span className="text-[10px] text-subtle">
                Not your URL
              </span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="w-8 h-8 rounded-lg bg-surface border border-dashed border-border flex items-center justify-center text-muted">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
              <span className="text-[11px] font-medium text-muted">
                Their Server
              </span>
              <span className="text-[10px] text-subtle">
                Paywall / tracks
              </span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-muted">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
              </span>
              <span className="text-[11px] font-medium text-muted">
                Broken Print
              </span>
              <span className="text-[10px] text-subtle">
                When trial ends
              </span>
            </div>
          </div>

          <p className="text-xs text-muted leading-relaxed">
            Dynamic codes route every scan through a third-party server. If a
            trial expires or you cancel a subscription, printed menus and
            business cards stop working.
          </p>
        </div>
      </div>

      {/* Minimal Side-by-Side Comparison Table */}
      <div className="rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-surface-subtle border-b border-border text-fg">
                <th className="py-3 px-4 font-semibold w-1/4">What matters</th>
                <th className="py-3 px-4 font-bold w-[37.5%]">
                  GenerateAQRCode
                </th>
                <th className="py-3 px-4 font-semibold text-muted w-[37.5%]">
                  Typical &ldquo;free&rdquo; QR generators
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-3 px-4 font-medium text-fg">
                    {row.feature}
                  </td>
                  <td className="py-3 px-4 text-fg font-medium">
                    <span className="inline-flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-fg font-bold"
                      >
                        ✓
                      </span>
                      <span>{row.here}</span>
                    </span>
                  </td>
                  <td className="py-3 px-4 text-muted">{row.typical}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 bg-surface-subtle border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted">
          <span>
            <strong className="text-fg">Honest trade-off:</strong> Static codes
            can&apos;t be edited after printing. Need flexibility? Point the
            code to a page on your own website you control.
          </span>
          <Link
            href="/guides/static-vs-dynamic-qr-codes"
            className="font-semibold text-fg hover:underline underline-offset-2 shrink-0"
          >
            Read full guide →
          </Link>
        </div>
      </div>
    </section>
  );
};
