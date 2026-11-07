"use client";

import React, { useState } from "react";
import type { Scene } from "@/lib/qr/scene";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Segmented } from "@/components/ui/Segmented";
import { renderSceneToCanvas } from "@/lib/qr/render-canvas";
import { addDpiToBlob } from "@/lib/qr/png-phys";
import { exportSceneToPdf } from "@/lib/qr/pdf";

export interface PrintDialogProps {
  open: boolean;
  onClose: () => void;
  scene: Scene;
}

const PRESETS = [
  { label: "2 cm (Business Card)", cm: 2.0 },
  { label: "3 cm (Table Tent / Tag)", cm: 3.0 },
  { label: "5 cm (Flyer / Brochure)", cm: 5.0 },
  { label: "10 cm (Poster / Sign)", cm: 10.0 },
];

export const PrintDialog: React.FC<PrintDialogProps> = ({ open, onClose, scene }) => {
  const [sizeCm, setSizeCm] = useState<number>(3.0);
  const [dpi, setDpi] = useState<number>(300);
  const [format, setFormat] = useState<"png" | "pdf">("pdf");
  const [cropMarks, setCropMarks] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // Calculate pixel size for PNG
  // 1 inch = 2.54 cm. inches = sizeCm / 2.54. pixels = inches * dpi
  const inches = sizeCm / 2.54;
  const pixelDimension = Math.round(inches * dpi);

  const handleDownload = async () => {
    setIsExporting(true);
    try {
      if (format === "pdf") {
        const sizeMm = sizeCm * 10;
        const blob = await exportSceneToPdf(scene, {
          sizeMm,
          cropMarks,
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `qrcode-${sizeCm}cm-print.pdf`;
        a.click();
        URL.revokeObjectURL(url);
      } else {
        // High-res PNG with embedded pHYs chunk
        const { toBlob } = await renderSceneToCanvas(scene, {
          pixelSize: pixelDimension,
        });
        const originalBlob = await toBlob("image/png");
        const highDpiBlob = await addDpiToBlob(originalBlob, dpi);
        const url = URL.createObjectURL(highDpiBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `qrcode-${sizeCm}cm-${dpi}dpi.png`;
        a.click();
        URL.revokeObjectURL(url);
      }
      onClose();
    } catch (err) {
      console.error("Print export failed:", err);
      alert("Failed to export print file. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Print-Ready Export"
      description="Output pixel-precise vector PDF or high-DPI raster images matching exact physical centimetre specifications."
    >
      <div className="flex flex-col gap-5 text-sm">
        {/* Format toggle */}
        <Segmented<"png" | "pdf">
          label="Output File Format"
          value={format}
          onChange={(f) => setFormat(f)}
          options={[
            { value: "pdf", label: "Vector PDF (Commercial Print)" },
            { value: "png", label: "High-DPI PNG (Canva / InDesign)" },
          ]}
        />

        {/* Physical Size Presets */}
        <div className="flex flex-col gap-1.5">
          <label className="font-medium text-neutral-800 dark:text-neutral-200">
            Physical Width (Centimeters)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.cm}
                type="button"
                onClick={() => setSizeCm(p.cm)}
                className={`py-2 px-3 text-xs rounded-xl border transition-colors text-left cursor-pointer ${
                  sizeCm === p.cm
                    ? "bg-[#141414] text-[#fafaf9] dark:bg-[#f7f7f6] dark:text-[#121212] border-[#141414] dark:border-[#f7f7f6] font-semibold"
                    : "border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#202020]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-neutral-500">Custom size (cm):</span>
            <input
              type="number"
              min="1.5"
              max="50"
              step="0.5"
              value={sizeCm}
              onChange={(e) => setSizeCm(parseFloat(e.target.value) || 2.0)}
              className="w-24 px-2.5 py-1 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#181818] text-[#141414] dark:text-[#f7f7f6] focus:outline-none focus:ring-1 focus:ring-[#141414] dark:focus:ring-[#f7f7f6]"
            />
            <span className="text-xs text-neutral-400 font-mono">
              = {(sizeCm / 2.54).toFixed(2)} inches
            </span>
          </div>
        </div>

        {/* PDF Specific options */}
        {format === "pdf" && (
          <label className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={cropMarks}
              onChange={(e) => setCropMarks(e.target.checked)}
              className="w-4 h-4 rounded border-neutral-300 dark:border-neutral-700 accent-[#141414] dark:accent-[#f7f7f6] cursor-pointer"
            />
            <span>Include printer crop marks &amp; trim boundary</span>
          </label>
        )}

        {format === "png" && (
          <div className="flex flex-col gap-2">
            <Segmented<string>
              label="Resolution"
              value={String(dpi)}
              onChange={(v) => setDpi(parseInt(v, 10))}
              options={[
                { value: "300", label: "300 DPI (Standard Print)" },
                { value: "600", label: "600 DPI (Ultra Sharp)" },
              ]}
            />
            <div className="p-2.5 rounded-xl bg-neutral-100 dark:bg-[#202020] border border-neutral-200 dark:border-neutral-700 text-xs flex justify-between font-mono">
              <span className="text-neutral-500">Output pixel dimension:</span>
              <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                {pixelDimension} × {pixelDimension} px
              </span>
            </div>
            <p className="text-[11px] text-neutral-500">
              Includes embedded PNG pHYs header so Canva, InDesign, and Word place this image at exactly {sizeCm} cm.
            </p>
          </div>
        )}

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-neutral-200 dark:border-neutral-800">
          <Button variant="ghost" onClick={onClose} disabled={isExporting}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleDownload} disabled={isExporting}>
            {isExporting ? "Exporting..." : `Download ${format.toUpperCase()}`}
          </Button>
        </div>
      </div>
    </Dialog>
  );
};
