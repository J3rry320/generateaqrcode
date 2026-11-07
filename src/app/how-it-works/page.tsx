import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works & Technical Privacy Proof | GenerateAQRCode",
  description:
    "Verify how GenerateAQRCode works 100% in your browser. DevTools network test, offline airplane mode test, and our strict Content Security Policy.",
  alternates: {
    canonical: "https://generateaqrcode.online/how-it-works",
  },
};

export default function HowItWorksPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-2 mb-2">
          <Link href="/" className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-neutral-800 dark:text-neutral-200 font-medium">How It Works</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#141414] dark:text-[#f7f7f6] leading-tight">
          How It Works &amp; Technical Privacy Proof
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Don&apos;t just take our word for it. Here is how you can technically prove that your data never leaves your device.
        </p>
      </div>

      {/* 2 Verification Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#141414] text-[#fafaf9] dark:bg-[#f7f7f6] dark:text-[#121212] flex items-center justify-center font-bold text-sm">
            01
          </div>
          <h2 className="text-lg font-bold text-[#141414] dark:text-[#f7f7f6]">
            The DevTools Network Test
          </h2>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Open your browser Developer Tools (<kbd className="px-1.5 py-0.5 rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-[#202020] font-mono text-[11px]">F12</kbd> or right-click &gt; <strong>Inspect</strong>). Switch to the <strong>Network</strong> tab and filter by <strong>Fetch/XHR</strong>.
          </p>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Type a Wi-Fi password or paste a link. Customize colors and upload a logo. <strong>Observe the network log: exactly 0 requests are transmitted.</strong> Everything is computed in local RAM.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#141414] text-[#fafaf9] dark:bg-[#f7f7f6] dark:text-[#121212] flex items-center justify-center font-bold text-sm">
            02
          </div>
          <h2 className="text-lg font-bold text-[#141414] dark:text-[#f7f7f6]">
            The Airplane Mode Offline Test
          </h2>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Load this page once. Now disconnect your internet: turn off Wi-Fi or switch your phone to <strong>Airplane Mode</strong>.
          </p>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Generate any QR code, download SVG/PNG files, and run the scannability verification check. <strong>It still works seamlessly without internet access</strong> because our progressive service worker caches the client bundle locally.
          </p>
        </div>
      </div>

      {/* Architecture Deep Dive */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
          Under the Hood: Pure Static Architecture
        </h2>
        <div className="flex flex-col gap-4 text-neutral-800 dark:text-neutral-200 text-sm leading-relaxed">
          <p>
            GenerateAQRCode is compiled using Next.js with <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-[#202020] text-xs font-mono">output: &apos;export&apos;</code>.
            This means <strong>there is no Node.js backend server running in production</strong>. The application is a static folder of HTML, CSS, WebAssembly, and JavaScript files hosted on Netlify&apos;s edge CDN.
          </p>
          <p>
            When you type a destination URL, create a contact card, or enter a Wi-Fi password:
          </p>
          <ol className="list-decimal list-inside space-y-2 pl-2">
            <li>A pure TypeScript encoder executes the standard ISO/IEC 18004 Reed-Solomon math directly inside your browser tab to produce a boolean matrix.</li>
            <li>A vector scene builder converts matrix coordinates into SVG path geometry strings with quiet zone padding and frame bands.</li>
            <li>Exporting to PNG or WebP uses the browser&apos;s native <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-[#202020] text-xs font-mono">Path2D</code> and <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-[#202020] text-xs font-mono">OffscreenCanvas</code> API.</li>
            <li>High-DPI exports inject standard binary <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-[#202020] text-xs font-mono">pHYs</code> chunks into the PNG byte buffer so that print shops can read exact centimeter dimensions.</li>
          </ol>
        </div>
      </section>

      {/* Content Security Policy Proof */}
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
          Strict Content-Security-Policy (CSP)
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          To ensure that no dependency can ever transmit data to an external server in the future, our Netlify headers enforce a strict Content Security Policy:
        </p>
        <pre className="p-4 rounded-2xl bg-[#141414] text-[#f7f7f6] text-xs font-mono overflow-x-auto border border-neutral-800 leading-relaxed">
{`default-src 'self';
connect-src 'self';
img-src 'self' data: blob:;
form-action 'none';
frame-ancestors 'none';
object-src 'none';
base-uri 'none';`}
        </pre>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Because <code className="font-mono">connect-src</code> and <code className="font-mono">form-action</code> strictly restrict network connections to <code className="font-mono">&apos;self&apos;</code>, modern web browsers will actively block any attempted outbound network request to an external third-party server.
        </p>
      </section>

      {/* Open Source Audit */}
      <section className="p-8 rounded-3xl bg-neutral-100 dark:bg-[#1a1a1a] border border-neutral-200 dark:border-neutral-800 flex flex-col gap-4">
        <h2 className="text-xl font-bold text-[#141414] dark:text-[#f7f7f6]">
          Inspect and Audit the Source Code
        </h2>
        <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
          The complete source code for GenerateAQRCode is public and MIT licensed on GitHub. Anyone can read the encoder, run our automated tests, or deploy their own copy.
        </p>
        <div>
          <a
            href="https://github.com/J3rry320/generateaqrcode.git"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141414] text-[#fafaf9] dark:bg-[#f7f7f6] dark:text-[#121212] font-semibold text-xs hover:bg-[#282828] dark:hover:bg-[#e5e5e3] transition-colors shadow-sm"
          >
            <span>View Source on GitHub</span>
            <span>→</span>
          </a>
        </div>
      </section>
    </div>
  );
}
