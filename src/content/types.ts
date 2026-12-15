/**
 * Content schema for all SEO landing pages and guides.
 * Copy lives in `src/content/en/*` so the agency can edit text without touching UI code.
 *
 * Inline text in `string` fields supports a tiny markdown subset (rendered by `<RichText>`):
 *   **bold**   and   [link text](/internal-path-or-https-url)
 */

export type QrType =
  | "url"
  | "text"
  | "email"
  | "phone"
  | "sms"
  | "wifi"
  | "vcard"
  | "whatsapp"
  | "event";

export type CustomizePanel = "colors" | "frame" | "logo" | "shape" | "advanced";

export interface Faq {
  q: string;
  /** Plain answer; may use the inline markdown subset. */
  a: string;
}

export interface ContentSection {
  heading: string;
  /** Paragraphs. */
  body: string[];
  /** Optional bullet list rendered after the paragraphs. */
  list?: string[];
}

export interface HowToStep {
  name: string;
  text: string;
}

/** Style tweaks a feature page can preload into the generator. */
export interface StylePreset {
  moduleShape?: "square" | "rounded" | "dots";
  eyeShape?: "square" | "rounded";
  fg?: string;
  bg?: string;
  frameBottom?: string;
  frameTop?: string;
}

export interface LandingPage {
  slug: string;
  kind: "type" | "feature";
  /** QR type the generator opens with. */
  type: QrType;
  /** Customize panel to expand on load (feature pages). */
  openPanel?: CustomizePanel;
  /** Optional explicit initial generator mode override. */
  defaultLevel?: "simple" | "customize" | "studio";
  preset?: StylePreset;
  /** Short label for nav / cards, e.g. "Wi-Fi". */
  navLabel: string;
  /** One-line card blurb used in grids (≤ 90 chars). */
  cardBlurb: string;
  /** <title>, ≤ 60 chars, no brand suffix (template adds it). */
  title: string;
  /** Meta description, 140–155 chars. */
  description: string;
  h1: string;
  /** Optional custom heading for the 3-step HowTo section and JSON-LD. */
  stepsHeading?: string;
  /** 1–2 sentence subtitle under the H1. */
  lede: string;
  keywords: string[];
  steps: HowToStep[];
  sections: ContentSection[];
  tips: string[];
  faqs: Faq[];
  /** Guide slugs to cross-link. */
  relatedGuides: string[];
  /** ISO date (YYYY-MM-DD). */
  updated: string;
}

export type GuideCategory =
  | "fundamentals"
  | "use-cases"
  | "design"
  | "print-export";

export interface GuideMeta {
  slug: string;
  category: GuideCategory;
  title: string;
  description: string;
  h1: string;
  /** Reading time in minutes. */
  minutes: number;
  published: string;
  updated: string;
  /** Landing page slugs to cross-link. */
  relatedTools: string[];
  /** Optional curated guide slugs for the Continue reading strip. */
  relatedGuides?: string[];
}
