"use client";

import React, { useState } from "react";
import type { Scene } from "@/lib/qr/scene";
import { Button } from "@/components/ui/Button";
import { Segmented } from "@/components/ui/Segmented";
import { Checkbox } from "@/components/ui/Checkbox";
import { renderSvg } from "@/lib/qr/render-svg";
import { renderSceneToCanvas } from "@/lib/qr/render-canvas";
import { exportSceneToPdf } from "@/lib/qr/pdf";
import { addDpiToBlob } from "@/lib/qr/png-phys";

export interface ExportPanelProps {
  scene: Scene | null;
  filenamePrefix?: string;
  onAutoSave?: () => void;
}

const PRINT_PRESETS = [
  { label: "2 cm", sub: "Card", cm: 2.0 },
  { label: "3 cm", sub: "Tag", cm: 3.0 },
  { label: "5 cm", sub: "Flyer", cm: 5.0 },
  { label: "10 cm", sub: "Poster", cm: 10.0 },
] as const;

export const ExportPanel: React.FC<ExportPanelProps> = ({
  scene,
  filenamePrefix = "qrcode",
  onAutoSave,
}) => {
  const [pixelSize, setPixelSize] = useState<number>(1024);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [sizeCm, setSizeCm] = useState<number>(3.0);
  const [dpi, setDpi] = useState<number>(300);
  const [printFormat, setPrintFormat] = useState<"png" | "pdf">("pdf");
  const [cropMarks, setCropMarks] = useState<boolean>(true);

  const isDisabled = !scene || !!downloading;

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = async () => {
    if (!scene) return;
    setDownloading("png");
    try {
      const { toBlob } = await renderSceneToCanvas(scene, { pixelSize });
      const blob = await toBlob("image/png");
      downloadBlob(blob, `${filenamePrefix}-${pixelSize}px.png`);
      onAutoSave?.();
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadSvg = () => {
    if (!scene) return;
    setDownloading("svg");
    try {
      const svgStr = renderSvg(scene, { xmlDeclaration: true });
      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      downloadBlob(blob, `${filenamePrefix}-vector.svg`);
      onAutoSave?.();
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadWebp = async () => {
    if (!scene) return;
    setDownloading("webp");
    try {
      const { toBlob } = await renderSceneToCanvas(scene, { pixelSize });
      const blob = await toBlob("image/webp", 0.95);
      downloadBlob(blob, `${filenamePrefix}-${pixelSize}px.webp`);
      onAutoSave?.();
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadPdf = async () => {
    if (!scene) return;
    setDownloading("pdf");
    try {
      const blob = await exportSceneToPdf(scene, { sizeMm: 50, cropMarks: false });
      downloadBlob(blob, `${filenamePrefix}-vector.pdf`);
      onAutoSave?.();
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(null);
    }
  };

  const handleCopyClipboard = async () => {
    if (!scene) return;
    try {
      const { toBlob } = await renderSceneToCanvas(scene, { pixelSize: 1024 });
      const blob = await toBlob("image/png");
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);
        setCopied(true);
        onAutoSave?.();
        setTimeout(() => setCopied(false), 2500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePrintDownload = async () => {
    if (!scene) return;
    setDownloading("print");
    try {
      if (printFormat === "pdf") {
        const sizeMm = sizeCm * 10;
        const blob = await exportSceneToPdf(scene, { sizeMm, cropMarks });
        downloadBlob(blob, `${filenamePrefix}-${sizeCm}cm-print.pdf`);
      } else {
        const inches = sizeCm / 2.54;
        const px = Math.round(inches * dpi);
        const { toBlob } = await renderSceneToCanvas(scene, { pixelSize: px });
        const originalBlob = await toBlob("image/png");
        const highDpiBlob = await addDpiToBlob(originalBlob, dpi);
        downloadBlob(highDpiBlob, `${filenamePrefix}-${sizeCm}cm-${dpi}dpi.png`);
      }
      onAutoSave?.();
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Screen & Vector Exports */}
      <div className="p-4 rounded-2xl bg-surface-subtle/50 border border-border flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-fg">
            <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Screen &amp; Vector</span>
          </div>

          <button
            type="button"
            onClick={handleCopyClipboard}
            disabled={isDisabled}
            className="text-xs text-muted hover:text-fg font-medium underline underline-offset-2 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
          >
            {copied ? "Copied" : "Copy PNG"}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={handleDownloadPng}
            disabled={isDisabled}
          >
            {downloading === "png" ? "Exporting…" : `PNG (${pixelSize}px)`}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleDownloadSvg}
            disabled={isDisabled}
          >
            {downloading === "svg" ? "Exporting…" : "SVG"}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleDownloadPdf}
            disabled={isDisabled}
          >
            {downloading === "pdf" ? "Exporting…" : "PDF"}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleDownloadWebp}
            disabled={isDisabled}
          >
            {downloading === "webp" ? "Exporting…" : "WebP"}
          </Button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted">PNG Resolution:</span>
          <select
            value={pixelSize}
            onChange={(e) => setPixelSize(parseInt(e.target.value, 10))}
            aria-label="PNG resolution"
            className="px-2.5 py-1 rounded-lg border border-border bg-surface text-fg text-xs font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-ring"
          >
            <option value={512}>512 px</option>
            <option value={1024}>1024 px</option>
            <option value={2048}>2048 px</option>
          </select>
        </div>
      </div>

      {/* Print Specifications */}
      <div className="p-4 rounded-2xl bg-surface-subtle/50 border border-border flex flex-col gap-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-fg">
          <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          <span>Print Export</span>
        </div>

        <Segmented<"png" | "pdf">
          label="Format"
          value={printFormat}
          onChange={setPrintFormat}
          options={[
            { value: "pdf", label: "Vector PDF" },
            { value: "png", label: "High-DPI PNG" },
          ]}
        />

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-fg">Physical Width</span>
            <span className="font-mono text-muted">
              {sizeCm} cm ({(sizeCm / 2.54).toFixed(2)} in)
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {PRINT_PRESETS.map((p) => (
              <button
                key={p.cm}
                type="button"
                onClick={() => setSizeCm(p.cm)}
                className={`py-2 px-2 text-xs rounded-xl border transition-colors cursor-pointer flex flex-col items-center ${
                  sizeCm === p.cm
                    ? "bg-primary text-primary-fg border-primary font-semibold shadow-2xs"
                    : "bg-surface border-border text-fg hover:bg-surface-hover"
                }`}
              >
                <span>{p.label}</span>
                <span className={`text-[10px] ${sizeCm === p.cm ? "text-primary-fg/80" : "text-muted"}`}>
                  {p.sub}
                </span>
              </button>
            ))}
          </div>
        </div>

        {printFormat === "pdf" && (
          <Checkbox
            checked={cropMarks}
            onChange={setCropMarks}
            label="Include printer crop marks"
          />
        )}

        {printFormat === "png" && (
          <Segmented<string>
            label="DPI"
            value={String(dpi)}
            onChange={(v) => setDpi(parseInt(v, 10))}
            options={[
              { value: "300", label: "300 DPI" },
              { value: "600", label: "600 DPI" },
            ]}
          />
        )}

        <Button
          variant="outline"
          size="md"
          onClick={handlePrintDownload}
          disabled={isDisabled}
          className="w-full"
        >
          {downloading === "print"
            ? "Preparing…"
            : `Export ${sizeCm} cm ${printFormat.toUpperCase()}`}
        </Button>
      </div>
    </div>
  );
};
