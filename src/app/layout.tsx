import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SupportNoticeBar } from "@/components/layout/SupportNoticeBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { ThemeProvider, ThemeScript } from "@/components/theme";
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";
import { SITE } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const DEFAULT_TITLE =
  "Free QR Code Generator: No Sign-Up, No Expiration";
const DEFAULT_DESCRIPTION =
  "Most 'free' QR sites hide trackers and lock codes behind paywalls. Generate permanent static QR codes in your browser—free SVG, PNG, and PDF, even offline.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE.domain}`,
  },
  description: DEFAULT_DESCRIPTION,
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
  authors: [{ name: SITE.creator.name, url: SITE.creator.url }],
  creator: SITE.creator.name,
  publisher: SITE.creator.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: `${SITE.url}${SITE.ogDefaultPath}`,
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Free 100% Client-Side QR Code Generator`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: `${SITE.url}${SITE.ogDefaultPath}`,
        alt: `${SITE.name} — Free 100% Client-Side QR Code Generator`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfbf7" },
    { media: "(prefers-color-scheme: dark)", color: "#141312" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="apple-mobile-web-app-title" content="QR Code" />
        <ThemeScript />
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg font-sans selection:bg-fg selection:text-bg overflow-x-clip">
        <ThemeProvider>
          <Header />
          <SupportNoticeBar />
          <main id="main-content" className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
          <ServiceWorkerRegister />
        </ThemeProvider>
      </body>
    </html>
  );
}
