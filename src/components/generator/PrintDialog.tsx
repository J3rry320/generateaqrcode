"use client";

import React, { useState } from "react";
import type { Scene } from "@/lib/qr/scene";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Segmented } from "@/components/ui/Segmented";
import { Checkbox } from "@/components/ui/Checkbox";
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
      description="Output pixel-precise vector PDF or high-DPI raster images matching exact physical specifications."
    >
      <div className="flex flex-col gap-5 text-sm">
        <Segmented<"png" | "pdf">
          label="Output Format"
          value={format}
          onChange={(f) => setFormat(f)}
          options={[
            { value: "pdf", label: "Vector PDF (Commercial Print)" },
            { value: "png", label: "High-DPI PNG (Canva / InDesign)" },
          ]}
        />

        <div className="flex flex-col gap-1.5">
          <label className="font-medium text-fg">
            Print width
          </label>
          <div className="grid grid-cols-2 gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.cm}
                type="button"
                onClick={() => setSizeCm(p.cm)}
                className={`py-2 px-3 text-xs rounded-xl border transition-colors text-left cursor-pointer ${
                  sizeCm === p.cm
                    ? "border-primary bg-type-soft text-fg font-semibold ring-1 ring-primary"
                    : "border-border text-fg hover:bg-surface-hover"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-xs text-muted">Custom size (cm):</span>
            <input
              type="number"
              min="1.5"
              max="50"
              step="0.5"
              value={sizeCm}
              onChange={(e) => setSizeCm(parseFloat(e.target.value) || 2.0)}
              className="w-24 min-h-[38px] sm:min-h-0 px-2.5 py-1 text-base sm:text-xs rounded-lg border border-border bg-surface text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <span className="text-xs text-muted font-mono">
              = {(sizeCm / 2.54).toFixed(2)} inches
            </span>
          </div>
        </div>

        {format === "pdf" && (
          <Checkbox
            checked={cropMarks}
            onChange={setCropMarks}
            label="Include printer crop marks & trim boundary"
          />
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
            <div className="p-2.5 rounded-xl bg-surface-subtle border border-border text-xs flex justify-between font-mono">
              <span className="text-muted">Pixel dimension:</span>
              <span className="font-semibold text-fg">
                {pixelDimension} × {pixelDimension} px
              </span>
            </div>
            <p className="text-xs text-muted">
              Includes embedded PNG pHYs header so design tools import at exactly {sizeCm} cm.
            </p>
          </div>
        )}

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-border">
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
