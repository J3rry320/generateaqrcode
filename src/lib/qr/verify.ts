export interface VerificationResult {
  scannable: boolean;
  decodedText: string | null;
  engine: "barcode-detector" | "jsqr" | null;
  matchesPayload: boolean;
  message: string;
}

// Type declaration for native BarcodeDetector API (supported in Chromium and Safari iOS 17+)
interface DetectedBarcode {
  rawValue: string;
  format: string;
}

declare class BarcodeDetector {
  constructor(options?: { formats: string[] });
  static getSupportedFormats(): Promise<string[]>;
  detect(image: ImageBitmapSource): Promise<DetectedBarcode[]>;
}

export async function verifyCanvasScannability(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  expectedPayload: string
): Promise<VerificationResult> {
  const width = canvas.width;
  const height = canvas.height;

  // 1. Try native BarcodeDetector if available
  if (typeof window !== "undefined" && "BarcodeDetector" in window) {
    try {
      const detector = new BarcodeDetector({ formats: ["qr_code"] });
      // OffscreenCanvas or HTMLCanvasElement can be passed to detect
      const results = await detector.detect(canvas as unknown as ImageBitmapSource);
      if (results && results.length > 0) {
        const decoded = results[0].rawValue;
        const matches = decoded === expectedPayload;
        return {
          scannable: true,
          decodedText: decoded,
          engine: "barcode-detector",
          matchesPayload: matches,
          message: matches
            ? "Verified scannable: instantly read by phone camera engine."
            : "Scannable, but decoded text differs slightly from payload.",
        };
      }
    } catch {
      // Fallback to jsQR below
    }
  }

  // 2. Fallback to lazy jsQR
  try {
    const { default: jsQR } = await import("jsqr");

    let imageData: ImageData | null = null;
    if (canvas instanceof OffscreenCanvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) imageData = ctx.getImageData(0, 0, width, height);
    } else if (typeof document !== "undefined") {
      const ctx = (canvas as HTMLCanvasElement).getContext("2d");
      if (ctx) imageData = ctx.getImageData(0, 0, width, height);
    }

    if (!imageData) {
      return {
        scannable: false,
        decodedText: null,
        engine: null,
        matchesPayload: false,
        message: "Could not read canvas pixel data for verification.",
      };
    }

    const code = jsQR(imageData.data, imageData.width, imageData.height, {
      inversionAttempts: "dontInvert",
    });

    if (code && code.data) {
      const matches = code.data === expectedPayload;
      return {
        scannable: true,
        decodedText: code.data,
        engine: "jsqr",
        matchesPayload: matches,
        message: matches
          ? "Verified scannable: decoded in-browser with 100% match."
          : "Scannable, but decoded content differs from source payload.",
      };
    }
  } catch (err) {
    console.warn("jsQR verification error:", err);
  }

  return {
    scannable: false,
    decodedText: null,
    engine: null,
    matchesPayload: false,
    message: "Scanning check could not decode this code. Try increasing contrast or reducing logo size.",
  };
}
