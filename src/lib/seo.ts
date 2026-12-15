import type { Metadata } from "next";
import type {
  Article,
  BreadcrumbList,
  CollectionPage,
  FAQPage,
  HowTo,
  Organization,
  WebApplication,
  WebSite,
  WithContext,
} from "schema-dts";
import type { Faq, GuideMeta, HowToStep } from "@/content/types";
import { SITE } from "./site";

export interface PageMetadataInput {
  /** Page title without brand suffix; root layout template appends `| GenerateAQRCode.online`. */
  title: string;
  /** Override root title template when needed (e.g. homepage default title). */
  absoluteTitle?: string;
  description: string;
  /** Path starting with `/` (or `/` for homepage). */
  path: string;
  /** Public path to the 1200x630 OG PNG image, e.g. `/og/home.png`. */
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: "website" | "article";
  keywords?: string[];
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

export function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*([^*\s][^*]*)\*/g, "$1")
    .trim();
}

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return SITE.url;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalized}`;
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  ogImage = SITE.ogDefaultPath,
  ogImageAlt,
  ogType = "website",
  keywords,
  noIndex = false,
  publishedTime,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const url = canonicalUrl(path);
  const fullImageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${SITE.url}${ogImage}`;
  const imageAlt = ogImageAlt ?? `${title} — ${SITE.name}`;
  const socialTitle = absoluteTitle ?? `${title} | ${SITE.name}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: ogType,
      locale: "en_US",
      url,
      siteName: SITE.name,
      title: socialTitle,
      description,
      ...(ogType === "article" && publishedTime ? { publishedTime } : {}),
      ...(ogType === "article" && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [
        {
          url: fullImageUrl,
          alt: imageAlt,
        },
      ],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

const CREATOR_LOGO = {
  "@type": "ImageObject" as const,
  url: `${SITE.url}${SITE.creator.logoPath}`,
  width: { "@type": "QuantitativeValue" as const, value: 1000 },
  height: { "@type": "QuantitativeValue" as const, value: 1000 },
};

export function buildOrganizationJsonLd(): WithContext<Organization> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.creator.name,
    url: SITE.creator.url,
    logo: CREATOR_LOGO,
  };
}

export function buildWebSiteJsonLd(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE.name,
    alternateName: SITE.domain,
    url: SITE.url,
    inLanguage: "en-US",
    description:
      "Free QR code generator without sign-up or expiration. 100% client-side static QR codes with logos, free SVG, and print PDF exports. Built by Code Media Labs.",
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.creator.name,
      url: SITE.creator.url,
    },
  };
}

export function buildWebApplicationJsonLd(): WithContext<WebApplication> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE.name,
    url: SITE.url,
    description:
      "Create permanent static QR codes without sign-up or expiration—for URLs, Wi-Fi, WhatsApp, vCards, and commercial print. 100% client-side in your browser.",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires modern web browser with JavaScript support",
    image: `${SITE.url}${SITE.ogDefaultPath}`,
    screenshot: `${SITE.url}${SITE.ogDefaultPath}`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    isAccessibleForFree: true,
    featureList: [
      "100% client-side QR generation with zero server uploads",
      "URL, Wi-Fi, vCard, WhatsApp, Text, Email, Phone, SMS, and Calendar Event QR codes",
      "Square, Rounded, Dots, Diamond, and Leaf module shapes with Square, Rounded, Circle, and Leaf corner eyes",
      "Custom foreground, background, and corner eye colors with live WCAG contrast checking and Starter looks",
      "Center logo upload with custom spacing, backing plate options, and automatic Reed-Solomon Error Correction Level H",
      "Custom call-to-action text frames on top, bottom, left, and right",
      "Unified export builder for SVG vector, WebP, and 300/600 DPI PNG with physical print sizing",
      "Vector PDF export with optional printer crop marks",
      "In-browser scannability verification before download",
      "Offline support via service worker",
    ],
    creator: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.creator.name,
      url: SITE.creator.url,
    },
  };
}

export interface BreadcrumbTrailItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbTrailItem[]
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildFaqJsonLd(faqs: Faq[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripInlineMarkdown(faq.a),
      },
    })),
  };
}

export function buildHowToJsonLd(
  name: string,
  description: string,
  steps: HowToStep[]
): WithContext<HowTo> {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    totalTime: "PT1M",
    step: steps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.name,
      text: stripInlineMarkdown(step.text),
    })),
  };
}

export function buildArticleJsonLd(guide: GuideMeta): WithContext<Article> {
  const url = canonicalUrl(`/guides/${guide.slug}`);
  const imageUrl = `${SITE.url}/og/guides/${guide.slug}.png`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    url,
    inLanguage: "en-US",
    image: [imageUrl],
    author: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.creator.name,
      url: SITE.creator.url,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.creator.name,
      url: SITE.creator.url,
      logo: CREATOR_LOGO,
    },
    datePublished: guide.published,
    dateModified: guide.updated,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function buildGuidesCollectionJsonLd(
  guides: GuideMeta[]
): WithContext<CollectionPage> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "QR Code Guides & Best Practices",
    description:
      "Plain-English guides on QR code design, print sizing, error correction, static vs dynamic codes, and security.",
    url: canonicalUrl("/guides"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: guides.map((guide, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: canonicalUrl(`/guides/${guide.slug}`),
        name: guide.title,
      })),
    },
  };
}
