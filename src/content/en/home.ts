import type { Faq } from "../types";

export const homeFaqs: Faq[] = [
  {
    q: "Is this free QR code generator actually free without hidden paywalls?",
    a: "Yes. Unlike generators that advertise free codes and then gate downloads behind sign-up or kill your link after a 14-day trial, every format, logo option, and vector export here is genuinely free without accounts, watermarks, trackers, or ads. Maintained as a public tool by [Code Media Labs](https://codemedialabs.in).",
  },
  {
    q: "Do QR codes made here have an expiration date?",
    a: "No—there is **no expiration** and no scan limit. Every code made here is static, so your data lives directly inside the pattern rather than on a subscription redirect server. A code only stops being useful if the destination itself changes, such as a website going offline or a Wi-Fi password changing. Read [Do QR codes expire?](/guides/do-qr-codes-expire).",
  },
  {
    q: "What is the difference between a static and dynamic QR code?",
    a: "A **static QR code** stores your real link, Wi-Fi login, or contact card directly inside the squares—so it never expires and never tracks scans. A **dynamic QR code** stores a provider's short link that redirects through their server, which lets you edit it later but usually requires a paid subscription. See our [static vs. dynamic QR code guide](/guides/static-vs-dynamic-qr-codes).",
  },
  {
    q: "Can I use this QR code generator for business or commercial use?",
    a: "Yes. All generated codes are free for commercial print, packaging, restaurant menus, business cards, storefronts, and client work—with zero watermarks or attribution required. Explore our [QR code generator for business](/qr-code-generator-for-business).",
  },
  {
    q: "Can I make a QR code with a logo for free?",
    a: "Yes. Upload a PNG, JPG, SVG, or WebP logo and adjust its size, spacing, and backing plate right in your browser. Adding a logo automatically enables Maximum (Level H) error correction so the code still scans reliably. Try the [QR code generator with logo](/qr-code-with-logo).",
  },
  {
    q: "Can I download free SVG and print-ready QR codes?",
    a: "Yes. Export crisp vector **SVG** files for Figma, Illustrator, and web with our [free SVG QR code generator](/svg-qr-code-generator), or use the [QR code generator for print](/print-qr-code-generator) for 300/600 DPI PNGs and vector PDFs with exact physical sizing and printer crop marks.",
  },
  {
    q: "Is my data uploaded anywhere?",
    a: "No. Everything runs 100% in your browser. Your links, Wi-Fi passwords, contact details, and logos never leave your device, and we use zero analytics scripts or cookies. Verify it on our [how it works](/how-it-works) and [privacy](/privacy) pages.",
  },
  {
    q: "Can I run GenerateAQRCode completely offline?",
    a: "Yes. Once the page loads, your browser caches the static app locally. Disconnect Wi-Fi or turn on Airplane Mode and you can still create, verify, and download SVG, PNG, and PDF QR codes completely offline.",
  },
];
