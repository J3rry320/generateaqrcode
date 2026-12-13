import type { QrType } from "@/content/types";

export type { QrType };

export type Ecc = "L" | "M" | "Q" | "H";
export type ModuleShape = "square" | "rounded" | "dots" | "diamond" | "leaf";
export type EyeShape = "square" | "rounded" | "circle" | "leaf";
export type FrameSide = "top" | "bottom" | "left" | "right";
export type FrameFont = "sans" | "mono";
export type LogoShape = "square" | "rounded" | "circle";
export type LogoPadding = "compact" | "balanced" | "generous";

export interface FrameStyle {
  top: string;
  bottom: string;
  left: string;
  right: string;
  bandColor: string;
  textColor: string;
  font: FrameFont;
  /** 0.6 – 1.6, relative band thickness / text size. */
  textScale: number;
  /** Rounded outer corners. */
  rounded: boolean;
}

export interface LogoStyle {
  /** data: URL – never leaves the browser. */
  dataUrl: string;
  /** Natural aspect ratio (w / h). */
  aspect: number;
  /** Logo width as a fraction of the QR symbol width (0.1 – 0.35). */
  scale: number;
  shape: LogoShape;
  /** Clear modules behind the logo. */
  excavate: boolean;
  /** Spacing around the logo in module grid. */
  padding?: LogoPadding;
  /** Optional solid backing plate behind the logo. */
  plate?: boolean;
}

export interface QrStyle {
  fg: string;
  bg: string;
  /** Optional custom color for the 3 corner finder eyes; falls back to fg when omitted. */
  eyeColor?: string;
  transparentBg: boolean;
  moduleShape: ModuleShape;
  eyeShape: EyeShape;
  /** Quiet zone in modules. */
  margin: number;
  ecc: Ecc;
  frame: FrameStyle;
  logo: LogoStyle | null;
  /** Output width in pixels for screen exports. */
  size: number;
}

export const DEFAULT_FRAME: FrameStyle = {
  top: "",
  bottom: "",
  left: "",
  right: "",
  bandColor: "#111827",
  textColor: "#ffffff",
  font: "sans",
  textScale: 1,
  rounded: true,
};

export const DEFAULT_STYLE: QrStyle = {
  fg: "#000000",
  bg: "#ffffff",
  transparentBg: false,
  moduleShape: "square",
  eyeShape: "square",
  margin: 4,
  ecc: "M",
  frame: DEFAULT_FRAME,
  logo: null,
  size: 1024,
};

/** Approximate share of codewords each ECC level can restore. */
export const ECC_RECOVERY: Record<Ecc, number> = { L: 0.07, M: 0.15, Q: 0.25, H: 0.3 };

export const ECC_LABEL: Record<Ecc, string> = {
  L: "Low",
  M: "Medium",
  Q: "High",
  H: "Maximum",
};
