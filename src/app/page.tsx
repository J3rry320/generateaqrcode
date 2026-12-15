import type { Metadata } from "next";
import { Generator } from "@/components/generator/Generator";
import { FaqList } from "@/components/content/FaqList";
import { UseCaseShowcase } from "@/components/marketing/UseCaseShowcase";
import { ArchitectureDiagram } from "@/components/marketing/ArchitectureDiagram";
import { ToolsDirectory } from "@/components/marketing/ToolsDirectory";
import { StudioSupportBanner } from "@/components/marketing/StudioSupportBanner";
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
  absoluteTitle: "Free QR Code Generator: No Sign-Up, No Expiration",
  description:
    "Most 'free' QR sites hide trackers and lock codes behind paywalls. Generate permanent static QR codes straight in your browser—free SVG, PNG, and PDF, even offline.",
  path: "/",
  ogImage: SITE.ogDefaultPath,
  ogImageAlt: `${SITE.name} — Free QR code generator without sign-up or expiration`,
  keywords: [
    "free qr code generator",
    "qr code generator without sign up",
    "qr code generator no expiration",
    "qr code generator with logo",
    "qr code generator for business",
    "wifi qr code generator",
    "whatsapp qr code generator",
    "qr code generator for print",
    "static vs dynamic qr code",
    "free svg qr code generator",
  ],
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
              title: "The Free QR Code Generator That Actually Stays Free",
              lede: "Print once, scan forever. While other “free” generators slip trackers into your links and lock them behind a paywall two weeks later, yours stays permanent, private in your browser with free SVG and PDF exports, and ready to run offline.",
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
            description="Straight answers on how we avoid trial paywalls, scan trackers, and account walls—and how everything runs inside your browser, even offline."
          />
        </section>

        {/* Studio & Independent Support Showcase */}
        <StudioSupportBanner />
      </div>
    </>
  );
}
