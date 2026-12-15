import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: `About ${SITE.name} & ${SITE.creator.name}`,
  description:
    "The story behind GenerateAQRCode—a browser-native static QR studio built for permanent print and digital craft—and Code Media Labs, the multidisciplinary agency behind it.",
  path: "/about",
  ogImage: "/og/about.png",
  ogImageAlt: `About ${SITE.name} — Crafted by ${SITE.creator.name}`,
});

const PRODUCT_METRICS = [
  {
    value: "100%",
    label: "Browser-native execution",
    detail: "Every pattern, preview, and file export is computed locally inside your active tab.",
  },
  {
    value: "9",
    label: "Standard QR formats",
    detail: "Dedicated builders for links, Wi-Fi, vCards, WhatsApp, email, phone, SMS, text, and events.",
  },
  {
    value: "30%",
    label: "Level H logo recovery",
    detail: "Center logos automatically step up error correction so phone cameras decode cleanly.",
  },
  {
    value: "600 DPI",
    label: "Print-grade exports",
    detail: "Scalable SVG vectors, physically sized PNGs, WebP images, and crop-marked PDFs.",
  },
];

const PRODUCT_CHAPTERS = [
  {
    number: "01",
    title: "Built for ink, paper, and real rooms",
    paragraphs: [
      "A QR code rarely lives on a screen for long. It lands on heavyweight cardstock slipped across a meeting table, on a café menu catching afternoon light, or on the side of a shipping carton headed out of a warehouse. It is often the quiet first handshake between a physical surface and a customer's phone.",
      "Somewhere along the way, an open square of black-and-white geometry picked up a surprisingly elaborate business model—complete with fourteen-day countdown clocks, surprise sign-in prompts right before the download button, and monthly rent for a web address you already own. A printed menu or product box tends to outlive a two-week trial.",
    ],
  },
  {
    number: "02",
    title: "Direct geometry, computed in your tab",
    paragraphs: [
      "GenerateAQRCode returns QR creation to its cleanest form. Every pattern encodes your real link, Wi-Fi login, or contact card directly inside the grid using the open ISO standard, keeping every printed batch working for as long as the ink holds.",
      "The entire engine runs inside browser memory—turning links, passwords, contact cards, and uploaded brand marks into finished artwork right on your device, continuing seamlessly even when you switch to Airplane Mode.",
    ],
  },
  {
    number: "03",
    title: "Studio-grade craft on the first visit",
    paragraphs: [
      "Small details separate a code that scans on the first glance from one that stalls in dim lighting. Inside a single steady workspace, you can shape modules and corner eyes, check live contrast ratios, place a centered logo with generous padding, and run an in-browser scan test before sending artwork to press.",
      "The full export suite—clean single-path SVG vectors for Figma and Illustrator, 300 and 600 DPI PNGs with embedded physical dimensions, and vector PDFs with hairline printer crop marks—opens immediately on the first visit, skipping the customary detour through a pricing table.",
    ],
  },
];

const STUDIO_DISCIPLINES = [
  {
    title: "Brand Architecture & Visual Systems",
    description:
      "Identity systems, typography, packaging direction, and print craft designed to stay cohesive across physical spaces and digital screens.",
  },
  {
    title: "Web, Mobile & Product Engineering",
    description:
      "Next.js web applications, React Native mobile apps, custom SaaS tools, and fast, maintainable interfaces engineered from first principles.",
  },
  {
    title: "Commercial Photo, Film & Media",
    description:
      "Art-directed photography, product storytelling, and commercial video produced in tandem with our design and engineering teams.",
  },
];

const AGENCY_PAGES = [
  {
    title: "Services",
    subtitle: "Brand, software, and commercial media",
    description:
      "Explore how our team pairs visual identity with full-stack engineering and production under one roof.",
    href: SITE.creator.servicesUrl,
    cta: "Explore services",
  },
  {
    title: "Selected Work",
    subtitle: "Client case studies and shipped products",
    description:
      "Browse end-to-end websites, brand systems, and custom software shipped for founders and growing businesses.",
    href: SITE.creator.portfolioUrl,
    cta: "View portfolio",
  },
  {
    title: "Labs",
    subtitle: "Public utilities and browser-first experiments",
    description:
      "Discover open utilities and interactive tools built by our engineers to solve everyday workflow friction.",
    href: SITE.creator.labsUrl,
    cta: "Visit the labs",
  },
  {
    title: "Studio",
    subtitle: "Inside Code Media Labs",
    description:
      "Learn about the multidisciplinary team, our working philosophy, and how we partner from concept to launch.",
    href: SITE.creator.aboutUrl,
    cta: "Meet the studio",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <div className="w-full flex flex-col items-center">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 flex flex-col gap-14">
          {/* Breadcrumb Trail */}
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-muted flex items-center gap-2"
          >
            <Link href="/" className="hover:text-fg transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-fg font-medium">About</span>
          </nav>

          {/* Opening Product Hero */}
          <section className="animate-reveal relative overflow-hidden rounded-[2rem] bg-[#161412] text-[#faf8f5] border border-[#2c2723] p-7 sm:p-11 lg:p-14">
            {/* Subtle architectural dot-grid backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(250, 248, 245, 0.28) 1px, transparent 0)",
                backgroundSize: "26px 26px",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_220px] gap-8 lg:gap-12 items-center">
              <div className="flex flex-col gap-5">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance text-[#faf8f5]">
                  Quiet utility, built to outlast the print run.
                </h1>
                <p className="text-base sm:text-lg text-[#c7c1ba] leading-relaxed max-w-2xl">
                  GenerateAQRCode is a browser-native QR studio designed for
                  work that belongs in the physical world—business cards,
                  packaging, menus, and signage that scan cleanly today and
                  years from now.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#faf8f5] text-[#161412] text-xs sm:text-sm font-semibold hover:bg-[#ece6de] transition-colors"
                  >
                    <span>Open the generator</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/how-it-works"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#3a342f] bg-[#211e1b] text-[#faf8f5] text-xs sm:text-sm font-semibold hover:bg-[#2c2723] transition-colors"
                  >
                    <span>See how it works</span>
                  </Link>
                </div>
              </div>

              {/* Brand Mark Frame */}
              <div className="flex lg:justify-end">
                <div className="w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 rounded-3xl bg-[#faf8f5] border border-[#3a342f] p-4 shadow-lg flex items-center justify-center transition-transform duration-500 ease-out hover:scale-[1.02]">
                  <Image
                    src={SITE.logoPath}
                    alt={`${SITE.name} brand mark`}
                    width={184}
                    height={184}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Product Metrics Strip */}
          <section
            aria-label="Product specifications"
            className="animate-reveal-delay-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {PRODUCT_METRICS.map((item) => (
              <div
                key={item.label}
                className="p-5 sm:p-6 rounded-3xl bg-surface border border-border flex flex-col gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-fg/25"
              >
                <span className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-fg">
                  {item.value}
                </span>
                <h2 className="text-sm font-bold text-fg">{item.label}</h2>
                <p className="text-xs text-muted leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </section>

          {/* Product Story — Three Composed Chapters */}
          <section
            aria-labelledby="product-story-heading"
            className="animate-reveal-delay-2 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2
                id="product-story-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-fg"
              >
                The thinking behind GenerateAQRCode
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Every decision in the tool—from static encoding to single-path
                vector output—comes from treating a QR code as permanent graphic
                infrastructure.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {PRODUCT_CHAPTERS.map((chapter) => (
                <article
                  key={chapter.number}
                  className="p-6 sm:p-8 rounded-3xl bg-surface border border-border grid grid-cols-1 md:grid-cols-[120px_minmax(0,1fr)] gap-4 md:gap-8 items-start transition-colors duration-300 hover:border-fg/25"
                >
                  <div className="flex md:flex-col items-baseline gap-2">
                    <span className="font-mono text-sm font-semibold text-subtle">
                      {chapter.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden md:block w-8 h-px bg-border mt-1"
                    />
                  </div>
                  <div className="flex flex-col gap-3.5 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-fg leading-snug">
                      {chapter.title}
                    </h3>
                    {chapter.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-[15px] text-muted leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Agency Section Anchored at the Bottom — Code Media Labs */}
          <section
            aria-labelledby="agency-heading"
            className="animate-reveal-delay-3 p-6 sm:p-9 lg:p-10 rounded-[2rem] bg-surface border border-border flex flex-col gap-8"
          >
            {/* Studio Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b border-border">
              <div className="flex items-start sm:items-center gap-4 sm:gap-5">
                <a
                  href={SITE.creator.workUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FCFBF7] border border-border overflow-hidden shrink-0 flex items-center justify-center p-2 shadow-xs transition-transform duration-300 hover:scale-[1.03]"
                  aria-label={SITE.creator.name}
                >
                  <Image
                    src={SITE.creator.logoPath}
                    alt={`${SITE.creator.name} crest`}
                    width={80}
                    height={80}
                    className="w-full h-full object-contain"
                  />
                </a>
                <div className="flex flex-col gap-1.5">
                  <h2
                    id="agency-heading"
                    className="text-2xl sm:text-3xl font-bold tracking-tight text-fg"
                  >
                    Crafted by {SITE.creator.name}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-muted max-w-2xl leading-relaxed">
                    A multidisciplinary studio based in {SITE.creator.location},
                    bringing brand architecture, full-stack software
                    engineering, and commercial media production together under
                    one roof.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={SITE.creator.contactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-primary-fg text-xs sm:text-sm font-semibold hover:bg-primary-hover transition-colors"
                >
                  <span>Start a project</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href={SITE.creator.workUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full border border-border bg-surface-subtle hover:bg-surface-hover text-fg text-xs sm:text-sm font-semibold transition-colors"
                >
                  codemedialabs.in
                </a>
              </div>
            </div>

            {/* Studio Philosophy */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm sm:text-[15px] text-muted leading-relaxed">
              <p>
                Most digital projects split across separate agencies—one team
                for brand guidelines, another for code, and a third for film and
                photography. At{" "}
                <strong className="text-fg font-semibold">
                  {SITE.creator.name}
                </strong>
                , designers, full-stack engineers, and visual producers work at
                the same table so the final product feels unified from its
                typography to its performance budget.
              </p>
              <p>
                Building public tools like GenerateAQRCode is part of how our
                studio works in the open. Shipping dependable software directly
                to everyday teams lets our craft speak for itself—long before a
                client ever opens a discovery call.
              </p>
            </div>

            {/* Three Multidisciplinary Disciplines */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {STUDIO_DISCIPLINES.map((discipline) => (
                <div
                  key={discipline.title}
                  className="p-5 rounded-2xl bg-surface-subtle/70 border border-border-subtle flex flex-col gap-2"
                >
                  <h3 className="text-sm sm:text-base font-bold text-fg">
                    {discipline.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {discipline.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Agency Pages Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {AGENCY_PAGES.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 rounded-2xl bg-surface-subtle/50 border border-border hover:border-fg/35 hover:bg-surface transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-base font-bold text-fg">{item.title}</h3>
                    <p className="text-xs font-medium text-subtle">
                      {item.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed pt-0.5">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-fg group-hover:underline underline-offset-4">
                    <span>{item.cta}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
