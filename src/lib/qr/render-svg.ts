import type { Scene, FrameBand } from "./scene";

export interface SvgRenderOptions {
  /** If specified, overrides the default pixel size with a physical string (e.g. "40mm", "2in") */
  dimension?: string;
  /** Pixel size for width/height attributes (default: 1024) */
  pixelSize?: number;
  /** Whether to include XML declaration header <?xml ... ?> (useful for standalone .svg file downloads) */
  xmlDeclaration?: boolean;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderFrameBand(band: FrameBand): string {
  const fontFamily = band.font === "mono" ? "ui-monospace, monospace" : "system-ui, -apple-system, sans-serif";
  const escapedText = escapeXml(band.text);

  const rect = `<rect x="${band.x}" y="${band.y}" width="${band.w}" height="${band.h}" fill="${band.bandColor}" />`;

  const transform = band.rotation !== 0 ? ` transform="rotate(${band.rotation}, ${band.textX}, ${band.textY})"` : "";
  const textElem = `<text x="${band.textX}" y="${band.textY}" font-family="${fontFamily}" font-weight="700" font-size="${band.fontSize}" fill="${band.textColor}" text-anchor="middle" dominant-baseline="central"${transform}>${escapedText}</text>`;

  return `${rect}\n    ${textElem}`;
}

export function renderSvg(scene: Scene, options: SvgRenderOptions = {}): string {
  const { viewBox, fg, bg, eyeColor, transparentBg, modulesPath, eyesPath, frameBands, logo, logoPlate } = scene;
  const vbStr = `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`;

  const widthAttr = options.dimension ? ` width="${options.dimension}"` : options.pixelSize ? ` width="${options.pixelSize}"` : "";
  const heightAttr = options.dimension ? ` height="${options.dimension}"` : options.pixelSize ? ` height="${options.pixelSize}"` : "";

  const lines: string[] = [];

  if (options.xmlDeclaration) {
    lines.push(`<?xml version="1.0" encoding="UTF-8"?>`);
  }

  lines.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${vbStr}"${widthAttr}${heightAttr} shape-rendering="geometricPrecision">`);

  // Defs (for clips or filters if needed)
  if (logo && logo.shape !== "square") {
    lines.push(`  <defs>`);
    if (logo.shape === "circle") {
      const cx = logo.x + logo.w / 2;
      const cy = logo.y + logo.h / 2;
      const r = Math.min(logo.w, logo.h) / 2;
      lines.push(`    <clipPath id="qr-logo-clip"><circle cx="${cx}" cy="${cy}" r="${r}" /></clipPath>`);
    } else if (logo.shape === "rounded") {
      const r = Math.min(logo.w, logo.h) * 0.2;
      lines.push(`    <clipPath id="qr-logo-clip"><rect x="${logo.x}" y="${logo.y}" width="${logo.w}" height="${logo.h}" rx="${r}" ry="${r}" /></clipPath>`);
    }
    lines.push(`  </defs>`);
  }

  // Background rect
  if (!transparentBg) {
    lines.push(`  <rect x="${viewBox.x}" y="${viewBox.y}" width="${viewBox.width}" height="${viewBox.height}" fill="${bg}" />`);
  }

  // Frame bands (behind or alongside)
  if (frameBands.length > 0) {
    lines.push(`  <g class="qr-frame-bands">`);
    for (const band of frameBands) {
      lines.push(`    ${renderFrameBand(band)}`);
    }
    lines.push(`  </g>`);
  }

  // Finder pattern eyes (evenodd fill rule so outer ring cutout works perfectly)
  if (eyesPath) {
    lines.push(`  <path class="qr-eyes" fill="${eyeColor || fg}" fill-rule="evenodd" d="${eyesPath}" />`);
  }

  // Data modules
  if (modulesPath) {
    lines.push(`  <path class="qr-modules" fill="${fg}" d="${modulesPath}" />`);
  }

  // Optional logo backing plate
  if (logoPlate) {
    if (logoPlate.shape === "circle") {
      const cx = logoPlate.x + logoPlate.w / 2;
      const cy = logoPlate.y + logoPlate.h / 2;
      const r = Math.min(logoPlate.w, logoPlate.h) / 2;
      lines.push(`  <circle class="qr-logo-plate" cx="${cx}" cy="${cy}" r="${r}" fill="${logoPlate.fill}" />`);
    } else if (logoPlate.shape === "rounded") {
      const r = Math.min(logoPlate.w, logoPlate.h) * 0.22;
      lines.push(`  <rect class="qr-logo-plate" x="${logoPlate.x}" y="${logoPlate.y}" width="${logoPlate.w}" height="${logoPlate.h}" rx="${r}" ry="${r}" fill="${logoPlate.fill}" />`);
    } else {
      lines.push(`  <rect class="qr-logo-plate" x="${logoPlate.x}" y="${logoPlate.y}" width="${logoPlate.w}" height="${logoPlate.h}" fill="${logoPlate.fill}" />`);
    }
  }

  // Logo
  if (logo) {
    // Clear logo background plate if not transparent and not excavated
    const clipAttr = logo.shape !== "square" ? ` clip-path="url(#qr-logo-clip)"` : "";
    lines.push(`  <g class="qr-logo"${clipAttr}>`);
    lines.push(`    <image href="${escapeXml(logo.dataUrl)}" x="${logo.x}" y="${logo.y}" width="${logo.w}" height="${logo.h}" preserveAspectRatio="xMidYMid meet" />`);
    lines.push(`  </g>`);
  }

  lines.push(`</svg>`);

  return lines.join("\n");
}
