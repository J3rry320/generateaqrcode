import { describe, it, expect, beforeEach } from "vitest";
import { ALL_TYPES, PRIMARY_TYPES, SECONDARY_TYPES } from "../types-meta";
import { PRESETS } from "../StylePresets";
import { GENERATOR_LEVELS, normalizeGeneratorLevel } from "../ModeSwitch";
import { shouldShowMobileDock } from "../MobilePreviewDock";
import { COLOR_PAIR_PRESETS, STARTER_THEMES } from "../CustomizeWorkspace";
import {
  getTypeAccent,
  getLandingAccent,
  QR_COLOR_CONFIG,
  QR_FOREGROUND_SWATCHES,
  QR_BACKGROUND_SWATCHES,
} from "@/lib/accents";
import { SITE } from "@/lib/site";
import {
  SAMPLE_DATA,
  getSamplePayload,
  deriveQrName,
  saveQrCode,
  getSavedQrCodes,
  deleteSavedQrCode,
  renameSavedQrCode,
  toggleBookmarkQrCode,
  clearSavedQrCodes,
  loadSavedItemIntoDraft,
  loadDraftState,
} from "@/lib/qr/saved-codes";
import { DEFAULT_STYLE } from "@/lib/qr/types";
import { buildPayload } from "@/lib/qr/payloads";

// Simple in-memory Storage mock for Node environment
function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
}

describe("generator-units", () => {
  beforeEach(() => {
    if (typeof window === "undefined") {
      const win = globalThis as unknown as Record<string, unknown>;
      win.window = globalThis;
      win.localStorage = createMemoryStorage();
      win.sessionStorage = createMemoryStorage();
      if (!win.dispatchEvent) {
        win.dispatchEvent = () => true;
      }
    } else {
      window.localStorage.clear();
      window.sessionStorage.clear();
    }
  });

  it("includes all 9 QR types with primary and secondary separation", () => {
    expect(ALL_TYPES.length).toBe(9);
    expect(PRIMARY_TYPES.length).toBe(5);
    expect(SECONDARY_TYPES.length).toBe(4);
    expect([...PRIMARY_TYPES, ...SECONDARY_TYPES].sort()).toEqual(
      ALL_TYPES.map((t) => t.type).sort()
    );
  });

  it("provides 6 distinct style presets and valid starter themes", () => {
    expect(PRESETS.length).toBe(6);
    const ids = PRESETS.map((p) => p.id);
    expect(ids).toEqual(["classic", "rounded", "dots", "soft", "diamond", "leaf"]);
    expect(STARTER_THEMES.length).toBeGreaterThanOrEqual(4);
    for (const theme of STARTER_THEMES) {
      expect(theme.fg).toMatch(/^#[0-9a-f]{6}$/i);
      expect(theme.bg).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it("produces valid non-empty sample payloads for all 9 QR types", () => {
    for (const meta of ALL_TYPES) {
      const sampleData = SAMPLE_DATA[meta.type];
      const result = buildPayload(meta.type, sampleData as never);
      expect(result.payload).toBeTruthy();
      expect(Object.keys(result.errors).length).toBe(0);
      expect(getSamplePayload(meta.type)).toBe(result.payload);
    }
  });

  it("saves, deduplicates, renames, bookmarks, and deletes QR codes in localStorage", () => {
    clearSavedQrCodes();
    expect(getSavedQrCodes()).toEqual([]);

    const item1 = saveQrCode({
      type: "url",
      data: { url: "https://example.com/menu" },
      payload: "https://example.com/menu",
      style: DEFAULT_STYLE,
      saved: false,
    });

    expect(item1.name).toBe("example.com/menu");
    expect(item1.saved).toBe(false);
    expect(getSavedQrCodes().length).toBe(1);

    // Saving identical payload + type updates existing entry rather than duplicating
    const item1Updated = saveQrCode({
      type: "url",
      data: { url: "https://example.com/menu" },
      payload: "https://example.com/menu",
      style: { ...DEFAULT_STYLE, fg: "#112233" },
      saved: true,
    });
    expect(item1Updated.id).toBe(item1.id);
    expect(item1Updated.saved).toBe(true);
    expect(item1Updated.style.fg).toBe("#112233");
    expect(getSavedQrCodes().length).toBe(1);

    // Rename
    renameSavedQrCode(item1.id, "Cafe Menu QR");
    expect(getSavedQrCodes()[0].name).toBe("Cafe Menu QR");

    // Toggle bookmark
    toggleBookmarkQrCode(item1.id);
    expect(getSavedQrCodes()[0].saved).toBe(false);

    // Load into draft
    loadSavedItemIntoDraft(getSavedQrCodes()[0]);
    const draft = loadDraftState();
    expect(draft?.type).toBe("url");
    expect(draft?.formData.url.url).toBe("https://example.com/menu");
    expect(draft?.style?.fg).toBe("#112233");

    // Delete
    deleteSavedQrCode(item1.id);
    expect(getSavedQrCodes().length).toBe(0);
  });

  it("derives readable default names per QR type", () => {
    expect(
      deriveQrName("wifi", SAMPLE_DATA.wifi, getSamplePayload("wifi"))
    ).toBe("Wi-Fi: GuestWiFi");
    expect(
      deriveQrName("vcard", SAMPLE_DATA.vcard, getSamplePayload("vcard"))
    ).toBe("Alex Morgan");
  });

  it("defines 3 progressive generation levels and normalizes legacy aliases", () => {
    expect(GENERATOR_LEVELS.map((l) => l.value)).toEqual([
      "simple",
      "customize",
      "studio",
    ]);
    expect(GENERATOR_LEVELS.map((l) => l.shortLabel)).toEqual([
      "Quick",
      "Style",
      "Studio",
    ]);
    expect(normalizeGeneratorLevel("quick")).toBe("simple");
    expect(normalizeGeneratorLevel("simple")).toBe("simple");
    expect(normalizeGeneratorLevel("customize")).toBe("customize");
    expect(normalizeGeneratorLevel("editor")).toBe("studio");
    expect(normalizeGeneratorLevel("studio")).toBe("studio");
    expect(normalizeGeneratorLevel("unknown", "customize")).toBe("customize");
    expect(normalizeGeneratorLevel(null, "simple")).toBe("simple");
  });

  it("provides valid color pair presets and centralized studio/support URLs", () => {
    expect(COLOR_PAIR_PRESETS.length).toBeGreaterThanOrEqual(4);
    for (const pair of COLOR_PAIR_PRESETS) {
      expect(pair.fg).toMatch(/^#[0-9a-f]{6}$/i);
      expect(pair.bg).toMatch(/^#[0-9a-f]{6}$/i);
    }
    expect(SITE.creator.name).toBe("Code Media Labs");
    expect(SITE.creator.workUrl).toBe("https://codemedialabs.in");
    expect(SITE.creator.contactUrl).toBe("https://codemedialabs.in/contact");
    expect(SITE.creator.supportUrl).toBe(
      "https://buymeacoffee.com/jerrysatpathy"
    );
  });

  it("maps all 9 QR types and feature pages to unique solid light and dark color configs", () => {
    const lightSolids = new Set<string>();
    const darkSolids = new Set<string>();

    for (const meta of ALL_TYPES) {
      const theme = getTypeAccent(meta.type);
      expect(QR_COLOR_CONFIG[theme.key]).toBeDefined();
      expect(theme.light.solid).toMatch(/^#[0-9a-f]{6}$/i);
      expect(theme.dark.solid).toMatch(/^#[0-9a-f]{6}$/i);
      expect(theme.qrInk).toMatch(/^#[0-9a-f]{6}$/i);
      lightSolids.add(theme.light.solid);
      darkSolids.add(theme.dark.solid);
      expect(getLandingAccent("type", meta.type).key).toBe(theme.key);
    }

    expect(lightSolids.size).toBe(ALL_TYPES.length);
    expect(darkSolids.size).toBe(ALL_TYPES.length);

    const featureTheme = getLandingAccent("feature", "url");
    expect(featureTheme.key).toBe("feature");
    expect(lightSolids.has(featureTheme.light.solid)).toBe(false);
    expect(darkSolids.has(featureTheme.dark.solid)).toBe(false);
    expect(QR_FOREGROUND_SWATCHES.length).toBe(5);
    expect(QR_BACKGROUND_SWATCHES.length).toBe(5);
  });

  it("shows the mobile preview dock only inside the generator section above the inline preview", () => {
    // Hidden before IntersectionObserver finishes initial measurement
    expect(
      shouldShowMobileDock({
        hasObserved: false,
        isGeneratorInView: true,
        hasReachedOrPassedInlinePreview: false,
        isTinyKeyboardViewport: false,
        isSheetOpen: false,
      })
    ).toBe(false);

    // Visible while editing inside generator section above inline preview
    expect(
      shouldShowMobileDock({
        hasObserved: true,
        isGeneratorInView: true,
        hasReachedOrPassedInlinePreview: false,
        isTinyKeyboardViewport: false,
        isSheetOpen: false,
      })
    ).toBe(true);

    // Hidden once inline preview card enters view or has scrolled past
    expect(
      shouldShowMobileDock({
        hasObserved: true,
        isGeneratorInView: true,
        hasReachedOrPassedInlinePreview: true,
        isTinyKeyboardViewport: false,
        isSheetOpen: false,
      })
    ).toBe(false);

    // Hidden once scrolled away from the generator section
    expect(
      shouldShowMobileDock({
        hasObserved: true,
        isGeneratorInView: false,
        hasReachedOrPassedInlinePreview: false,
        isTinyKeyboardViewport: false,
        isSheetOpen: false,
      })
    ).toBe(false);

    // Hidden when preview sheet is open or landscape keyboard crushes viewport height
    expect(
      shouldShowMobileDock({
        hasObserved: true,
        isGeneratorInView: true,
        hasReachedOrPassedInlinePreview: false,
        isTinyKeyboardViewport: true,
        isSheetOpen: false,
      })
    ).toBe(false);
    expect(
      shouldShowMobileDock({
        hasObserved: true,
        isGeneratorInView: true,
        hasReachedOrPassedInlinePreview: false,
        isTinyKeyboardViewport: false,
        isSheetOpen: true,
      })
    ).toBe(false);
  });
});
