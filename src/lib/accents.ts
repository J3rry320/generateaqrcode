import type { QrType } from "@/content/types";

export type QrThemeKey = QrType | "feature";

export interface ThemeSwatchTokens {
  solid: string;
  solidHover: string;
  solidFg: string;
  softBg: string;
  softBorder: string;
}

export interface QrColorConfigEntry {
  key: QrThemeKey;
  name: string;
  light: ThemeSwatchTokens;
  dark: ThemeSwatchTokens;
  /** Solid background & text for showcase scenes and cards (no gradients or opacity mud) */
  surfaceSoft: string;
  /** Solid icon container background & foreground */
  iconBg: string;
  /** Solid active tab pill styling */
  tabActive: string;
  /** Solid color indicator dot */
  dotBg: string;
  /** Accessible dark ink hex for mini QR previews */
  qrInk: string;
  /** Solid frame label pill background for mini QR previews */
  frameBg: string;
}

export const QR_COLOR_CONFIG: Record<QrThemeKey, QrColorConfigEntry> = {
  url: {
    key: "url",
    name: "Cobalt Blue",
    light: {
      solid: "#2563EB",
      solidHover: "#1D4ED8",
      solidFg: "#FFFFFF",
      softBg: "#EFF6FF",
      softBorder: "#BFDBFE",
    },
    dark: {
      solid: "#60A5FA",
      solidHover: "#93C5FD",
      solidFg: "#0F172A",
      softBg: "#172554",
      softBorder: "#1E40AF",
    },
    surfaceSoft: "bg-blue-50 dark:bg-blue-950",
    iconBg: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100",
    tabActive:
      "bg-blue-600 text-white border-blue-600 dark:bg-blue-400 dark:text-slate-950 dark:border-blue-400",
    dotBg: "bg-blue-600 dark:bg-blue-400",
    qrInk: "#1E3A8A",
    frameBg: "#2563EB",
  },
  text: {
    key: "text",
    name: "Amber Gold",
    light: {
      solid: "#B45309",
      solidHover: "#92400E",
      solidFg: "#FFFFFF",
      softBg: "#FFFBEB",
      softBorder: "#FDE68A",
    },
    dark: {
      solid: "#FBBF24",
      solidHover: "#FCD34D",
      solidFg: "#1C1917",
      softBg: "#451A03",
      softBorder: "#92400E",
    },
    surfaceSoft: "bg-amber-50 dark:bg-amber-950",
    iconBg: "bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100",
    tabActive:
      "bg-amber-700 text-white border-amber-700 dark:bg-amber-400 dark:text-stone-950 dark:border-amber-400",
    dotBg: "bg-amber-600 dark:bg-amber-400",
    qrInk: "#78350F",
    frameBg: "#B45309",
  },
  wifi: {
    key: "wifi",
    name: "Teal",
    light: {
      solid: "#0F766E",
      solidHover: "#115E59",
      solidFg: "#FFFFFF",
      softBg: "#F0FDFA",
      softBorder: "#99F6E4",
    },
    dark: {
      solid: "#2DD4BF",
      solidHover: "#5EEAD4",
      solidFg: "#042F2E",
      softBg: "#134E4A",
      softBorder: "#0F766E",
    },
    surfaceSoft: "bg-teal-50 dark:bg-teal-950",
    iconBg: "bg-teal-100 text-teal-900 dark:bg-teal-900 dark:text-teal-100",
    tabActive:
      "bg-teal-700 text-white border-teal-700 dark:bg-teal-400 dark:text-teal-950 dark:border-teal-400",
    dotBg: "bg-teal-600 dark:bg-teal-400",
    qrInk: "#115E59",
    frameBg: "#0F766E",
  },
  vcard: {
    key: "vcard",
    name: "Indigo",
    light: {
      solid: "#4F46E5",
      solidHover: "#4338CA",
      solidFg: "#FFFFFF",
      softBg: "#EEF2FF",
      softBorder: "#C7D2FE",
    },
    dark: {
      solid: "#818CF8",
      solidHover: "#A5B4FC",
      solidFg: "#0F172A",
      softBg: "#1E1B4B",
      softBorder: "#3730A3",
    },
    surfaceSoft: "bg-indigo-50 dark:bg-indigo-950",
    iconBg: "bg-indigo-100 text-indigo-900 dark:bg-indigo-900 dark:text-indigo-100",
    tabActive:
      "bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-400 dark:text-slate-950 dark:border-indigo-400",
    dotBg: "bg-indigo-600 dark:bg-indigo-400",
    qrInk: "#312E81",
    frameBg: "#4F46E5",
  },
  whatsapp: {
    key: "whatsapp",
    name: "Emerald",
    light: {
      solid: "#047857",
      solidHover: "#065F46",
      solidFg: "#FFFFFF",
      softBg: "#ECFDF5",
      softBorder: "#A7F3D0",
    },
    dark: {
      solid: "#34D399",
      solidHover: "#6EE7B7",
      solidFg: "#022C22",
      softBg: "#064E3B",
      softBorder: "#047857",
    },
    surfaceSoft: "bg-emerald-50 dark:bg-emerald-950",
    iconBg: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100",
    tabActive:
      "bg-emerald-700 text-white border-emerald-700 dark:bg-emerald-400 dark:text-emerald-950 dark:border-emerald-400",
    dotBg: "bg-emerald-600 dark:bg-emerald-400",
    qrInk: "#065F46",
    frameBg: "#047857",
  },
  email: {
    key: "email",
    name: "Crimson Rose",
    light: {
      solid: "#E11D48",
      solidHover: "#BE123C",
      solidFg: "#FFFFFF",
      softBg: "#FFF1F2",
      softBorder: "#FECDD3",
    },
    dark: {
      solid: "#FB7185",
      solidHover: "#FDA4AF",
      solidFg: "#1C1917",
      softBg: "#4C0519",
      softBorder: "#9F1239",
    },
    surfaceSoft: "bg-rose-50 dark:bg-rose-950",
    iconBg: "bg-rose-100 text-rose-900 dark:bg-rose-900 dark:text-rose-100",
    tabActive:
      "bg-rose-600 text-white border-rose-600 dark:bg-rose-400 dark:text-stone-950 dark:border-rose-400",
    dotBg: "bg-rose-600 dark:bg-rose-400",
    qrInk: "#881337",
    frameBg: "#E11D48",
  },
  phone: {
    key: "phone",
    name: "Ocean Sky",
    light: {
      solid: "#0369A1",
      solidHover: "#075985",
      solidFg: "#FFFFFF",
      softBg: "#F0F9FF",
      softBorder: "#BAE6FD",
    },
    dark: {
      solid: "#38BDF8",
      solidHover: "#7DD3FC",
      solidFg: "#082F49",
      softBg: "#0C4A6E",
      softBorder: "#0369A1",
    },
    surfaceSoft: "bg-sky-50 dark:bg-sky-950",
    iconBg: "bg-sky-100 text-sky-900 dark:bg-sky-900 dark:text-sky-100",
    tabActive:
      "bg-sky-700 text-white border-sky-700 dark:bg-sky-400 dark:text-sky-950 dark:border-sky-400",
    dotBg: "bg-sky-600 dark:bg-sky-400",
    qrInk: "#0C4A6E",
    frameBg: "#0369A1",
  },
  sms: {
    key: "sms",
    name: "Royal Violet",
    light: {
      solid: "#7C3AED",
      solidHover: "#6D28D9",
      solidFg: "#FFFFFF",
      softBg: "#F5F3FF",
      softBorder: "#DDD6FE",
    },
    dark: {
      solid: "#A78BFA",
      solidHover: "#C4B5FD",
      solidFg: "#0F172A",
      softBg: "#2E1065",
      softBorder: "#5B21B6",
    },
    surfaceSoft: "bg-violet-50 dark:bg-violet-950",
    iconBg: "bg-violet-100 text-violet-900 dark:bg-violet-900 dark:text-violet-100",
    tabActive:
      "bg-violet-600 text-white border-violet-600 dark:bg-violet-400 dark:text-slate-950 dark:border-violet-400",
    dotBg: "bg-violet-600 dark:bg-violet-400",
    qrInk: "#4C1D95",
    frameBg: "#7C3AED",
  },
  event: {
    key: "event",
    name: "Terracotta Orange",
    light: {
      solid: "#C2410C",
      solidHover: "#9A3412",
      solidFg: "#FFFFFF",
      softBg: "#FFF7ED",
      softBorder: "#FED7AA",
    },
    dark: {
      solid: "#FB923C",
      solidHover: "#FDBA74",
      solidFg: "#1C1917",
      softBg: "#431407",
      softBorder: "#9A3412",
    },
    surfaceSoft: "bg-orange-50 dark:bg-orange-950",
    iconBg: "bg-orange-100 text-orange-900 dark:bg-orange-900 dark:text-orange-100",
    tabActive:
      "bg-orange-700 text-white border-orange-700 dark:bg-orange-400 dark:text-stone-950 dark:border-orange-400",
    dotBg: "bg-orange-600 dark:bg-orange-400",
    qrInk: "#7C2D12",
    frameBg: "#C2410C",
  },
  feature: {
    key: "feature",
    name: "Plum Fuchsia",
    light: {
      solid: "#A21CAF",
      solidHover: "#86198F",
      solidFg: "#FFFFFF",
      softBg: "#FDF4FF",
      softBorder: "#F5D0FE",
    },
    dark: {
      solid: "#E879F9",
      solidHover: "#F0ABFC",
      solidFg: "#1C1917",
      softBg: "#4A044E",
      softBorder: "#86198F",
    },
    surfaceSoft: "bg-fuchsia-50 dark:bg-fuchsia-950",
    iconBg: "bg-fuchsia-100 text-fuchsia-900 dark:bg-fuchsia-900 dark:text-fuchsia-100",
    tabActive:
      "bg-fuchsia-700 text-white border-fuchsia-700 dark:bg-fuchsia-400 dark:text-stone-950 dark:border-fuchsia-400",
    dotBg: "bg-fuchsia-600 dark:bg-fuchsia-400",
    qrInk: "#701A75",
    frameBg: "#A21CAF",
  },
};

export const QR_FOREGROUND_SWATCHES: readonly string[] = [
  "#1E3A8A", // Cobalt
  "#0F766E", // Teal
  "#4338CA", // Indigo
  "#9F1239", // Rose
  "#065F46", // Emerald
];

export const QR_BACKGROUND_SWATCHES: readonly string[] = [
  "#FFFFFF", // Pure White
  "#EFF6FF", // Ice Blue
  "#F0FDFA", // Mint Cream
  "#FFFBEB", // Warm Cream
  "#F5F3FF", // Soft Lilac
];

export function getTypeAccent(type: QrType): QrColorConfigEntry {
  return QR_COLOR_CONFIG[type] || QR_COLOR_CONFIG.url;
}

export function getLandingAccent(
  kind: "type" | "feature",
  type: QrType
): QrColorConfigEntry {
  if (kind === "feature") {
    return QR_COLOR_CONFIG.feature;
  }
  return getTypeAccent(type);
}
