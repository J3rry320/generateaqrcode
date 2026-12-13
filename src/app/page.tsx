import type { Metadata } from "next";
import { Generator } from "@/components/generator/Generator";
import { FaqList } from "@/components/content/FaqList";
import { UseCaseShowcase } from "@/components/marketing/UseCaseShowcase";
import { ArchitectureDiagram } from "@/components/marketing/ArchitectureDiagram";
import { ToolsDirectory } from "@/components/marketing/ToolsDirectory";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeFaqs } from "@/content/en/home";
import {
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebApplicationJsonLd,
} from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Free QR Code Generator",
  absoluteTitle: "Free QR Code Generator: No Ads, No Sign-up, 100% Private",
  description:
    "Generate permanent static QR codes in your browser. URL, Wi-Fi, vCard, WhatsApp, Email, and SMS. 100% client-side: nothing uploaded, stored, or tracked.",
  path: "/",
  ogImage: SITE.ogDefaultPath,
  ogImageAlt: `${SITE.name} — Free, private, static QR code generator`,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildWebApplicationJsonLd()} />
      <JsonLd data={buildFaqJsonLd(homeFaqs)} />

      <div className="w-full flex flex-col items-center">
        {/* Clean, Tool-First Above the Fold */}
        <section className="w-full min-w-0">
          <Generator
            initialType="url"
            defaultLevel="simple"
            hero={{
              title: "Free QR Code Generator",
              lede: "Create permanent QR codes for links, Wi-Fi, contacts, and more right in your browser. No sign-up, no expiry, no ads.",
              showValueStrip: true,
            }}
          />
        </section>

        {/* Everyday Use-Case Physical Mockup Showcase */}
        <UseCaseShowcase />

        {/* Why Codes Made Here Never Stop Working + Core Guarantees */}
        <ArchitectureDiagram />

        {/* Dedicated Format Tools & Starter Guides */}
        <ToolsDirectory />

        {/* Editorial 2-Column FAQ Section */}
        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-border">
          <FaqList
            faqs={homeFaqs}
            title="Common Questions"
            description="Straight answers about expiry, privacy, commercial use, logos, and print formats."
          />
        </section>
      </div>
    </>
  );
}
