import fs from "fs";
import path from "path";
import { encode } from "uqr";
import { Resvg } from "@resvg/resvg-js";
import { landingPages } from "../src/content/en/landing-pages.ts";
import { guides } from "../src/content/en/guides.ts";

const ROOT = process.cwd();
const OUT_OG_DIR = path.join(ROOT, "public", "og");
const OUT_OG_GUIDES_DIR = path.join(OUT_OG_DIR, "guides");
const LOGO_ICON_PATH = path.join(ROOT, "public", "web-app-manifest-192x192.png");
const GEIST_FONT_PATH = path.join(
  ROOT,
  "node_modules",
  "next",
  "dist",
  "compiled",
  "@vercel",
  "og",
  "Geist-Regular.ttf"
);

fs.mkdirSync(OUT_OG_GUIDES_DIR, { recursive: true });

const logoDataUri = fs.existsSync(LOGO_ICON_PATH)
  ? `data:image/png;base64,${fs.readFileSync(LOGO_ICON_PATH).toString("base64")}`
  : "";

const hasBundledFont = fs.existsSync(GEIST_FONT_PATH);

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapLines(text, maxChars, maxLines) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let current = "";
  let truncated = false;

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else if (lines.length < maxLines - 1) {
      if (current) lines.push(current);
      current = word;
    } else {
      truncated = true;
      break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  if (truncated && lines.length > 0) {
    const last = lines[lines.length - 1];
    lines[lines.length - 1] =
      last.length > maxChars - 1
        ? `${last.slice(0, maxChars - 1).trimEnd()}…`
        : `${last}…`;
  }

  return lines;
}

function isFinderCell(r, c, n) {
  const topLeft = r < 7 && c < 7;
  const topRight = r < 7 && c >= n - 7;
  const bottomLeft = r >= n - 7 && c < 7;
  return topLeft || topRight || bottomLeft;
}

function buildQrSvgSnippet({
  payload,
  x,
  y,
  size,
  variant = "default",
}) {
  const qr = encode(payload, {
    ecc: variant === "logo" ? "H" : "M",
    border: 0,
  });
  const n = qr.size;
  const cell = size / n;
  const parts = [];

  // Center excavation for logo variant
  const logoModules = variant === "logo" ? Math.floor(n * 0.28) : 0;
  const centerMin = Math.floor((n - logoModules) / 2);
  const centerMax = centerMin + logoModules - 1;

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!qr.data[r][c]) continue;
      if (
        variant === "logo" &&
        r >= centerMin &&
        r <= centerMax &&
        c >= centerMin &&
        c <= centerMax
      ) {
        continue;
      }

      const px = x + c * cell;
      const py = y + r * cell;
      const finder = isFinderCell(r, c, n);

      if (variant === "dots" && !finder) {
        const radius = cell * 0.42;
        parts.push(
          `<circle cx="${(px + cell / 2).toFixed(2)}" cy="${(py + cell / 2).toFixed(2)}" r="${radius.toFixed(2)}" fill="#141414"/>`
        );
      } else if (variant === "rounded" || (variant === "dots" && finder)) {
        const rx = (cell * 0.28).toFixed(2);
        parts.push(
          `<rect x="${px.toFixed(2)}" y="${py.toFixed(2)}" width="${(cell + 0.15).toFixed(2)}" height="${(cell + 0.15).toFixed(2)}" rx="${rx}" fill="#141414"/>`
        );
      } else {
        parts.push(
          `<rect x="${px.toFixed(2)}" y="${py.toFixed(2)}" width="${(cell + 0.4).toFixed(2)}" height="${(cell + 0.4).toFixed(2)}" fill="#141414"/>`
        );
      }
    }
  }

  if (variant === "logo" && logoDataUri) {
    const boxSize = logoModules * cell;
    const bx = x + centerMin * cell;
    const by = y + centerMin * cell;
    const pad = boxSize * 0.12;
    parts.push(
      `<rect x="${(bx - 3).toFixed(2)}" y="${(by - 3).toFixed(2)}" width="${(boxSize + 6).toFixed(2)}" height="${(boxSize + 6).toFixed(2)}" rx="10" fill="#ffffff" stroke="#e5e5e5" stroke-width="1.5"/>`
    );
    parts.push(
      `<image href="${logoDataUri}" x="${(bx + pad).toFixed(2)}" y="${(by + pad).toFixed(2)}" width="${(boxSize - pad * 2).toFixed(2)}" height="${(boxSize - pad * 2).toFixed(2)}" preserveAspectRatio="xMidYMid meet"/>`
    );
  }

  return parts.join("\n");
}

function buildDotGridSvg() {
  const dots = [];
  for (let gx = 740; gx <= 1160; gx += 28) {
    for (let gy = 44; gy <= 586; gy += 28) {
      dots.push(`<circle cx="${gx}" cy="${gy}" r="1.15" fill="#2b2b2b"/>`);
    }
  }
  return dots.join("");
}

const DOT_GRID = buildDotGridSvg();

function buildOgSvg({
  eyebrow,
  title,
  subtitle,
  qrPayload,
  qrCaption,
  variant = "default",
}) {
  const fontFamily = hasBundledFont ? "Geist" : "sans-serif";
  const titleFontSize = title.length > 42 ? 46 : title.length > 28 ? 52 : 56;
  const titleMaxChars = title.length > 42 ? 25 : 22;
  const titleLines = wrapLines(title, titleMaxChars, 3);
  const subLines = wrapLines(subtitle, 54, 3);

  const titleStartY = titleLines.length === 3 ? 214 : 232;
  const titleLineHeight = Math.round(titleFontSize * 1.18);
  const subStartY = titleStartY + titleLines.length * titleLineHeight + 24;

  // Card geometry on right
  const cardX = 776;
  const cardY = 104;
  const cardW = 352;
  const cardH = 422;

  const qrTileX = cardX + 26;
  const qrTileY = cardY + 26;
  const qrTileW = 300;
  const qrTileH = variant === "frame" ? 336 : 300;
  const qrSize = variant === "frame" ? 240 : 252;
  const qrX = qrTileX + (qrTileW - qrSize) / 2;
  const qrY = variant === "frame" ? qrTileY + 20 : qrTileY + 24;

  const qrSvg = buildQrSvgSnippet({
    payload: qrPayload,
    x: qrX,
    y: qrY,
    size: qrSize,
    variant,
  });

  // Optional print crop marks around the QR tile
  const cropMarks =
    variant === "print"
      ? `
    <g stroke="#737373" stroke-width="1.5" stroke-linecap="square">
      <path d="M ${qrTileX - 12} ${qrTileY + 14} V ${qrTileY - 12} H ${qrTileX + 14}" fill="none"/>
      <path d="M ${qrTileX + qrTileW - 14} ${qrTileY - 12} H ${qrTileX + qrTileW + 12} V ${qrTileY + 14}" fill="none"/>
      <path d="M ${qrTileX - 12} ${qrTileY + qrTileH - 14} V ${qrTileY + qrTileH + 12} H ${qrTileX + 14}" fill="none"/>
      <path d="M ${qrTileX + qrTileW - 14} ${qrTileY + qrTileH + 12} H ${qrTileX + qrTileW + 12} V ${qrTileY + qrTileH - 14}" fill="none"/>
    </g>`
      : "";

  const frameBand =
    variant === "frame"
      ? `
    <rect x="${qrTileX + 18}" y="${qrTileY + 278}" width="${qrTileW - 36}" height="42" rx="10" fill="#141414"/>
    <text x="${qrTileX + qrTileW / 2}" y="${qrTileY + 305}" font-family="${fontFamily}" font-size="17" font-weight="700" letter-spacing="2.2" fill="#fafaf9" text-anchor="middle">SCAN ME</text>`
      : "";

  const pillWidth = Math.max(120, Math.min(280, eyebrow.length * 10.5 + 34));

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <clipPath id="logo-clip">
      <rect x="74" y="64" width="44" height="44" rx="10"/>
    </clipPath>
  </defs>

  <!-- Dark studio background -->
  <rect width="1200" height="630" fill="#141414"/>
  <rect x="20" y="20" width="1160" height="590" rx="22" fill="none" stroke="#242424" stroke-width="1.5"/>

  <!-- Subtle architectural dot matrix behind right preview -->
  ${DOT_GRID}

  <!-- Brand Lockup -->
  <rect x="70" y="60" width="52" height="52" rx="13" fill="#ffffff"/>
  ${
    logoDataUri
      ? `<image href="${logoDataUri}" x="74" y="64" width="44" height="44" clip-path="url(#logo-clip)" preserveAspectRatio="xMidYMid meet"/>`
      : ""
  }
  <text x="138" y="94" font-family="${fontFamily}" font-size="24" font-weight="700" fill="#fafaf9" letter-spacing="-0.4">GenerateAQRCode</text>

  <!-- Category Pill -->
  <rect x="70" y="138" width="${pillWidth}" height="32" rx="16" fill="#1f1f1f" stroke="#333333" stroke-width="1"/>
  <text x="${70 + pillWidth / 2}" y="159" font-family="${fontFamily}" font-size="13" font-weight="600" letter-spacing="1.4" fill="#d4d4d4" text-anchor="middle">${escapeXml(eyebrow.toUpperCase())}</text>

  <!-- Main Headline -->
  ${titleLines
    .map(
      (line, idx) =>
        `<text x="70" y="${titleStartY + idx * titleLineHeight}" font-family="${fontFamily}" font-size="${titleFontSize}" font-weight="700" fill="#fafaf9" letter-spacing="-1.1">${escapeXml(line)}</text>`
    )
    .join("\n  ")}

  <!-- Subtitle -->
  ${subLines
    .map(
      (line, idx) =>
        `<text x="70" y="${subStartY + idx * 34}" font-family="${fontFamily}" font-size="22" font-weight="400" fill="#a3a3a3">${escapeXml(line)}</text>`
    )
    .join("\n  ")}

  <!-- Footer Strip -->
  <line x1="70" y1="528" x2="720" y2="528" stroke="#262626" stroke-width="1.5"/>
  <text x="70" y="562" font-family="${fontFamily}" font-size="16" fill="#8f8f8f">Static · Never expires · Zero uploads · Offline-ready</text>
  <text x="720" y="562" font-family="${fontFamily}" font-size="16" font-weight="600" fill="#e5e5e5" text-anchor="end">generateaqrcode.online</text>

  <!-- Right Studio Preview Card -->
  <rect x="${cardX}" y="${cardY}" width="${cardW}" height="${cardH}" rx="28" fill="#1b1b1b" stroke="#2d2d2d" stroke-width="1.5"/>
  ${cropMarks}
  <rect x="${qrTileX}" y="${qrTileY}" width="${qrTileW}" height="${qrTileH}" rx="20" fill="#ffffff"/>
  ${qrSvg}
  ${frameBand}

  <!-- Caption inside studio card -->
  <text x="${cardX + cardW / 2}" y="${cardY + cardH - 28}" font-family="${fontFamily}" font-size="14" font-weight="600" letter-spacing="1.6" fill="#a3a3a3" text-anchor="middle">${escapeXml(qrCaption.toUpperCase())}</text>
</svg>`;
}

function renderPng(svg, outputPath) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1200 },
    font: hasBundledFont
      ? {
          fontFiles: [GEIST_FONT_PATH],
          loadSystemFonts: false,
          defaultFontFamily: "Geist",
        }
      : {
          loadSystemFonts: true,
        },
  });
  const pngData = resvg.render();
  fs.writeFileSync(outputPath, pngData.asPng());
}

function getLandingVariant(page) {
  if (page.slug === "qr-code-with-logo") return "logo";
  if (page.slug === "qr-code-with-text") return "frame";
  if (page.slug === "print-qr-code-generator" || page.slug === "svg-qr-code-generator")
    return "print";
  if (page.slug === "custom-qr-code-generator") return "dots";
  if (page.preset?.moduleShape === "dots") return "dots";
  if (page.preset?.moduleShape === "rounded") return "rounded";
  return "default";
}

function getLandingCaption(page) {
  if (page.slug === "print-qr-code-generator") return "300 / 600 DPI · PRINT PDF";
  if (page.slug === "svg-qr-code-generator") return "CRISP VECTOR SVG · INFINITE SCALE";
  if (page.slug === "qr-code-with-logo") return "ECC LEVEL H · CENTER LOGO";
  if (page.slug === "qr-code-with-text") return "CUSTOM CALL-TO-ACTION FRAME";
  if (page.slug === "custom-qr-code-generator") return "CUSTOM COLORS · SHAPES · FRAMES";
  return `STATIC ${page.navLabel} QR · PERMANENT`;
}

const staticCards = [
  {
    file: path.join(OUT_OG_DIR, "home.png"),
    eyebrow: "100% Client-Side Tool",
    title: "Free QR Code Generator",
    subtitle:
      "Permanent static QR codes for URL, Wi-Fi, vCard & WhatsApp. No ads, no sign-up, nothing uploaded.",
    qrPayload: "https://generateaqrcode.online",
    qrCaption: "VERIFIED SCANNABLE · FOREVER FREE",
    variant: "rounded",
  },
  {
    file: path.join(OUT_OG_DIR, "guides.png"),
    eyebrow: "QR Handbook",
    title: "QR Code Guides & Print Best Practices",
    subtitle:
      "Plain-English guides on print sizing, error correction, static vs dynamic codes, and QR security.",
    qrPayload: "https://generateaqrcode.online/guides",
    qrCaption: `${guides.length} PRACTICAL GUIDES · NO FLUFF`,
    variant: "default",
  },
  {
    file: path.join(OUT_OG_DIR, "how-it-works.png"),
    eyebrow: "Technical Proof",
    title: "Verify 100% Client-Side Privacy",
    subtitle:
      "Run the DevTools network check and Airplane Mode offline test to confirm zero data leaves your browser.",
    qrPayload: "https://generateaqrcode.online/how-it-works",
    qrCaption: "0 REQUESTS · WORKS OFFLINE",
    variant: "default",
  },
  {
    file: path.join(OUT_OG_DIR, "about.png"),
    eyebrow: "About CodeMediaLabs",
    title: "Forever Free, Static & Permanent",
    subtitle:
      "Why we built a clean, ad-free QR generator without subscriptions, redirect traps, or vendor lock-in.",
    qrPayload: "https://generateaqrcode.online/about",
    qrCaption: "BUILT BY CODEMEDIALABS",
    variant: "logo",
  },
  {
    file: path.join(OUT_OG_DIR, "privacy.png"),
    eyebrow: "Zero Tracking",
    title: "Plain-English Privacy Policy",
    subtitle:
      "No analytics scripts, no cookies, no accounts, and zero server storage. Your data stays on your device.",
    qrPayload: "https://generateaqrcode.online/privacy",
    qrCaption: "ZERO COOKIES · ZERO STORAGE",
    variant: "default",
  },
];

let count = 0;

for (const card of staticCards) {
  renderPng(buildOgSvg(card), card.file);
  count++;
}

for (const page of landingPages) {
  const svg = buildOgSvg({
    eyebrow: page.kind === "feature" ? `Design & Export · ${page.navLabel}` : `Free QR Type · ${page.navLabel}`,
    title: page.h1,
    subtitle: page.cardBlurb,
    qrPayload: `https://generateaqrcode.online/${page.slug}`,
    qrCaption: getLandingCaption(page),
    variant: getLandingVariant(page),
  });
  renderPng(svg, path.join(OUT_OG_DIR, `${page.slug}.png`));
  count++;
}

for (const guide of guides) {
  const svg = buildOgSvg({
    eyebrow: `Guide · ${guide.minutes} Min Read`,
    title: guide.h1,
    subtitle: guide.description,
    qrPayload: `https://generateaqrcode.online/guides/${guide.slug}`,
    qrCaption: `QR HANDBOOK · ${guide.minutes} MIN READ`,
    variant: "default",
  });
  renderPng(svg, path.join(OUT_OG_GUIDES_DIR, `${guide.slug}.png`));
  count++;
}

console.log(`✓ Generated ${count} Open Graph PNG cards (1200×630) in public/og/.`);
