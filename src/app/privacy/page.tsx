import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy: Zero Tracking, Zero Stored Data",
  description:
    "Plain-English privacy policy for GenerateAQRCode.online. We collect no personal data, run zero analytics scripts, and store no user content.",
  alternates: {
    canonical: "https://generateaqrcode.online/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-2 mb-2">
          <Link href="/" className="hover:text-[#141414] dark:hover:text-[#f7f7f6] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-neutral-800 dark:text-neutral-200 font-medium">Privacy Policy</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#141414] dark:text-[#f7f7f6]">
          Privacy Policy
        </h1>
        <p className="text-base text-neutral-600 dark:text-neutral-400">
          Last updated: October 5, 2026. Published by CodeMediaLabs.
        </p>
      </div>

      <div className="flex flex-col gap-8 text-neutral-800 dark:text-neutral-200 text-sm leading-relaxed">
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-[#141414] dark:text-[#f7f7f6]">
            Our Core Privacy Principle
          </h2>
          <p>
            GenerateAQRCode was built specifically to eliminate the tracking, dark patterns, and privacy abuses common in the QR code generator industry.
            Our business model is not based on monetizing your personal data or your visitors&apos; scan traffic.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-[#141414] dark:text-[#f7f7f6]">
            What Information We Collect: Nothing
          </h2>
          <p>
            When you use GenerateAQRCode to create a QR code:
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>We do not collect or record your destination URL, plain text, Wi-Fi passwords, contact vCards, phone numbers, email addresses, or calendar invites.</li>
            <li>We do not upload or store any logos or images you choose to insert.</li>
            <li>We do not record the number of times your generated QR codes are scanned.</li>
            <li>We do not require user accounts, email registration, phone numbers, or credit cards.</li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-[#141414] dark:text-[#f7f7f6]">
            Client-Side Browser Execution
          </h2>
          <p>
            All QR code generation, styling, image rendering, and scan testing occur entirely inside your web browser using JavaScript.
            Data never leaves your local computer or phone.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-[#141414] dark:text-[#f7f7f6]">
            Local Storage (Opt-In Only)
          </h2>
          <p>
            By default, we write nothing to your browser&apos;s local storage.
            If you check the box titled <em>&ldquo;Remember my design on this device&rdquo;</em>, your chosen visual preferences (colors, module shape, border thickness) are saved in your browser&apos;s local memory so they remain available on your next visit.
            <strong>Your content (URLs, passwords, contact info) is never saved to local storage.</strong>
            You can clear this anytime by unchecking the box or clearing your browser cache.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-[#141414] dark:text-[#f7f7f6]">
            Third-Party Analytics &amp; Cookies
          </h2>
          <p>
            We do not use Google Analytics, Meta Pixel, tracking beacons, advertising networks, or third-party cookies on GenerateAQRCode.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-[#141414] dark:text-[#f7f7f6]">
            Host-Level Aggregate Logs
          </h2>
          <p>
            Our static site is hosted on Netlify&apos;s global Content Delivery Network (CDN).
            Like all web servers, Netlify automatically logs standard web server requests (such as the IP address requesting <code className="font-mono text-xs">/index.html</code>, browser User-Agent, and timestamp) solely for DDoS mitigation, security auditing, and server reliability. These logs are maintained by Netlify in accordance with their privacy standards and are never linked to any QR code content.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-[#141414] dark:text-[#f7f7f6]">
            Contact Us
          </h2>
          <p>
            If you have questions regarding this privacy policy or our open-source implementation, please reach out to:
          </p>
          <p className="font-semibold text-[#141414] dark:text-[#f7f7f6]">
            CodeMediaLabs<br />
            Email: <a href="mailto:hello@codemedialabs.in" className="underline hover:opacity-80">hello@codemedialabs.in</a><br />
            Website: <a href="https://codemedialabs.in" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">https://codemedialabs.in</a>
          </p>
        </section>
      </div>
    </div>
  );
}
