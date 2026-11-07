import { describe, it, expect } from "vitest";
import { encodeQr } from "../encode";
import { buildScene, isFinderPattern } from "../scene";
import { renderSvg } from "../render-svg";
import { evaluateScanHealth, getContrastRatio } from "../health";
import { injectPngDpi } from "../png-phys";
import { DEFAULT_STYLE } from "../types";

describe("QR Core Engine", () => {
  it("encodes text to matrix without errors", () => {
    const res = encodeQr("https://example.com", "M");
    expect(res.matrix.length).toBeGreaterThanOrEqual(21);
    expect(res.matrix[0].length).toBe(res.matrix.length);
    expect(res.version).toBeGreaterThanOrEqual(1);
  });

  it("identifies finder pattern module cells accurately", () => {
    const size = 21;
    // Top-left finder pattern
    expect(isFinderPattern(0, 0, size)).toBe(true);
    expect(isFinderPattern(6, 6, size)).toBe(true);
    // Data cell outside finder
    expect(isFinderPattern(10, 10, size)).toBe(false);
    // Top-right finder pattern
    expect(isFinderPattern(0, 15, size)).toBe(true);
    // Bottom-left finder pattern
    expect(isFinderPattern(15, 0, size)).toBe(true);
  });

  it("builds vector scene with quiet zone margin and frame bands", () => {
    const { matrix } = encodeQr("https://generateaqrcode.online", "M");
    const scene = buildScene(matrix, {
      ...DEFAULT_STYLE,
      margin: 4,
      frame: {
        ...DEFAULT_STYLE.frame,
        bottom: "SCAN ME",
        top: "FREE WI-FI",
      },
    });

    expect(scene.frameBands.length).toBe(2);
    expect(scene.frameBands.find((b) => b.side === "bottom")?.text).toBe("SCAN ME");
    expect(scene.frameBands.find((b) => b.side === "top")?.text).toBe("FREE WI-FI");
    expect(scene.viewBox.width).toBeGreaterThan(scene.matrixSize);
    expect(scene.modulesPath.length).toBeGreaterThan(10);
    expect(scene.eyesPath.length).toBeGreaterThan(10);
  });

  it("renders valid standalone SVG with correct attributes", () => {
    const { matrix } = encodeQr("https://codemedialabs.in", "Q");
    const scene = buildScene(matrix, DEFAULT_STYLE);
    const svg = renderSvg(scene, { xmlDeclaration: true, pixelSize: 512 });

    expect(svg).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(svg).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
    expect(svg).toContain('width="512"');
    expect(svg).toContain('class="qr-eyes"');
    expect(svg).toContain('class="qr-modules"');
    expect(svg).toContain("</svg>");
  });

  it("computes accurate contrast ratios and detects inverted colors", () => {
    const blackWhiteContrast = getContrastRatio("#000000", "#ffffff");
    expect(blackWhiteContrast).toBeCloseTo(21, 0);

    const lowContrast = getContrastRatio("#666666", "#777777");
    expect(lowContrast).toBeLessThan(2.0);

    const reportBad = evaluateScanHealth(25, {
      ...DEFAULT_STYLE,
      fg: "#cccccc",
      bg: "#ffffff",
    });
    expect(reportBad.isScannable).toBe(false);
    expect(reportBad.issues.some((i) => i.severity === "error")).toBe(true);

    const reportGood = evaluateScanHealth(25, DEFAULT_STYLE);
    expect(reportGood.isScannable).toBe(true);
    expect(reportGood.contrastRatio).toBeGreaterThan(15);
  });

  it("injects valid PNG pHYs chunk for 300 DPI", () => {
    // Construct a minimal dummy PNG: Signature (8 bytes) + IHDR (25 bytes) + IEND (12 bytes)
    const dummyPng = new Uint8Array([
      // Signature
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
      // IHDR (length: 13)
      0x00, 0x00, 0x00, 0x0d,
      0x49, 0x48, 0x44, 0x52, // "IHDR"
      0x00, 0x00, 0x00, 0x01, // width: 1
      0x00, 0x00, 0x00, 0x01, // height: 1
      0x08, 0x06, 0x00, 0x00, 0x00,
      0x1f, 0x15, 0xc4, 0x89, // CRC
      // IEND
      0x00, 0x00, 0x00, 0x00,
      0x49, 0x45, 0x4e, 0x44, // "IEND"
      0xae, 0x42, 0x60, 0x82,
    ]);

    const modified = injectPngDpi(dummyPng, 300);
    expect(modified.length).toBe(dummyPng.length + 21); // exactly 21 bytes for pHYs chunk
    // Verify "pHYs" appears right after IHDR at offset 37 (4 bytes type)
    const typeStr = String.fromCharCode(
      modified[37],
      modified[38],
      modified[39],
      modified[40]
    );
    expect(typeStr).toBe("pHYs");
  });
});
