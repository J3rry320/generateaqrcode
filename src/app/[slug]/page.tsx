import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { landingPages } from "@/content/en/landing-pages";
import { guides } from "@/content/en/guides";
import { Generator } from "@/components/generator/Generator";
import type { EditorSection } from "@/components/generator/SectionNav";
import type { GeneratorLevel } from "@/components/generator/ModeSwitch";
import { FaqList } from "@/components/content/FaqList";
import { LandingContent } from "@/components/marketing/LandingContent";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

const PANEL_TO_SECTION: Record<string, EditorSection> = {
  colors: "colors",
  frame: "frame",
  logo: "logo",
  shape: "shape",
};

const CUSTOMIZE_PANELS = new Set(["logo", "frame", "colors"]);

function resolveLandingGeneratorConfig(page: (typeof landingPages)[number]): {
  initialSection: EditorSection;
  defaultLevel: GeneratorLevel;
} {
  let initialSection: EditorSection = "content";
  if (page.openPanel && PANEL_TO_SECTION[page.openPanel]) {
    initialSection = PANEL_TO_SECTION[page.openPanel];
  } else if (page.openPanel === "advanced") {
    initialSection =
      page.slug.includes("svg") || page.slug.includes("print")
        ? "export"
        : "reliability";
  }

  const defaultLevel: GeneratorLevel =
    page.defaultLevel ??
    (page.kind === "feature"
      ? page.openPanel && CUSTOMIZE_PANELS.has(page.openPanel)
        ? "customize"
        : "studio"
      : "simple");

  return { initialSection, defaultLevel };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) return {};

  return buildPageMetadata({
    title: page.title,
    description: page.description,
    path: `/${page.slug}`,
    ogImage: `/og/${page.slug}.png`,
    ogImageAlt: `${page.h1} — Free 100% Client-Side Generator`,
    keywords: page.keywords,
  });
}

export default async function LandingRoutePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) {
    notFound();
  }

  const relatedGuideObjects = guides.filter((g) =>
    page.relatedGuides.includes(g.slug)
  );

  const { initialSection, defaultLevel } = resolveLandingGeneratorConfig(page);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: page.h1, path: `/${page.slug}` },
        ])}
      />
      {page.steps.length > 0 && (
        <JsonLd
          data={buildHowToJsonLd(
            page.stepsHeading ?? `How to create a ${page.navLabel} QR code`,
            page.lede,
            page.steps
          )}
        />
      )}
      {page.faqs.length > 0 && <JsonLd data={buildFaqJsonLd(page.faqs)} />}

      <div className="w-full flex flex-col items-center">
        <section className="w-full min-w-0">
          <Generator
            initialType={page.type}
            initialStyle={page.preset}
            defaultLevel={defaultLevel}
            initialSection={initialSection}
            lockInitialType={true}
            isDedicatedType={page.kind === "type"}
            hero={{
              breadcrumbs: [
                { label: "Generator", href: "/" },
                { label: page.navLabel },
              ],
              title: page.h1,
              lede: page.lede,
              accentKind: page.kind,
            }}
          />
        </section>

        {/* Activated Rich Steps, Human-Centric Sections, Tips & Sibling Tools */}
        <LandingContent page={page} />

        {/* Related Guides & FAQs */}
        {(relatedGuideObjects.length > 0 || page.faqs.length > 0) && (
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-border flex flex-col gap-12">
            {page.faqs.length > 0 && (
              <FaqList
                faqs={page.faqs}
                title={`${page.navLabel} QR Code FAQ`}
              />
            )}

            {relatedGuideObjects.length > 0 && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-fg">Related Guides</h2>
                  <Link
                    href="/guides"
                    className="text-xs sm:text-sm font-semibold text-fg hover:underline underline-offset-4"
                  >
                    All guides →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedGuideObjects.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/guides/${guide.slug}`}
                      className="group p-5 rounded-2xl border border-border bg-surface hover:border-fg/40 hover:shadow-sm transition-all flex flex-col gap-2"
                    >
                      <span className="text-[11px] font-medium text-subtle">
                        {guide.minutes} min read
                      </span>
                      <h3 className="font-bold text-sm text-fg">
                        {guide.title}
                      </h3>
                      <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                        {guide.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
