import type { QrStyle, EyeShape, LogoStyle, LogoShape } from "./types";

export interface BoundingBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface LogoPlate {
  x: number;
  y: number;
  w: number;
  h: number;
  shape: LogoShape;
  fill: string;
}

export interface FrameBand {
  side: "top" | "bottom" | "left" | "right";
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  bandColor: string;
  textColor: string;
  font: "sans" | "mono";
  fontSize: number;
  /** Rotation angle in degrees for SVG/canvas text transform */
  rotation: number;
  textX: number;
  textY: number;
}

export interface LogoPlacement {
  x: number;
  y: number;
  w: number;
  h: number;
  dataUrl: string;
  shape: "square" | "rounded" | "circle";
  aspect: number;
}

export interface Scene {
  /** Total scene dimensions in module units */
  viewBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  /** Inner QR bounds (including quiet zone margin) in module units */
  qrBounds: BoundingBox;
  /** Actual QR matrix module count (e.g. 21, 25, 29) */
  matrixSize: number;
  margin: number;
  fg: string;
  bg: string;
  /** Corner eye fill color (defaults to fg when custom eyeColor is unset) */
  eyeColor: string;
  transparentBg: boolean;
  /** SVG path "d" for all data modules combined */
  modulesPath: string;
  /** SVG path "d" for finder patterns (outer rings + inner dots) */
  eyesPath: string;
  /** Outer frame bands (top/bottom/left/right) if configured */
  frameBands: FrameBand[];
  frameOuterRadius: number;
  /** Center logo info if configured */
  logo: LogoPlacement | null;
  /** Optional solid backing plate behind the logo */
  logoPlate: LogoPlate | null;
  /** Excavated area where data modules were removed */
  excavatedBox: BoundingBox | null;
}

/** Check if a module cell (r, c) is part of any of the 3 finder patterns */
export function isFinderPattern(r: number, c: number, size: number): boolean {
  // Top-left
  if (r >= 0 && r < 7 && c >= 0 && c < 7) return true;
  // Top-right
  if (r >= 0 && r < 7 && c >= size - 7 && c < size) return true;
  // Bottom-left
  if (r >= size - 7 && r < size && c >= 0 && c < 7) return true;
  return false;
}

/** Check if cell falls within an excavated logo bounding box */
function isInsideBox(r: number, c: number, box: BoundingBox | null): boolean {
  if (!box) return false;
  return c >= box.x && c < box.x + box.w && r >= box.y && r < box.y + box.h;
}

/** Generate SVG path for a rectangle with optional rounded corners */
export function roundedRectPath(x: number, y: number, w: number, h: number, r: number): string {
  if (r <= 0.001) {
    return `M${x},${y}h${w}v${h}h${-w}z`;
  }
  const rad = Math.min(r, w / 2, h / 2);
  return `M${x + rad},${y} ` +
    `h${w - 2 * rad} ` +
    `a${rad},${rad} 0 0 1 ${rad},${rad} ` +
    `v${h - 2 * rad} ` +
    `a${rad},${rad} 0 0 1 ${-rad},${rad} ` +
    `h${-(w - 2 * rad)} ` +
    `a${rad},${rad} 0 0 1 ${-rad},${-rad} ` +
    `v${-(h - 2 * rad)} ` +
    `a${rad},${rad} 0 0 1 ${rad},${-rad}z`;
}

/** Generate SVG path for a circle */
export function circlePath(cx: number, cy: number, r: number): string {
  return `M${cx - r},${cy} ` +
    `a${r},${r} 0 1 0 ${2 * r},0 ` +
    `a${r},${r} 0 1 0 ${-2 * r},0z`;
}

/** Generate SVG path for a jewel/diamond module inside a 1x1 cell with high scan contrast */
export function diamondPath(x: number, y: number): string {
  const c = 0.36;
  return (
    `M${x + c},${y}` +
    `L${x + 1 - c},${y}` +
    `L${x + 1},${y + c}` +
    `L${x + 1},${y + 1 - c}` +
    `L${x + 1 - c},${y + 1}` +
    `L${x + c},${y + 1}` +
    `L${x},${y + 1 - c}` +
    `L${x},${y + c}z`
  );
}

/** Generate SVG path for a leaf/petal rectangle (top-left & bottom-right rounded) */
export function leafRectPath(x: number, y: number, w: number, h: number, r: number): string {
  const rad = Math.min(r, w / 2, h / 2);
  return (
    `M${x + rad},${y}` +
    `L${x + w},${y}` +
    `L${x + w},${y + h - rad}` +
    `a${rad},${rad} 0 0 1 ${-rad},${rad}` +
    `L${x},${y + h}` +
    `L${x},${y + rad}` +
    `a${rad},${rad} 0 0 1 ${rad},${-rad}z`
  );
}

/** Build path for an eye / finder pattern (7x7 outer ring + 3x3 inner dot) */
function buildEyePath(originX: number, originY: number, shape: EyeShape): string {
  const parts: string[] = [];
  if (shape === "circle") {
    const cx = originX + 3.5;
    const cy = originY + 3.5;
    parts.push(circlePath(cx, cy, 3.5));
    parts.push(circlePath(cx, cy, 2.5));
    parts.push(circlePath(cx, cy, 1.5));
  } else if (shape === "leaf") {
    parts.push(leafRectPath(originX, originY, 7, 7, 2.2));
    parts.push(leafRectPath(originX + 1, originY + 1, 5, 5, 1.4));
    parts.push(leafRectPath(originX + 2, originY + 2, 3, 3, 0.9));
  } else if (shape === "rounded") {
    const outerR = 1.8;
    const innerR = 1.0;
    parts.push(roundedRectPath(originX, originY, 7, 7, outerR));
    parts.push(roundedRectPath(originX + 1, originY + 1, 5, 5, innerR));
    parts.push(roundedRectPath(originX + 2, originY + 2, 3, 3, 1.0));
  } else {
    parts.push(`M${originX},${originY}h7v7h-7z`);
    parts.push(`M${originX + 1},${originY + 1}h5v5h-5z`);
    parts.push(`M${originX + 2},${originY + 2}h3v3h-3z`);
  }
  return parts.join(" ");
}

/** Calculate logo placement in module units */
export function calculateLogoPlacement(
  matrixSize: number,
  margin: number,
  logo: LogoStyle | null
): { logo: LogoPlacement | null; excavatedBox: BoundingBox | null } {
  if (!logo || !logo.dataUrl) {
    return { logo: null, excavatedBox: null };
  }

  const clampedScale = Math.max(0.1, Math.min(0.35, logo.scale || 0.22));
  const qrInnerSize = matrixSize;
  const logoTargetW = qrInnerSize * clampedScale;
  const aspect = Math.max(0.2, Math.min(5, logo.aspect || 1));

  let w = logoTargetW;
  let h = logoTargetW / aspect;

  // Make sure neither dimension exceeds 35% of QR
  const maxDim = qrInnerSize * 0.35;
  if (h > maxDim) {
    h = maxDim;
    w = h * aspect;
  }
  if (w > maxDim) {
    w = maxDim;
    h = w / aspect;
  }

  // Center coordinate inside the matrix (0..matrixSize)
  const cx = matrixSize / 2;
  const cy = matrixSize / 2;

  const x = margin + cx - w / 2;
  const y = margin + cy - h / 2;

  let excavatedBox: BoundingBox | null = null;
  if (logo.excavate) {
    // Excavate symmetrically in matrix coordinate space with configurable breathing room,
    // especially vertical padding so QR modules don't crowd the top/bottom of the logo.
    const paddingMode = logo.padding || "balanced";
    const [padX, padY] =
      paddingMode === "compact"
        ? [0.55, 0.75]
        : paddingMode === "generous"
          ? [1.15, 1.55]
          : [0.85, 1.25];
    const minCol = Math.max(0, Math.floor(cx - w / 2 - padX));
    const maxCol = Math.min(matrixSize, Math.ceil(cx + w / 2 + padX));
    const minRow = Math.max(0, Math.floor(cy - h / 2 - padY));
    const maxRow = Math.min(matrixSize, Math.ceil(cy + h / 2 + padY));
    excavatedBox = {
      x: minCol,
      y: minRow,
      w: maxCol - minCol,
      h: maxRow - minRow,
    };
  }

  return {
    logo: {
      x,
      y,
      w,
      h,
      dataUrl: logo.dataUrl,
      shape: logo.shape,
      aspect,
    },
    excavatedBox,
  };
}

export function buildScene(
  matrix: boolean[][],
  style: QrStyle
): Scene {
  const matrixSize = matrix.length;
  const margin = Math.max(0, Math.min(10, style.margin));
  const { fg, bg, eyeColor, transparentBg, moduleShape, eyeShape, frame } = style;

  // 1. Logo & Excavation
  const { logo, excavatedBox } = calculateLogoPlacement(matrixSize, margin, style.logo);
  const resolvedEyeColor = eyeColor?.trim() ? eyeColor : fg;
  const logoPlate: LogoPlate | null =
    logo && style.logo?.plate
      ? {
          x: logo.x - 0.35,
          y: logo.y - 0.35,
          w: logo.w + 0.7,
          h: logo.h + 0.7,
          shape: logo.shape,
          fill: transparentBg ? "#ffffff" : bg,
        }
      : null;

  // 2. Finder Pattern Paths
  // Top-left: (margin, margin)
  // Top-right: (margin + matrixSize - 7, margin)
  // Bottom-left: (margin, margin + matrixSize - 7)
  const eyeParts = [
    buildEyePath(margin, margin, eyeShape),
    buildEyePath(margin + matrixSize - 7, margin, eyeShape),
    buildEyePath(margin, margin + matrixSize - 7, eyeShape),
  ];
  const eyesPath = eyeParts.join(" ");

  // 3. Data Modules Path
  const moduleParts: string[] = [];
  const radius = moduleShape === "rounded" ? 0.35 : 0;

  for (let r = 0; r < matrixSize; r++) {
    for (let c = 0; c < matrixSize; c++) {
      if (!matrix[r][c]) continue;

      // Skip finder patterns
      if (isFinderPattern(r, c, matrixSize)) continue;

      // Skip excavated logo area
      if (isInsideBox(r, c, excavatedBox)) continue;

      const modX = margin + c;
      const modY = margin + r;

      if (moduleShape === "dots") {
        moduleParts.push(circlePath(modX + 0.5, modY + 0.5, 0.42));
      } else if (moduleShape === "rounded") {
        moduleParts.push(roundedRectPath(modX, modY, 1, 1, radius));
      } else if (moduleShape === "diamond") {
        moduleParts.push(diamondPath(modX, modY));
      } else if (moduleShape === "leaf") {
        moduleParts.push(leafRectPath(modX, modY, 1, 1, 0.45));
      } else {
        // Standard square module
        moduleParts.push(`M${modX},${modY}h1v1h-1z`);
      }
    }
  }
  const modulesPath = moduleParts.join(" ");

  // 4. Inner QR bounds in module units
  const qrTotalSize = matrixSize + 2 * margin;
  const qrBounds: BoundingBox = {
    x: 0,
    y: 0,
    w: qrTotalSize,
    h: qrTotalSize,
  };

  // 5. Frame bands (Top, Bottom, Left, Right)
  const frameBands: FrameBand[] = [];
  const textScale = Math.max(0.6, Math.min(1.6, frame.textScale || 1));
  const bandThickness = Math.max(2.5, Math.min(8, 3.8 * textScale));
  const fontSize = bandThickness * 0.48;

  let extraTop = 0;
  let extraBottom = 0;
  let extraLeft = 0;
  let extraRight = 0;

  const topText = frame.top?.trim() || "";
  const bottomText = frame.bottom?.trim() || "";
  const leftText = frame.left?.trim() || "";
  const rightText = frame.right?.trim() || "";

  if (topText) extraTop = bandThickness;
  if (bottomText) extraBottom = bandThickness;
  if (leftText) extraLeft = bandThickness;
  if (rightText) extraRight = bandThickness;

  const sceneX = -extraLeft;
  const sceneY = -extraTop;
  const sceneW = qrTotalSize + extraLeft + extraRight;
  const sceneH = qrTotalSize + extraTop + extraBottom;

  if (topText) {
    frameBands.push({
      side: "top",
      x: sceneX,
      y: -extraTop,
      w: sceneW,
      h: extraTop,
      text: topText,
      bandColor: frame.bandColor,
      textColor: frame.textColor,
      font: frame.font,
      fontSize,
      rotation: 0,
      textX: sceneX + sceneW / 2,
      textY: -extraTop / 2,
    });
  }

  if (bottomText) {
    frameBands.push({
      side: "bottom",
      x: sceneX,
      y: qrTotalSize,
      w: sceneW,
      h: extraBottom,
      text: bottomText,
      bandColor: frame.bandColor,
      textColor: frame.textColor,
      font: frame.font,
      fontSize,
      rotation: 0,
      textX: sceneX + sceneW / 2,
      textY: qrTotalSize + extraBottom / 2,
    });
  }

  if (leftText) {
    frameBands.push({
      side: "left",
      x: -extraLeft,
      y: 0,
      w: extraLeft,
      h: qrTotalSize,
      text: leftText,
      bandColor: frame.bandColor,
      textColor: frame.textColor,
      font: frame.font,
      fontSize,
      rotation: -90,
      textX: -extraLeft / 2,
      textY: qrTotalSize / 2,
    });
  }

  if (rightText) {
    frameBands.push({
      side: "right",
      x: qrTotalSize,
      y: 0,
      w: extraRight,
      h: qrTotalSize,
      text: rightText,
      bandColor: frame.bandColor,
      textColor: frame.textColor,
      font: frame.font,
      fontSize,
      rotation: 90,
      textX: qrTotalSize + extraRight / 2,
      textY: qrTotalSize / 2,
    });
  }

  const frameOuterRadius = frame.rounded && (topText || bottomText || leftText || rightText) ? 1.5 : 0;

  return {
    viewBox: {
      x: sceneX,
      y: sceneY,
      width: sceneW,
      height: sceneH,
    },
    qrBounds,
    matrixSize,
    margin,
    fg,
    bg,
    eyeColor: resolvedEyeColor,
    transparentBg,
    modulesPath,
    eyesPath,
    frameBands,
    frameOuterRadius,
    logo,
    logoPlate,
    excavatedBox,
  };
}
