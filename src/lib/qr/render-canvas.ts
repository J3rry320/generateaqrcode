import type { Scene } from "./scene";

export interface CanvasRenderOptions {
  pixelSize?: number;
}

export interface RenderCanvasResult {
  canvas: HTMLCanvasElement | OffscreenCanvas;
  toBlob: (mimeType?: "image/png" | "image/webp", quality?: number) => Promise<Blob>;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load logo image"));
    img.src = src;
  });
}

export async function renderSceneToCanvas(
  scene: Scene,
  options: CanvasRenderOptions = {}
): Promise<RenderCanvasResult> {
  const { viewBox, fg, bg, eyeColor, transparentBg, modulesPath, eyesPath, frameBands, logo, logoPlate } = scene;
  const targetSize = options.pixelSize || 1024;

  const maxSceneDim = Math.max(viewBox.width, viewBox.height);
  const scale = targetSize / maxSceneDim;

  const canvasWidth = Math.round(viewBox.width * scale);
  const canvasHeight = Math.round(viewBox.height * scale);

  let canvas: HTMLCanvasElement | OffscreenCanvas;
  let ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null = null;

  if (typeof OffscreenCanvas !== "undefined") {
    canvas = new OffscreenCanvas(canvasWidth, canvasHeight);
    ctx = canvas.getContext("2d");
  } else if (typeof document !== "undefined") {
    canvas = document.createElement("canvas");
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    ctx = canvas.getContext("2d");
  } else {
    throw new Error("Canvas rendering requires browser or OffscreenCanvas support.");
  }

  if (!ctx) {
    throw new Error("Could not acquire 2D rendering context.");
  }

  // Set crisp image smoothing off for sharp QR module edges
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Translate by -viewBox.x, -viewBox.y so origin matches (0, 0) in canvas
  ctx.save();
  ctx.scale(scale, scale);
  ctx.translate(-viewBox.x, -viewBox.y);

  // 1. Background
  if (!transparentBg) {
    ctx.fillStyle = bg;
    ctx.fillRect(viewBox.x, viewBox.y, viewBox.width, viewBox.height);
  }

  // 2. Frame bands
  for (const band of frameBands) {
    ctx.fillStyle = band.bandColor;
    ctx.fillRect(band.x, band.y, band.w, band.h);

    ctx.save();
    ctx.fillStyle = band.textColor;
    ctx.font = `bold ${band.fontSize}px ${band.font === "mono" ? "ui-monospace, monospace" : "system-ui, -apple-system, sans-serif"}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.translate(band.textX, band.textY);
    if (band.rotation !== 0) {
      ctx.rotate((band.rotation * Math.PI) / 180);
    }
    ctx.fillText(band.text, 0, 0);
    ctx.restore();
  }

  // 3. Eyes (finder patterns)
  if (eyesPath) {
    ctx.fillStyle = eyeColor || fg;
    const path = new Path2D(eyesPath);
    ctx.fill(path, "evenodd");
  }

  // 4. Modules
  if (modulesPath) {
    ctx.fillStyle = fg;
    const path = new Path2D(modulesPath);
    ctx.fill(path);
  }

  // 5. Optional logo backing plate
  if (logoPlate) {
    ctx.save();
    ctx.fillStyle = logoPlate.fill;
    if (logoPlate.shape === "circle") {
      const cx = logoPlate.x + logoPlate.w / 2;
      const cy = logoPlate.y + logoPlate.h / 2;
      const r = Math.min(logoPlate.w, logoPlate.h) / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, 2 * Math.PI);
      ctx.fill();
    } else if (logoPlate.shape === "rounded") {
      const r = Math.min(logoPlate.w, logoPlate.h) * 0.22;
      ctx.beginPath();
      ctx.roundRect(logoPlate.x, logoPlate.y, logoPlate.w, logoPlate.h, r);
      ctx.fill();
    } else {
      ctx.fillRect(logoPlate.x, logoPlate.y, logoPlate.w, logoPlate.h);
    }
    ctx.restore();
  }

  // 6. Logo
  if (logo && logo.dataUrl) {
    try {
      const img = await loadImage(logo.dataUrl);
      ctx.save();
      if (logo.shape === "circle") {
        const cx = logo.x + logo.w / 2;
        const cy = logo.y + logo.h / 2;
        const r = Math.min(logo.w, logo.h) / 2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, 2 * Math.PI);
        ctx.clip();
      } else if (logo.shape === "rounded") {
        const r = Math.min(logo.w, logo.h) * 0.2;
        ctx.beginPath();
        ctx.roundRect(logo.x, logo.y, logo.w, logo.h, r);
        ctx.clip();
      }
      ctx.drawImage(img, logo.x, logo.y, logo.w, logo.h);
      ctx.restore();
    } catch (e) {
      console.warn("Logo failed to render to canvas:", e);
    }
  }

  ctx.restore();

  const toBlob = async (
    mimeType: "image/png" | "image/webp" = "image/png",
    quality = 0.95
  ): Promise<Blob> => {
    if (canvas instanceof OffscreenCanvas) {
      return canvas.convertToBlob({ type: mimeType, quality });
    }
    return new Promise((resolve, reject) => {
      (canvas as HTMLCanvasElement).toBlob(
        (b) => {
          if (b) resolve(b);
          else reject(new Error("Failed to export canvas to blob"));
        },
        mimeType,
        quality
      );
    });
  };

  return { canvas, toBlob };
}
