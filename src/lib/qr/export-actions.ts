import type { Scene } from "@/lib/qr/scene";
import { renderSvg } from "@/lib/qr/render-svg";
import { renderSceneToCanvas } from "@/lib/qr/render-canvas";
import { exportSceneToPdf } from "@/lib/qr/pdf";

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadScenePng(
  scene: Scene,
  filenamePrefix: string,
  pixelSize = 1024
): Promise<void> {
  const { toBlob } = await renderSceneToCanvas(scene, { pixelSize });
  const blob = await toBlob("image/png");
  triggerBlobDownload(blob, `${filenamePrefix}-${pixelSize}px.png`);
}

export function downloadSceneSvg(scene: Scene, filenamePrefix: string): void {
  const svgStr = renderSvg(scene, { xmlDeclaration: true });
  const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
  triggerBlobDownload(blob, `${filenamePrefix}-vector.svg`);
}

export async function downloadSceneWebp(
  scene: Scene,
  filenamePrefix: string,
  pixelSize = 1024
): Promise<void> {
  const { toBlob } = await renderSceneToCanvas(scene, { pixelSize });
  const blob = await toBlob("image/webp", 0.95);
  triggerBlobDownload(blob, `${filenamePrefix}-${pixelSize}px.webp`);
}

export async function downloadScenePdf(
  scene: Scene,
  filenamePrefix: string,
  options: { sizeMm?: number; cropMarks?: boolean } = {}
): Promise<void> {
  const blob = await exportSceneToPdf(scene, {
    sizeMm: options.sizeMm ?? 50,
    cropMarks: options.cropMarks ?? false,
  });
  triggerBlobDownload(blob, `${filenamePrefix}-vector.pdf`);
}

export async function copyScenePngToClipboard(
  scene: Scene,
  pixelSize = 1024
): Promise<boolean> {
  const { toBlob } = await renderSceneToCanvas(scene, { pixelSize });
  const blob = await toBlob("image/png");
  if (typeof ClipboardItem !== "undefined" && navigator.clipboard) {
    await navigator.clipboard.write([
      new ClipboardItem({ "image/png": blob }),
    ]);
    return true;
  }
  return false;
}
