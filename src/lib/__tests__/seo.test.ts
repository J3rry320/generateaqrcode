import fs from "fs";
import path from "path";
import { describe, it, expect } from "vitest";
import { landingPages } from "@/content/en/landing-pages";
import { guides } from "@/content/en/guides";
import { homeFaqs } from "@/content/en/home";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildGuidesCollectionJsonLd,
  buildHowToJsonLd,
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildWebApplicationJsonLd,
  canonicalUrl,
  stripInlineMarkdown,
} from "../seo";
import { SITE } from "../site";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

describe("SEO, metadata, and media integrity", () => {
  it("normalizes canonical URLs cleanly", () => {
    expect(canonicalUrl("/")).toBe(SITE.url);
    expect(canonicalUrl("/wifi-qr-code-generator")).toBe(
      `${SITE.url}/wifi-qr-code-generator`
    );
    expect(canonicalUrl("guides")).toBe(`${SITE.url}/guides`);
  });

  it("strips inline markdown links, bold, code backticks, and italics for JSON-LD answers", () => {
    expect(
      stripInlineMarkdown(
        "Use **SVG** (`.svg`), *italic*, or read [our guide](/guides/qr-code-size-for-print)."
      )
    ).toBe("Use SVG (.svg), italic, or read our guide.");
  });

  it("builds complete Open Graph and Twitter metadata with 1200x630 images", () => {
    const meta = buildPageMetadata({
      title: "Wi-Fi QR Code Generator",
      description: "Create a free static Wi-Fi QR code in your browser.",
      path: "/wifi-qr-code-generator",
      ogImage: "/og/wifi-qr-code-generator.png",
    });

    expect(meta.alternates?.canonical).toBe(
      `${SITE.url}/wifi-qr-code-generator`
    );
    expect(meta.openGraph?.url).toBe(`${SITE.url}/wifi-qr-code-generator`);
    const ogImages = meta.openGraph?.images;
    expect(Array.isArray(ogImages)).toBe(true);
    if (Array.isArray(ogImages)) {
      const first = ogImages[0] as { url: string; width: number; height: number };
      expect(first.url).toBe(`${SITE.url}/og/wifi-qr-code-generator.png`);
      expect(first.width).toBe(1200);
      expect(first.height).toBe(630);
    }
    const twitter = meta.twitter as { card?: string };
    expect(twitter?.card).toBe("summary_large_image");
  });

  it("marks private utility pages as noIndex when requested", () => {
    const meta = buildPageMetadata({
      title: "Saved & Recent QR Codes",
      description: "Local browser history.",
      path: "/saved",
      noIndex: true,
    });
    expect(meta.robots).toEqual({ index: false, follow: true });
  });

  it("has generated Open Graph PNG assets for all static routes, landing pages, and guides", () => {
    const expectedFiles = [
      "og/home.png",
      "og/guides.png",
      "og/how-it-works.png",
      "og/about.png",
      "og/privacy.png",
      "og/terms.png",
      ...landingPages.map((p) => `og/${p.slug}.png`),
      ...guides.map((g) => `og/guides/${g.slug}.png`),
    ];

    for (const rel of expectedFiles) {
      const fullPath = path.join(PUBLIC_DIR, rel);
      expect(fs.existsSync(fullPath), `Missing OG asset: ${rel}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(5000);
    }
  });

  it("has valid raster brand icons referenced by SITE", () => {
    for (const asset of [SITE.logoPath, SITE.iconPath, SITE.icon512Path, SITE.creator.logoPath]) {
      const fullPath = path.join(PUBLIC_DIR, asset.replace(/^\//, ""));
      expect(fs.existsSync(fullPath), `Missing brand asset: ${asset}`).toBe(true);
      expect(asset.endsWith(".png")).toBe(true);
    }
  });

  it("has unique titles without brand suffix duplication across landing pages and guides", () => {
    const allTitles = [
      ...landingPages.map((p) => p.title),
      ...guides.map((g) => g.title),
    ];
    expect(new Set(allTitles).size).toBe(allTitles.length);
    for (const title of allTitles) {
      expect(title).not.toContain("GenerateAQRCode");
      expect(title.length).toBeLessThanOrEqual(65);
    }
  });

  it("has valid cross-links across all landing pages and guides", () => {
    const landingSlugs = new Set(landingPages.map((p) => p.slug));
    const guideSlugs = new Set(guides.map((g) => g.slug));

    for (const page of landingPages) {
      for (const slug of page.relatedGuides) {
        expect(
          guideSlugs.has(slug),
          `Landing page "${page.slug}" references unknown guide "${slug}"`
        ).toBe(true);
      }
    }

    for (const guide of guides) {
      for (const slug of guide.relatedTools) {
        expect(
          landingSlugs.has(slug),
          `Guide "${guide.slug}" references unknown tool "${slug}"`
        ).toBe(true);
      }
      for (const slug of guide.relatedGuides ?? []) {
        expect(
          guideSlugs.has(slug),
          `Guide "${guide.slug}" references unknown related guide "${slug}"`
        ).toBe(true);
        expect(slug).not.toBe(guide.slug);
      }
    }
  });

  it("builds valid Schema.org JSON-LD payloads with raster logos and images", () => {
    const asObj = (v: unknown) => v as Record<string, unknown>;

    const org = asObj(buildOrganizationJsonLd());
    expect(org["@type"]).toBe("Organization");

    const webApp = asObj(buildWebApplicationJsonLd());
    expect(webApp["@type"]).toBe("WebApplication");
    expect(webApp.image).toBe(`${SITE.url}/og/home.png`);

    const faq = asObj(buildFaqJsonLd(homeFaqs));
    expect(faq["@type"]).toBe("FAQPage");
    expect(Array.isArray(faq.mainEntity)).toBe(true);
    expect((faq.mainEntity as unknown[]).length).toBe(homeFaqs.length);

    const howTo = asObj(
      buildHowToJsonLd(
        "Create a URL QR code",
        landingPages[0].lede,
        landingPages[0].steps
      )
    );
    expect(howTo["@type"]).toBe("HowTo");
    expect((howTo.step as unknown[]).length).toBe(landingPages[0].steps.length);

    const article = asObj(buildArticleJsonLd(guides[0]));
    expect(article["@type"]).toBe("Article");
    expect(article.datePublished).toBe(guides[0].published);
    expect(article.dateModified).toBe(guides[0].updated);
    expect(article.image).toEqual([
      `${SITE.url}/og/guides/${guides[0].slug}.png`,
    ]);

    const crumbs = asObj(
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Guides", path: "/guides" },
      ])
    );
    expect(crumbs["@type"]).toBe("BreadcrumbList");

    const collection = asObj(buildGuidesCollectionJsonLd(guides));
    expect(collection["@type"]).toBe("CollectionPage");

    // Ensure no raw markdown tokens leak into FAQPage or HowTo JSON-LD across all pages
    const allFaqs = [
      ...homeFaqs,
      ...landingPages.flatMap((p) => p.faqs),
    ];
    const faqJson = JSON.stringify(buildFaqJsonLd(allFaqs));
    expect(faqJson).not.toMatch(/`[^`]+`/);
    expect(faqJson).not.toMatch(/\*\*[^*]+\*\*/);
    expect(faqJson).not.toMatch(/\[[^\]]+\]\([^)]+\)/);
  });
});
