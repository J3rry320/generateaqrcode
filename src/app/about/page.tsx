import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us: Built for the Betterment of Users | CodeMediaLabs",
  description:
    "Learn about GenerateAQRCode.online and CodeMediaLabs. Why we built a completely free, ad-free, 100% private QR code generator for the open web.",
  alternates: {
    canonical: "https://generateaqrcode.online/about",
  },
};

export default function AboutPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-2 mb-2">
          <Link href="/" className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-neutral-800 dark:text-neutral-200 font-medium">About</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#141414] dark:text-[#f7f7f6] leading-tight">
          Built for the Betterment of Users
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Why we built an open, ad-free, completely private QR code generator for everyone.
        </p>
      </div>

      {/* Story */}
      <div className="flex flex-col gap-8 text-neutral-800 dark:text-neutral-200 text-base leading-relaxed">
        <section className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold text-[#141414] dark:text-[#f7f7f6]">
            The Problem with the Modern QR Code Web
          </h2>
          <p>
            Generating a QR code should be as simple and unencumbered as calculating 2 + 2.
            A QR code is simply a matrix barcode invented in 1994, standardized under open international specifications.
          </p>
          <p>
            Yet if you search for a &ldquo;free QR code generator&rdquo; today, you will encounter bloated websites packed with banner ads, forced registration modals, and predatory &ldquo;dynamic&rdquo; redirects that quietly deactivate your printed codes after 14 days unless you pay a monthly subscription.
          </p>
          <p>
            Small businesses, wedding couples, event planners, and teachers have repeatedly had their flyers, menus, and invitations ruined by these deceptive dark patterns.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold text-[#141414] dark:text-[#f7f7f6]">
            Our Solution: Simple, Respectful, and Free
          </h2>
          <p>
            We built <strong>GenerateAQRCode.online</strong> with a singular mission: to provide a beautifully engineered tool that does a simple job exceptionally well, with no ads, no trackers, and no paywalls.
          </p>
          <ul className="list-disc list-inside space-y-2 pl-2 text-sm">
            <li><strong>Zero Server Storage:</strong> Your Wi-Fi passwords, contact cards, and URLs never touch our servers.</li>
            <li><strong>Permanent Static Codes:</strong> Everything is encoded directly into the pattern. Your codes will work for decades.</li>
            <li><strong>Print-Shop Precision:</strong> Vector SVGs, PDFs with crop marks, and 300/600 DPI PNGs with embedded physical size metadata.</li>
            <li><strong>Free for Commercial Use:</strong> No licensing fees, no watermarks, and no restrictions.</li>
          </ul>
        </section>

        {/* Agency Spotlight */}
        <section className="p-8 rounded-3xl bg-neutral-100/70 dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 my-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-12 relative overflow-hidden shrink-0 flex items-center justify-center">
              <Image
                src="/brand/codemedialabs-logo.svg"
                alt="CodeMediaLabs"
                width={140}
                height={35}
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="text-base font-bold text-[#141414] dark:text-[#f7f7f6]">
                Created by CodeMediaLabs
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                A digital studio engineering high-performance software, websites, and interfaces.
              </p>
            </div>
          </div>
          <a
            href="https://codemedialabs.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#141414] text-[#fafaf9] dark:bg-[#f7f7f6] dark:text-[#121212] font-semibold text-xs hover:bg-[#282828] dark:hover:bg-[#e5e5e3] transition-colors shadow-sm shrink-0"
          >
            <span>Visit codemedialabs.in</span>
            <span>→</span>
          </a>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold text-[#141414] dark:text-[#f7f7f6]">
            Open Source &amp; Verifiable
          </h2>
          <p>
            GenerateAQRCode is published under the permissive MIT license.
            You can inspect every line of code, run the unit test suite, or contribute improvements directly on{" "}
            <a
              href="https://github.com/J3rry320/generateaqrcode.git"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#141414] dark:text-[#f7f7f6] font-semibold underline underline-offset-2 hover:opacity-80"
            >
              GitHub
            </a>.
          </p>
          <p>
            Have feedback, questions, or ideas? We would love to hear from you at{" "}
            <a href="mailto:hello@codemedialabs.in" className="text-[#141414] dark:text-[#f7f7f6] font-semibold underline underline-offset-2 hover:opacity-80">
              hello@codemedialabs.in
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
