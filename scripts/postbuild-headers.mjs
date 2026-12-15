import fs from "fs";
import path from "path";

const outDir = path.resolve(process.cwd(), "out");

if (!fs.existsSync(outDir)) {
  console.error("out/ directory does not exist. Run next build first.");
  process.exit(1);
}

const cspPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const headersContent = `/*
  Content-Security-Policy: ${cspPolicy}
  Referrer-Policy: no-referrer
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Cross-Origin-Opener-Policy: same-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=(), browsing-topics=()
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/brand/*
  Cache-Control: public, max-age=86400

/og/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400

/web-app-manifest-*
  Cache-Control: public, max-age=604800

/sw.js
  Cache-Control: no-cache, no-store, must-revalidate

/llms.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=86400
`;

fs.writeFileSync(path.join(outDir, "_headers"), headersContent, "utf8");
console.log("✓ Successfully generated out/_headers with strict Content-Security-Policy.");
