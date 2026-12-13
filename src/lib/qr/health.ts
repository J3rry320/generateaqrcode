import type { QrStyle, Ecc } from "./types";
import { ECC_RECOVERY } from "./types";

export interface ScanHealthIssue {
  severity: "error" | "warning" | "info";
  title: string;
  description: string;
}

export interface ScanHealthReport {
  isScannable: boolean;
  contrastRatio: number;
  isInverted: boolean;
  minPrintSizeCm: number;
  recommendedDistanceCm: number;
  issues: ScanHealthIssue[];
}

/** Parse hex color string to RGB [0..255] */
export function hexToRgb(hex: string): [number, number, number] {
  let clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    clean = clean.split("").map((c) => c + c).join("");
  }
  if (clean.length !== 6) {
    return [0, 0, 0];
  }
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return [0, 0, 0];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/** Calculate relative luminance according to WCAG 2.1 specs */
export function relativeLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/** Calculate contrast ratio between two hex colors (range: 1..21) */
export function getContrastRatio(hex1: string, hex2: string): number {
  const [r1, g1, b1] = hexToRgb(hex1);
  const [r2, g2, b2] = hexToRgb(hex2);
  const l1 = relativeLuminance(r1, g1, b1);
  const l2 = relativeLuminance(r2, g2, b2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function evaluateScanHealth(matrixSize: number, style: QrStyle): ScanHealthReport {
  const issues: ScanHealthIssue[] = [];

  // 1. Contrast & Inversion
  const effectiveBg = style.transparentBg ? "#ffffff" : style.bg;
  const fgL = relativeLuminance(...hexToRgb(style.fg));
  const bgL = style.transparentBg ? 1.0 : relativeLuminance(...hexToRgb(style.bg));
  const contrast = getContrastRatio(style.fg, effectiveBg);
  const eyeContrast = style.eyeColor
    ? getContrastRatio(style.eyeColor, effectiveBg)
    : contrast;
  const isInverted = fgL > bgL;

  if (contrast < 2.5) {
    issues.push({
      severity: "error",
      title: "Extremely low contrast",
      description: `Contrast ratio is ${contrast.toFixed(1)}:1 (minimum recommended is 4.0:1). Phone cameras will fail to recognize the code.`,
    });
  } else if (contrast < 4.0) {
    issues.push({
      severity: "warning",
      title: "Low color contrast",
      description: `Contrast ratio is ${contrast.toFixed(1)}:1. Scanning may fail under poor lighting or on budget smartphone cameras.`,
    });
  }

  if (style.eyeColor && eyeContrast < 3.5) {
    issues.push({
      severity: "warning",
      title: "Low corner eye contrast",
      description: `Corner eye contrast is ${eyeContrast.toFixed(1)}:1. Darker corner eyes help phone cameras lock on faster.`,
    });
  }

  if (isInverted) {
    issues.push({
      severity: "warning",
      title: "Inverted color scheme",
      description: "The code is lighter than the background. Some built-in camera apps cannot scan inverted QR codes.",
    });
  }

  // 2. Margin (Quiet zone)
  if (style.margin < 2) {
    issues.push({
      severity: "warning",
      title: "Narrow quiet zone",
      description: "The margin around the code is under 2 modules. Adjacent text or patterns may interfere with camera scanning.",
    });
  }

  // 3. Logo & Damage Resistance
  if (style.logo && style.logo.dataUrl) {
    const scale = style.logo.scale || 0.22;
    const logoAreaFraction = Math.pow(scale, 2);
    const budget = ECC_RECOVERY[style.ecc as Ecc] || 0.15;

    if (style.ecc === "L" || style.ecc === "M") {
      issues.push({
        severity: "warning",
        title: "Increase damage resistance for logo",
        description: `Current damage resistance is ${style.ecc === "L" ? "Low" : "Medium"}. Switch to High (Q) or Maximum (H) so the logo does not corrupt data.`,
      });
    }

    if (logoAreaFraction > budget * 0.8) {
      issues.push({
        severity: "warning",
        title: "Logo is large",
        description: "The logo covers a large portion of the data area. Reduce logo size if scanning feels slow.",
      });
    }
  }

  // 4. Print sizing & Distance
  // Each module should be at least ~0.4 mm when printed.
  const totalModules = matrixSize + 2 * style.margin;
  const minPrintSizeCm = Math.max(2.0, Math.round((totalModules * 0.04) * 10) / 10);
  // Scanning distance ≈ 10x the physical code width
  const recommendedDistanceCm = Math.round(minPrintSizeCm * 10);

  const isScannable = !issues.some((i) => i.severity === "error");

  return {
    isScannable,
    contrastRatio: Math.round(contrast * 10) / 10,
    isInverted,
    minPrintSizeCm,
    recommendedDistanceCm,
    issues,
  };
}
