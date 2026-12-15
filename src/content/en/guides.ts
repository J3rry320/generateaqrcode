import type { GuideCategory, GuideMeta } from "../types";

export interface GuideCategoryInfo {
  id: GuideCategory;
  label: string;
  description: string;
}

export const GUIDE_CATEGORIES: GuideCategoryInfo[] = [
  {
    id: "fundamentals",
    label: "Fundamentals",
    description:
      "How QR codes work, static vs. dynamic differences, expiration, scanning, privacy, and security.",
  },
  {
    id: "use-cases",
    label: "Business & Use Cases",
    description:
      "Practical playbooks for business collateral, menus, Wi-Fi signs, WhatsApp chats, vCards, and events.",
  },
  {
    id: "design",
    label: "Design & Customization",
    description:
      "Center logos, brand colors, WCAG contrast, module shapes, corner eyes, and call-to-action frames.",
  },
  {
    id: "print-export",
    label: "Print & Export",
    description:
      "Physical print sizes, the 10:1 distance rule, SVG vs. PNG vs. PDF formats, 300/600 DPI, and crop marks.",
  },
];

export const GUIDE_CATEGORY_LABELS: Record<GuideCategory, string> = {
  fundamentals: "Fundamentals",
  "use-cases": "Business & Use Cases",
  design: "Design & Customization",
  "print-export": "Print & Export",
};

export const guides: GuideMeta[] = [
  {
    slug: "static-vs-dynamic-qr-codes",
    category: "fundamentals",
    title: "Static vs Dynamic QR Codes: Which Should You Use?",
    description:
      "Static QR codes hold your data directly. Dynamic ones route every scan through a company's server. Learn the trade-offs, costs, and which one you need.",
    h1: "Static vs dynamic QR codes: what's the difference?",
    minutes: 6,
    published: "2026-10-05",
    updated: "2026-12-13",
    relatedTools: [
      "url-qr-code-generator",
      "qr-code-generator-for-business",
      "print-qr-code-generator",
    ],
    relatedGuides: [
      "do-qr-codes-expire",
      "qr-codes-for-business",
      "client-side-qr-code-privacy",
    ],
  },
  {
    slug: "do-qr-codes-expire",
    category: "fundamentals",
    title: "Do QR Codes Expire? How to Make Codes With No Expiration",
    description:
      "A static QR code has no expiration date. Learn what actually breaks QR codes—lapsed trials, dead links, worn print—and how to make permanent codes.",
    h1: "Do QR codes expire?",
    minutes: 5,
    published: "2026-10-05",
    updated: "2026-12-13",
    relatedTools: [
      "url-qr-code-generator",
      "qr-code-generator-for-business",
      "wifi-qr-code-generator",
    ],
    relatedGuides: [
      "static-vs-dynamic-qr-codes",
      "qr-codes-for-business",
      "qr-code-size-for-print",
    ],
  },
  {
    slug: "qr-codes-for-business",
    category: "use-cases",
    title: "QR Codes for Business: Permanent Menus, Print & Teams",
    description:
      "Deploy permanent, watermark-free QR codes across menus, packaging, business cards, guest Wi-Fi, and WhatsApp—without monthly subscriptions or expiration.",
    h1: "QR codes for business: permanent setup, branding, and print",
    minutes: 5,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "qr-code-generator-for-business",
      "qr-code-with-logo",
      "print-qr-code-generator",
    ],
    relatedGuides: [
      "static-vs-dynamic-qr-codes",
      "qr-code-for-restaurant-menus",
      "whatsapp-qr-code-for-business",
    ],
  },
  {
    slug: "qr-code-size-for-print",
    category: "print-export",
    title: "QR Code Size for Print: Business Cards to Billboards",
    description:
      "How big should a printed QR code be? Recommended sizes for cards, flyers, posters and signs, the 10:1 distance rule, module size, DPI, and file formats.",
    h1: "What size should a printed QR code be?",
    minutes: 6,
    published: "2026-10-05",
    updated: "2026-10-05",
    relatedTools: [
      "print-qr-code-generator",
      "svg-qr-code-generator",
      "qr-code-with-text",
    ],
    relatedGuides: [
      "print-ready-qr-code-pdf-crop-marks",
      "svg-vs-png-for-qr-codes",
      "qr-code-error-correction-explained",
    ],
  },
  {
    slug: "qr-code-error-correction-explained",
    category: "fundamentals",
    title: "QR Code Error Correction Levels L, M, Q, H Explained",
    description:
      "What QR error correction levels L, M, Q and H mean, how much damage each can survive, how they affect density, and which level to pick for logos and print.",
    h1: "QR code error correction, explained simply",
    minutes: 5,
    published: "2026-10-05",
    updated: "2026-10-05",
    relatedTools: [
      "qr-code-with-logo",
      "custom-qr-code-generator",
      "print-qr-code-generator",
    ],
    relatedGuides: [
      "qr-code-with-logo-best-practices",
      "qr-code-size-for-print",
      "qr-code-design-best-practices",
    ],
  },
  {
    slug: "how-to-share-wifi-with-a-qr-code",
    category: "use-cases",
    title: "How to Share Wi-Fi With a QR Code (iPhone and Android)",
    description:
      "Let guests join your Wi-Fi by scanning a code instead of typing a password. Step-by-step setup, iPhone and Android behaviour, hidden networks, and security tips.",
    h1: "How to share your Wi-Fi with a QR code",
    minutes: 6,
    published: "2026-10-05",
    updated: "2026-10-05",
    relatedTools: [
      "wifi-qr-code-generator",
      "qr-code-with-text",
      "print-qr-code-generator",
    ],
    relatedGuides: [
      "client-side-qr-code-privacy",
      "qr-code-size-for-print",
      "how-to-scan-a-qr-code",
    ],
  },
  {
    slug: "how-to-scan-a-qr-code",
    category: "fundamentals",
    title: "How to Scan a QR Code on iPhone, Android and Laptop",
    description:
      "Scan QR codes with your iPhone camera, Android camera, Google Lens, Samsung phones, or a laptop. Plus quick fixes when a code just won't scan.",
    h1: "How to scan a QR code on any device",
    minutes: 6,
    published: "2026-10-05",
    updated: "2026-10-05",
    relatedTools: [
      "url-qr-code-generator",
      "wifi-qr-code-generator",
      "whatsapp-qr-code-generator",
    ],
    relatedGuides: [
      "are-qr-codes-safe",
      "qr-code-contrast-and-scannability",
      "how-to-share-wifi-with-a-qr-code",
    ],
  },
  {
    slug: "are-qr-codes-safe",
    category: "fundamentals",
    title: "Are QR Codes Safe? How to Spot QR Scams (Quishing)",
    description:
      "QR codes are just data, but they can point somewhere harmful. Learn how QR phishing works, how to check a code before opening it, and how to make trustworthy codes.",
    h1: "Are QR codes safe?",
    minutes: 6,
    published: "2026-10-05",
    updated: "2026-10-05",
    relatedTools: [
      "url-qr-code-generator",
      "qr-code-with-text",
      "wifi-qr-code-generator",
    ],
    relatedGuides: [
      "client-side-qr-code-privacy",
      "static-vs-dynamic-qr-codes",
      "how-to-scan-a-qr-code",
    ],
  },
  {
    slug: "qr-code-design-best-practices",
    category: "design",
    title: "QR Code Design Best Practices: Colors, Logos and Frames",
    description:
      "Design QR codes that look good and still scan: contrast, quiet zone, logo size, rounded modules, frames with a call to action, testing, and print materials.",
    h1: "QR code design best practices",
    minutes: 6,
    published: "2026-10-05",
    updated: "2026-10-05",
    relatedTools: [
      "custom-qr-code-generator",
      "qr-code-with-logo",
      "qr-code-with-text",
    ],
    relatedGuides: [
      "qr-code-with-logo-best-practices",
      "qr-code-contrast-and-scannability",
      "qr-code-shapes-dots-and-corner-eyes",
    ],
  },
  {
    slug: "how-to-create-a-vcard-qr-code",
    category: "use-cases",
    title: "How to Create a Digital Business Card QR Code (vCard Guide)",
    description:
      "Turn your contact details into a one-scan digital business card. Learn which vCard fields to include, minimum print sizes, and offline saving on iPhone and Android.",
    h1: "How to create a digital business card QR code",
    minutes: 4,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "vcard-qr-code-generator",
      "qr-code-with-logo",
      "print-qr-code-generator",
    ],
    relatedGuides: [
      "qr-codes-for-business",
      "qr-code-size-for-print",
      "qr-code-with-logo-best-practices",
    ],
  },
  {
    slug: "qr-code-for-restaurant-menus",
    category: "use-cases",
    title: "QR Code for Restaurant Menus: Setup, Table Tents & Print Tips",
    description:
      "Make permanent restaurant and cafe menu QR codes that never expire. Learn how to update menus without reprinting, ideal table-tent sizes, and matte print tips.",
    h1: "QR codes for restaurant menus: setup and print tips",
    minutes: 4,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "url-qr-code-generator",
      "qr-code-generator-for-business",
      "print-qr-code-generator",
    ],
    relatedGuides: [
      "qr-codes-for-business",
      "do-qr-codes-expire",
      "qr-code-call-to-action-frames",
    ],
  },
  {
    slug: "whatsapp-qr-code-for-business",
    category: "use-cases",
    title: "WhatsApp QR Code for Business: Support, Orders & Templates",
    description:
      "Let customers start a WhatsApp chat in one scan with a pre-filled greeting. International number formatting, storefront templates, and permanent static links.",
    h1: "How to use a WhatsApp QR code for business",
    minutes: 5,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "whatsapp-qr-code-generator",
      "qr-code-generator-for-business",
      "qr-code-with-text",
    ],
    relatedGuides: [
      "qr-codes-for-business",
      "qr-code-call-to-action-frames",
      "qr-code-size-for-print",
    ],
  },
  {
    slug: "svg-vs-png-for-qr-codes",
    category: "print-export",
    title: "SVG vs PNG vs PDF for QR Codes: Which Format Should You Use?",
    description:
      "Compare free SVG vector, high-DPI PNG, Print PDF, and WebP QR code formats. Know which file to pick for Figma, Illustrator, Canva, websites, and print shops.",
    h1: "SVG vs PNG vs PDF for QR codes: which format to use",
    minutes: 5,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "svg-qr-code-generator",
      "print-qr-code-generator",
      "custom-qr-code-generator",
    ],
    relatedGuides: [
      "print-ready-qr-code-pdf-crop-marks",
      "qr-code-size-for-print",
      "qr-codes-for-business",
    ],
  },
  {
    slug: "client-side-qr-code-privacy",
    category: "fundamentals",
    title: "Private QR Code Generator: Why 100% Client-Side Matters",
    description:
      "Keep Wi-Fi passwords, vCards, and internal URLs off third-party servers. Learn how 100% client-side QR generation works offline with zero uploads or tracking.",
    h1: "Why 100% client-side QR code generation protects your privacy",
    minutes: 4,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "wifi-qr-code-generator",
      "vcard-qr-code-generator",
      "url-qr-code-generator",
    ],
    relatedGuides: [
      "are-qr-codes-safe",
      "static-vs-dynamic-qr-codes",
      "how-to-share-wifi-with-a-qr-code",
    ],
  },
  {
    slug: "qr-code-contrast-and-scannability",
    category: "design",
    title: "QR Code Color Contrast Guide: Fixing Low-Contrast Codes",
    description:
      "Customize QR code colors without breaking scans. Learn WCAG contrast rules, why inverted codes fail, and how to pair Starter Looks with custom corner eye colors.",
    h1: "QR code color contrast: how to customize colors without breaking scans",
    minutes: 4,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "custom-qr-code-generator",
      "qr-code-with-logo",
      "print-qr-code-generator",
    ],
    relatedGuides: [
      "qr-code-design-best-practices",
      "qr-code-shapes-dots-and-corner-eyes",
      "qr-code-size-for-print",
    ],
  },
  {
    slug: "qr-code-for-calendar-events",
    category: "use-cases",
    title: "How to Create a Calendar Event QR Code (iPhone & Google)",
    description:
      "Turn printed invites, flyers, and open-house signs into one-tap calendar saves. Learn what VEVENT fields to include, print sizes, and offline compatibility.",
    h1: "How to create a calendar event QR code for invites and flyers",
    minutes: 4,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "calendar-event-qr-code-generator",
      "qr-code-with-text",
      "print-qr-code-generator",
    ],
    relatedGuides: [
      "qr-code-size-for-print",
      "qr-code-call-to-action-frames",
      "qr-codes-for-business",
    ],
  },
  {
    slug: "qr-code-with-logo-best-practices",
    category: "design",
    title: "QR Code With Logo: Sizing, Padding & Level H Guide",
    description:
      "Add your brand logo to a QR code cleanly using Error Correction Level H, safe 15%–22% size ratios, center padding, backing plates, and vector SVG export.",
    h1: "How to add a logo to a QR code cleanly (and keep it scannable)",
    minutes: 5,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "qr-code-with-logo",
      "custom-qr-code-generator",
      "svg-qr-code-generator",
    ],
    relatedGuides: [
      "qr-code-error-correction-explained",
      "qr-code-design-best-practices",
      "svg-vs-png-for-qr-codes",
    ],
  },
  {
    slug: "qr-code-call-to-action-frames",
    category: "design",
    title: "QR Code Frames & Call-to-Action Labels That Boost Scans",
    description:
      "Write short call-to-action labels that lift QR scan rates and place top, bottom, left, or right frames cleanly outside the quiet zone.",
    h1: "QR code frames: writing calls to action that actually get scanned",
    minutes: 4,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "qr-code-with-text",
      "print-qr-code-generator",
      "url-qr-code-generator",
    ],
    relatedGuides: [
      "qr-code-design-best-practices",
      "qr-code-for-restaurant-menus",
      "whatsapp-qr-code-for-business",
    ],
  },
  {
    slug: "email-sms-and-phone-qr-codes",
    category: "use-cases",
    title: "Email, SMS & Phone QR Codes: Support & Signage Guide",
    description:
      "When to use mailto Email, SMSTO SMS, and tel Phone QR codes for warranty stickers, curbside pickup, and signage—with zero server redirects.",
    h1: "Email, SMS, and phone QR codes: when to use each",
    minutes: 4,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "email-qr-code-generator",
      "sms-qr-code-generator",
      "phone-qr-code-generator",
    ],
    relatedGuides: [
      "qr-codes-for-business",
      "whatsapp-qr-code-for-business",
      "do-qr-codes-expire",
    ],
  },
  {
    slug: "qr-code-shapes-dots-and-corner-eyes",
    category: "design",
    title: "Custom QR Code Shapes: Dots, Diamonds, Leaves & Eyes",
    description:
      "Style QR codes with Square, Rounded, Dots, Diamond, and Leaf modules plus matching corner finder eyes and brand accent colors while staying scannable.",
    h1: "Custom QR code shapes: styling modules and corner eyes safely",
    minutes: 4,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "custom-qr-code-generator",
      "qr-code-with-logo",
      "svg-qr-code-generator",
    ],
    relatedGuides: [
      "qr-code-design-best-practices",
      "qr-code-contrast-and-scannability",
      "qr-code-with-logo-best-practices",
    ],
  },
  {
    slug: "print-ready-qr-code-pdf-crop-marks",
    category: "print-export",
    title: "Print-Ready QR Codes: Physical Sizing, DPI & Crop Marks",
    description:
      "Export print-ready QR codes with exact cm/inch sizing, 300/600 DPI PNGs, or Vector PDFs with printer crop marks, matte stock tips, and press-check steps.",
    h1: "Exporting print-ready QR codes: DPI, physical cm/in, and PDF crop marks",
    minutes: 5,
    published: "2026-12-13",
    updated: "2026-12-13",
    relatedTools: [
      "print-qr-code-generator",
      "svg-qr-code-generator",
      "qr-code-with-text",
    ],
    relatedGuides: [
      "qr-code-size-for-print",
      "svg-vs-png-for-qr-codes",
      "qr-codes-for-business",
    ],
  },
];
