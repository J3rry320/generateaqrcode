import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { ThemeProvider, ThemeScript } from "@/components/theme";
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";
import { SITE } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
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
  "Free QR Code Generator: No Ads, No Sign-up, 100% Private";
const DEFAULT_DESCRIPTION =
  "Generate permanent static QR codes in your browser. URL, Wi-Fi, vCard, WhatsApp, Email, and SMS. 100% client-side: nothing uploaded, stored, or tracked.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE.domain}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "free qr code generator",
    "qr code generator no sign up",
    "qr code generator without ads",
    "private qr code",
    "wifi qr code generator",
    "vcard qr code",
    "whatsapp qr code",
    "client-side qr code",
    "static qr code generator",
    "print ready qr code",
  ],
  authors: [{ name: SITE.creator.name, url: SITE.creator.url }],
  creator: SITE.creator.name,
  publisher: SITE.creator.name,
  alternates: {
    canonical: SITE.url,
  },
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
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
  width: "device-width",
  initialScale: 1,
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
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="apple-mobile-web-app-title" content="QR Code" />
        <ThemeScript />
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg font-sans selection:bg-fg selection:text-bg overflow-x-hidden">
        <ThemeProvider>
          <Header />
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
