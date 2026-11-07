import type { Scene } from "./scene";
import { renderSvg } from "./render-svg";

export interface PdfExportOptions {
  /** Physical target size of the QR code in millimeters (e.g. 30 for 3cm) */
  sizeMm?: number;
  /** Whether to add professional printing crop marks */
  cropMarks?: boolean;
}

export async function exportSceneToPdf(
  scene: Scene,
  options: PdfExportOptions = {}
): Promise<Blob> {
  const qrSizeMm = options.sizeMm || 40;
  const withCropMarks = !!options.cropMarks;

  // Margin around the code for crop marks (10mm on each side if crop marks enabled)
  const marginMm = withCropMarks ? 10 : 0;
  const totalWidthMm = qrSizeMm + marginMm * 2;
  const totalHeightMm = (qrSizeMm * (scene.viewBox.height / scene.viewBox.width)) + marginMm * 2;

  // 1. Lazy load jsPDF and svg2pdf.js
  const { jsPDF } = await import("jspdf");
  const { svg2pdf } = await import("svg2pdf.js");

  const doc = new jsPDF({
    orientation: totalWidthMm > totalHeightMm ? "landscape" : "portrait",
    unit: "mm",
    format: [totalWidthMm, totalHeightMm],
    compress: true,
  });

  // 2. Parse SVG string into DOM element
  const svgString = renderSvg(scene, {
    dimension: `${qrSizeMm}mm`,
    xmlDeclaration: false,
  });

  const parser = new DOMParser();
  const svgDoc = parser.parseFromString(svgString, "image/svg+xml");
  const svgElem = svgDoc.documentElement;

  // 3. Render vector SVG onto PDF page
  await svg2pdf(svgElem, doc, {
    x: marginMm,
    y: marginMm,
    width: qrSizeMm,
    height: qrSizeMm * (scene.viewBox.height / scene.viewBox.width),
  });

  // 4. Draw professional crop marks if requested
  if (withCropMarks) {
    const markLen = 5; // 5mm mark length
    const offset = 2;  // 2mm distance from trim boundary
    const x1 = marginMm;
    const y1 = marginMm;
    const x2 = marginMm + qrSizeMm;
    const y2 = marginMm + (qrSizeMm * (scene.viewBox.height / scene.viewBox.width));

    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.15); // Fine hairline stroke for print shops

    // Top-left marks
    doc.line(x1 - offset - markLen, y1, x1 - offset, y1);
    doc.line(x1, y1 - offset - markLen, x1, y1 - offset);

    // Top-right marks
    doc.line(x2 + offset, y1, x2 + offset + markLen, y1);
    doc.line(x2, y1 - offset - markLen, x2, y1 - offset);

    // Bottom-left marks
    doc.line(x1 - offset - markLen, y2, x1 - offset, y2);
    doc.line(x1, y2 + offset, x1, y2 + offset + markLen);

    // Bottom-right marks
    doc.line(x2 + offset, y2, x2 + offset + markLen, y2);
    doc.line(x2, y2 + offset, x2, y2 + offset + markLen);
  }

  return doc.output("blob");
}
