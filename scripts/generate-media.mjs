import fs from "fs";
import path from "path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";
import { landingPages } from "../src/content/en/landing-pages.ts";
import { guides } from "../src/content/en/guides.ts";
import { getLandingAccent, QR_COLOR_CONFIG } from "../src/lib/accents.ts";
import { encodeQr } from "../src/lib/qr/encode.ts";
import { buildScene } from "../src/lib/qr/scene.ts";
import { renderSvg } from "../src/lib/qr/render-svg.ts";

const ROOT = process.cwd();
const OUT_OG_DIR = path.join(ROOT, "public", "og");
const OUT_OG_GUIDES_DIR = path.join(OUT_OG_DIR, "guides");

const BRAND_LOGO_PATH = path.join(ROOT, "public", "brand", "logo.png");
const CML_LOGO_PATH = path.join(ROOT, "public", "brand", "CML.png");
const ICON_512_PATH = path.join(ROOT, "public", "web-app-manifest-512x512.png");

const JAKARTA_DIR = path.join(ROOT, "node_modules", "@fontsource", "plus-jakarta-sans", "files");
const MONO_DIR = path.join(ROOT, "node_modules", "@fontsource", "jetbrains-mono", "files");

fs.mkdirSync(OUT_OG_GUIDES_DIR, { recursive: true });

function loadFont(filePath) {
  return fs.readFileSync(filePath);
}

const FONTS = [
  {
    name: "Plus Jakarta Sans",
    data: loadFont(path.join(JAKARTA_DIR, "plus-jakarta-sans-latin-400-normal.woff")),
    weight: 400,
    style: "normal",
  },
  {
    name: "Plus Jakarta Sans",
    data: loadFont(path.join(JAKARTA_DIR, "plus-jakarta-sans-latin-500-normal.woff")),
    weight: 500,
    style: "normal",
  },
  {
    name: "Plus Jakarta Sans",
    data: loadFont(path.join(JAKARTA_DIR, "plus-jakarta-sans-latin-600-normal.woff")),
    weight: 600,
    style: "normal",
  },
  {
    name: "Plus Jakarta Sans",
    data: loadFont(path.join(JAKARTA_DIR, "plus-jakarta-sans-latin-700-normal.woff")),
    weight: 700,
    style: "normal",
  },
  {
    name: "Plus Jakarta Sans",
    data: loadFont(path.join(JAKARTA_DIR, "plus-jakarta-sans-latin-800-normal.woff")),
    weight: 800,
    style: "normal",
  },
  {
    name: "JetBrains Mono",
    data: loadFont(path.join(MONO_DIR, "jetbrains-mono-latin-500-normal.woff")),
    weight: 500,
    style: "normal",
  },
  {
    name: "JetBrains Mono",
    data: loadFont(path.join(MONO_DIR, "jetbrains-mono-latin-600-normal.woff")),
    weight: 600,
    style: "normal",
  },
];

/**
 * Trim uniform light background whitespace from a brand PNG and optionally
 * convert near-background pixels to smooth alpha transparency so the mark
 * integrates seamlessly onto warm studio paper (#FDFBF7).
 */
function prepareBrandPng(filePath, { transparentBg = true, pad = 6, maxCropX = Infinity } = {}) {
  const src = PNG.sync.read(fs.readFileSync(filePath));
  const bgR = src.data[0];
  const bgG = src.data[1];
  const bgB = src.data[2];
  const bgA = src.data[3];

  let minX = src.width;
  let minY = src.height;
  let maxX = -1;
  let maxY = -1;

  const scanMaxX = Math.min(src.width, maxCropX);
  for (let y = 0; y < src.height; y++) {
    for (let x = 0; x < scanMaxX; x++) {
      const idx = (y * src.width + x) * 4;
      const dr = Math.abs(src.data[idx] - bgR);
      const dg = Math.abs(src.data[idx + 1] - bgG);
      const db = Math.abs(src.data[idx + 2] - bgB);
      const da = Math.abs(src.data[idx + 3] - bgA);
      if (dr > 12 || dg > 12 || db > 12 || da > 12) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    minX = 0;
    minY = 0;
    maxX = src.width - 1;
    maxY = src.height - 1;
  }

  const cropX = Math.max(0, minX - pad);
  const cropY = Math.max(0, minY - pad);
  const cropW = Math.min(src.width - cropX, maxX - minX + 1 + pad * 2);
  const cropH = Math.min(src.height - cropY, maxY - minY + 1 + pad * 2);

  const out = new PNG({ width: cropW, height: cropH });

  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const sIdx = ((cropY + y) * src.width + (cropX + x)) * 4;
      const dIdx = (y * cropW + x) * 4;
      const r = src.data[sIdx];
      const g = src.data[sIdx + 1];
      const b = src.data[sIdx + 2];
      const a = src.data[sIdx + 3];

      if (transparentBg) {
        // Compute distance from corner background color to key out paper white cleanly
        const dist = Math.max(
          Math.abs(r - bgR),
          Math.abs(g - bgG),
          Math.abs(b - bgB)
        );
        if (dist <= 10) {
          out.data[dIdx] = r;
          out.data[dIdx + 1] = g;
          out.data[dIdx + 2] = b;
          out.data[dIdx + 3] = 0;
        } else if (dist < 42) {
          const alphaScale = (dist - 10) / 32;
          out.data[dIdx] = r;
          out.data[dIdx + 1] = g;
          out.data[dIdx + 2] = b;
          out.data[dIdx + 3] = Math.round(a * alphaScale);
        } else {
          out.data[dIdx] = r;
          out.data[dIdx + 1] = g;
          out.data[dIdx + 2] = b;
          out.data[dIdx + 3] = a;
        }
      } else {
        out.data[dIdx] = r;
        out.data[dIdx + 1] = g;
        out.data[dIdx + 2] = b;
        out.data[dIdx + 3] = a;
      }
    }
  }

  const buf = PNG.sync.write(out);
  return {
    dataUri: `data:image/png;base64,${buf.toString("base64")}`,
    width: cropW,
    height: cropH,
    aspect: cropW / cropH,
  };
}

const brandLogo = prepareBrandPng(BRAND_LOGO_PATH, { transparentBg: true, pad: 4 });
const cmlLogo = prepareBrandPng(CML_LOGO_PATH, { transparentBg: true, pad: 4, maxCropX: 640 });
const centerMark = prepareBrandPng(ICON_512_PATH, { transparentBg: false, pad: 12 });

/**
 * Render a crisp, seam-free QR code image using the app's own scene & SVG renderer.
 */
function buildQrPngDataUri({
  payload,
  accent,
  variant = "default",
}) {
  const isLogo = variant === "logo";
  const ecc = isLogo ? "H" : "M";
  const encoded = encodeQr(payload, ecc);

  const moduleShape =
    variant === "dots"
      ? "dots"
      : variant === "rounded"
        ? "rounded"
        : "square";
  const eyeShape =
    variant === "dots" || variant === "rounded"
      ? "rounded"
      : "square";

  const style = {
    fg: accent.qrInk,
    bg: "#ffffff",
    eyeColor: accent.qrInk,
    transparentBg: false,
    moduleShape,
    eyeShape,
    margin: 1,
    ecc,
    frame: {
      top: "",
      bottom: "",
      left: "",
      right: "",
      bandColor: accent.light.solid,
      textColor: "#ffffff",
      font: "sans",
      textScale: 1.05,
      rounded: true,
    },
    logo: isLogo
      ? {
          dataUrl: centerMark.dataUri,
          aspect: centerMark.aspect,
          scale: 0.24,
          shape: "rounded",
          excavate: true,
          padding: "balanced",
          plate: true,
        }
      : null,
    size: 640,
  };

  const scene = buildScene(encoded.matrix, style);
  const svg = renderSvg(scene, { pixelSize: 640 });

  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 640 },
  });
  const pngBuffer = resvg.render().asPng();
  return {
    dataUri: `data:image/png;base64,${Buffer.from(pngBuffer).toString("base64")}`,
    aspect: scene.viewBox.width / scene.viewBox.height,
  };
}

function getTitleFontSize(title) {
  const len = title.length;
  if (len <= 24) return 54;
  if (len <= 36) return 48;
  if (len <= 52) return 42;
  return 37;
}

function getSubtitleFontSize(subtitle) {
  return subtitle.length > 135 ? 20 : 22;
}

function h(type, props, ...children) {
  const flatChildren = children.flat().filter((c) => c !== null && c !== undefined && c !== false);
  return {
    type,
    props: {
      ...props,
      ...(flatChildren.length === 1
        ? { children: flatChildren[0] }
        : flatChildren.length > 1
          ? { children: flatChildren }
          : {}),
    },
  };
}

function buildCropMarksElements() {
  const markLen = 18;
  const stroke = "#78716c";
  const base = { position: "absolute", borderColor: stroke };
  return [
    h("div", {
      style: {
        ...base,
        top: 12,
        left: 12,
        width: markLen,
        height: markLen,
        borderTop: `2px solid ${stroke}`,
        borderLeft: `2px solid ${stroke}`,
      },
    }),
    h("div", {
      style: {
        ...base,
        top: 12,
        right: 12,
        width: markLen,
        height: markLen,
        borderTop: `2px solid ${stroke}`,
        borderRight: `2px solid ${stroke}`,
      },
    }),
    h("div", {
      style: {
        ...base,
        bottom: 12,
        left: 12,
        width: markLen,
        height: markLen,
        borderBottom: `2px solid ${stroke}`,
        borderLeft: `2px solid ${stroke}`,
      },
    }),
    h("div", {
      style: {
        ...base,
        bottom: 12,
        right: 12,
        width: markLen,
        height: markLen,
        borderBottom: `2px solid ${stroke}`,
        borderRight: `2px solid ${stroke}`,
      },
    }),
  ];
}

function buildOgElement({
  title,
  subtitle,
  qrPayload,
  accent,
  variant = "default",
  footerLabel = "Free static QR codes built in your browser",
  showCmlInFooter = true,
}) {
  const qrImg = buildQrPngDataUri({
    payload: qrPayload,
    accent,
    variant,
  });

  const brandHeight = 108;
  const brandWidth = Math.round(brandHeight * brandLogo.aspect);

  const cmlHeight = 18;
  const cmlWidth = Math.round(cmlHeight * cmlLogo.aspect);

  const isFrame = variant === "frame";
  const qrSize = isFrame ? 264 : 304;
  const qrWidth = qrImg.aspect >= 1 ? qrSize : Math.round(qrSize * qrImg.aspect);
  const qrHeight = qrImg.aspect >= 1 ? Math.round(qrSize / qrImg.aspect) : qrSize;

  const titleSize = getTitleFontSize(title);
  const subtitleSize = getSubtitleFontSize(subtitle);

  return h(
    "div",
    {
      style: {
        width: "1200px",
        height: "630px",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#FDFBF7",
        color: "#1C1917",
        fontFamily: "Plus Jakarta Sans",
        position: "relative",
      },
    },
    // Top signature accent stripe
    h("div", {
      style: {
        width: "100%",
        height: "7px",
        backgroundColor: accent.light.solid,
      },
    }),
    // Main studio padding container
    h(
      "div",
      {
        style: {
          flex: 1,
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          padding: "46px 58px 44px 58px",
          gap: "52px",
        },
      },
      // Left Column: Brand Lockup + Editorial Copy + Clean Bullet-Free Footer
      h(
        "div",
        {
          style: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          },
        },
        // Brand Lockup (public/brand/logo.png cropped & seamlessly keyed onto #FDFBF7)
        h(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
            },
          },
          h("img", {
            src: brandLogo.dataUri,
            width: brandWidth,
            height: brandHeight,
            style: {
              width: `${brandWidth}px`,
              height: `${brandHeight}px`,
              objectFit: "contain",
            },
          })
        ),
        // Headline & Subtitle (No eyebrows at all)
        h(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              paddingRight: "8px",
            },
          },
          h(
            "div",
            {
              style: {
                fontSize: `${titleSize}px`,
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: "#1C1917",
              },
            },
            title
          ),
          h(
            "div",
            {
              style: {
                marginTop: "18px",
                fontSize: `${subtitleSize}px`,
                fontWeight: 400,
                lineHeight: 1.48,
                color: "#57534E",
              },
            },
            subtitle
          )
        ),
        // Clean Bullet-Free Footer Strip
        h(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1.5px solid #E7E1D5",
              paddingTop: "18px",
            },
          },
          h(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "12px",
              },
            },
            showCmlInFooter
              ? h("img", {
                  src: cmlLogo.dataUri,
                  width: cmlWidth,
                  height: cmlHeight,
                  style: {
                    width: `${cmlWidth}px`,
                    height: `${cmlHeight}px`,
                    objectFit: "contain",
                  },
                })
              : null,
            showCmlInFooter
              ? h("div", {
                  style: {
                    width: "1.5px",
                    height: "15px",
                    backgroundColor: "#D6CFC2",
                  },
                })
              : null,
            h(
              "div",
              {
                style: {
                  fontSize: "15px",
                  fontWeight: 500,
                  color: "#57534E",
                },
              },
              footerLabel
            )
          ),
          h(
            "div",
            {
              style: {
                fontFamily: "JetBrains Mono",
                fontSize: "15px",
                fontWeight: 600,
                color: "#1C1917",
              },
            },
            "generateaqrcode.online"
          )
        )
      ),
      // Right Column: Elevated Warm Studio QR Showcase Card
      h(
        "div",
        {
          style: {
            width: "396px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          },
        },
        h(
          "div",
          {
            style: {
              width: "396px",
              height: "440px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: accent.light.softBg,
              border: `1.5px solid ${accent.light.softBorder}`,
              borderRadius: "34px",
              position: "relative",
              boxShadow: "0 18px 40px -18px rgba(28, 25, 23, 0.12)",
            },
          },
          ...(variant === "print" ? buildCropMarksElements() : []),
          h(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #E7E1D5",
                borderRadius: "24px",
                padding: isFrame ? "18px 20px 18px 20px" : "20px",
                gap: isFrame ? "12px" : "0px",
                boxShadow: "0 8px 20px -10px rgba(28, 25, 23, 0.10)",
              },
            },
            h("img", {
              src: qrImg.dataUri,
              width: qrWidth,
              height: qrHeight,
              style: {
                width: `${qrWidth}px`,
                height: `${qrHeight}px`,
              },
            }),
            isFrame
              ? h(
                  "div",
                  {
                    style: {
                      width: `${qrWidth}px`,
                      height: "42px",
                      borderRadius: "10px",
                      backgroundColor: accent.light.solid,
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "17px",
                      fontWeight: 800,
                      letterSpacing: "0.14em",
                    },
                  },
                  "SCAN ME"
                )
              : null
          )
        )
      )
    )
  );
}

async function renderOgPng(element, outputPath) {
  const svg = await satori(element, {
    width: 1200,
    height: 630,
    fonts: FONTS,
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1200 },
  });
  const pngData = resvg.render();
  fs.writeFileSync(outputPath, pngData.asPng());
}

function getLandingVariant(page) {
  if (page.slug === "qr-code-with-logo") return "logo";
  if (page.slug === "qr-code-with-text") return "frame";
  if (page.slug === "print-qr-code-generator" || page.slug === "svg-qr-code-generator")
    return "print";
  if (page.slug === "qr-code-generator-for-business") return "rounded";
  if (page.slug === "custom-qr-code-generator") return "rounded";
  if (page.preset?.moduleShape === "dots") return "dots";
  if (page.preset?.moduleShape === "rounded") return "rounded";
  return "default";
}

function resolveGuideAccent(guide) {
  const primarySlug = guide.relatedTools?.[0];
  const primaryTool = primarySlug
    ? landingPages.find((p) => p.slug === primarySlug)
    : undefined;
  if (primaryTool) {
    return getLandingAccent(primaryTool.kind, primaryTool.type);
  }
  return QR_COLOR_CONFIG.vcard;
}

const staticCards = [
  {
    file: path.join(OUT_OG_DIR, "home.png"),
    title: "Free QR Code Generator",
    subtitle:
      "Permanent static QR codes built in your browser—zero paywalls, zero trackers, free SVG and print PDF, even offline.",
    qrPayload: "https://generateaqrcode.online",
    accent: QR_COLOR_CONFIG.vcard,
    variant: "rounded",
    footerLabel: "100% client-side, works offline",
  },
  {
    file: path.join(OUT_OG_DIR, "guides.png"),
    title: "QR Code Guides & Print Best Practices",
    subtitle:
      "Plain-English guides on print sizing, error correction, contrast ratios, static vs dynamic codes, and QR security.",
    qrPayload: "https://generateaqrcode.online/guides",
    accent: QR_COLOR_CONFIG.url,
    variant: "default",
    footerLabel: `${guides.length} practical guides`,
  },
  {
    file: path.join(OUT_OG_DIR, "how-it-works.png"),
    title: "Built Inside Your Browser",
    subtitle:
      "See how QR codes are built, checked, and exported locally on your device—and verify offline with Airplane Mode.",
    qrPayload: "https://generateaqrcode.online/how-it-works",
    accent: QR_COLOR_CONFIG.wifi,
    variant: "default",
    footerLabel: "Zero server requests",
  },
  {
    file: path.join(OUT_OG_DIR, "about.png"),
    title: "Quiet Utility, Built to Last",
    subtitle:
      "The thinking behind GenerateAQRCode and Code Media Labs—our multidisciplinary brand, software, and media studio.",
    qrPayload: "https://generateaqrcode.online/about",
    accent: QR_COLOR_CONFIG.whatsapp,
    variant: "logo",
    footerLabel: "Crafted by Code Media Labs",
  },
  {
    file: path.join(OUT_OG_DIR, "privacy.png"),
    title: "Zero Tracking, Zero Stored Data",
    subtitle:
      "Auditable privacy policy with our complete browser storage inventory. Zero cookies, zero analytics, and on-device execution.",
    qrPayload: "https://generateaqrcode.online/privacy",
    accent: QR_COLOR_CONFIG.phone,
    variant: "default",
    footerLabel: "No cookies, no analytics",
  },
  {
    file: path.join(OUT_OG_DIR, "terms.png"),
    title: "Free Commercial Use & Terms",
    subtitle:
      "Plain-English terms for GenerateAQRCode.online covering unlimited commercial use, ownership, acceptable use, and print proofing.",
    qrPayload: "https://generateaqrcode.online/terms",
    accent: QR_COLOR_CONFIG.text,
    variant: "default",
    footerLabel: "Unlimited commercial use",
  },
];

let count = 0;

for (const card of staticCards) {
  await renderOgPng(buildOgElement(card), card.file);
  count++;
}

for (const page of landingPages) {
  const accent = getLandingAccent(page.kind, page.type);
  const el = buildOgElement({
    title: page.h1,
    subtitle: page.cardBlurb,
    qrPayload: `https://generateaqrcode.online/${page.slug}`,
    accent,
    variant: getLandingVariant(page),
    footerLabel: "Free static QR, never expires",
  });
  await renderOgPng(el, path.join(OUT_OG_DIR, `${page.slug}.png`));
  count++;
}

for (const guide of guides) {
  const accent = resolveGuideAccent(guide);
  const el = buildOgElement({
    title: guide.h1,
    subtitle: guide.description,
    qrPayload: `https://generateaqrcode.online/guides/${guide.slug}`,
    accent,
    variant: "default",
    footerLabel: `QR Handbook — ${guide.minutes} min read`,
  });
  await renderOgPng(el, path.join(OUT_OG_GUIDES_DIR, `${guide.slug}.png`));
  count++;
}

console.log(`✓ Generated ${count} Open Graph PNG cards (1200×630) in public/og/.`);
