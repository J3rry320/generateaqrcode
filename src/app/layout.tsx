import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { ThemeProvider, ThemeScript } from "@/components/theme";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://generateaqrcode.online"),
  title: {
    default: "Free QR Code Generator: No Ads, No Sign-up, 100% Private",
    template: "%s | GenerateAQRCode.online",
  },
  description:
    "Generate custom QR codes in your browser. URL, Wi-Fi, vCard, WhatsApp, Email, and SMS. 100% client-side: nothing uploaded, stored or tracked. Free, static, permanent.",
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
  ],
  authors: [{ name: "CodeMediaLabs", url: "https://codemedialabs.in" }],
  creator: "CodeMediaLabs",
  publisher: "CodeMediaLabs",
  alternates: {
    canonical: "https://generateaqrcode.online",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://generateaqrcode.online",
    siteName: "GenerateAQRCode",
    title: "Free QR Code Generator: No Ads, No Sign-up, 100% Private",
    description:
      "100% client-side QR code generator. URL, Wi-Fi, vCard, WhatsApp. Nothing uploaded, stored or tracked. By CodeMediaLabs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free QR Code Generator: No Ads, No Sign-up, 100% Private",
    description:
      "100% client-side QR code generator. URL, Wi-Fi, vCard, WhatsApp. Nothing uploaded, stored or tracked.",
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
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CodeMediaLabs",
    url: "https://codemedialabs.in",
    logo: "https://generateaqrcode.online/brand/codemedialabs-logo.svg",
    sameAs: ["https://github.com/J3rry320/generateaqrcode.git"],
  };

  const webSiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GenerateAQRCode",
    url: "https://generateaqrcode.online",
    description:
      "Free client-side QR code generator with no ads, no trackers, and no paywalls. Built by CodeMediaLabs.",
    publisher: {
      "@type": "Organization",
      name: "CodeMediaLabs",
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <ThemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#fafaf9] dark:bg-[#121212] text-[#141414] dark:text-[#f7f7f6] font-sans selection:bg-[#141414] selection:text-[#fafaf9] dark:selection:bg-[#f7f7f6] dark:selection:text-[#121212]">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ServiceWorkerRegister />
        </ThemeProvider>
      </body>
    </html>
  );
}
