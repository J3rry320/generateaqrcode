import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GenerateAQRCode - 100% Private Client-Side QR Generator",
    short_name: "GenerateAQRCode",
    description: "Free, ad-free, 100% client-side QR code generator. Works offline.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/brand/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
