import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  /* Pure static site: there is no server, so there is nothing that could receive user data. */
  output: "export",
  reactCompiler: true,
  // Netlify "pretty URLs" serve /page.html at /page.
  trailingSlash: false,
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  poweredByHeader: false,
};

const withMDX = createMDX({
  options: {
    // Turbopack requires serializable (string-named) plugins.
    remarkPlugins: [["remark-gfm", {}]],
  },
});

export default withMDX(nextConfig);
