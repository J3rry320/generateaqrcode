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

type ExportFormat = "png" | "svg" | "pdf" | "webp";

const FORMAT_OPTIONS: ReadonlyArray<{
  id: ExportFormat;
  label: string;
  hint: string;
}> = [
  { id: "png", label: "PNG Image", hint: "Everyday sharing & docs" },
  { id: "svg", label: "SVG Vector", hint: "Sharp at any size" },
  { id: "pdf", label: "Print PDF", hint: "Ready for print shops" },
  { id: "webp", label: "WebP", hint: "Lightweight for web" },
];

const SCREEN_SIZES = [
  { px: 512, label: "512 px", sub: "Small" },
  { px: 1024, label: "1024 px", sub: "Standard" },
  { px: 2048, label: "2048 px", sub: "Large" },
] as const;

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
  const [format, setFormat] = useState<ExportFormat>("png");
  const [pixelSize, setPixelSize] = useState<number>(1024);
  const [pngMode, setPngMode] = useState<"screen" | "print">("screen");
  const [sizeCm, setSizeCm] = useState<number>(3.0);
  const [dpi, setDpi] = useState<number>(300);
  const [cropMarks, setCropMarks] = useState<boolean>(false);

  const [downloading, setDownloading] = useState<boolean>(false);
  const [copied, setCopied] = useState(false);

  const isDisabled = !scene || downloading;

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

  const handleDownload = async () => {
    if (!scene) return;
    setDownloading(true);
    try {
      if (format === "svg") {
        const svgStr = renderSvg(scene, { xmlDeclaration: true });
        const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
        downloadBlob(blob, `${filenamePrefix}-vector.svg`);
      } else if (format === "pdf") {
        const sizeMm = sizeCm * 10;
        const blob = await exportSceneToPdf(scene, { sizeMm, cropMarks });
        downloadBlob(blob, `${filenamePrefix}-${sizeCm}cm-print.pdf`);
      } else if (format === "webp") {
        const { toBlob } = await renderSceneToCanvas(scene, { pixelSize });
        const blob = await toBlob("image/webp", 0.95);
        downloadBlob(blob, `${filenamePrefix}-${pixelSize}px.webp`);
      } else if (pngMode === "print") {
        const inches = sizeCm / 2.54;
        const px = Math.round(inches * dpi);
        const { toBlob } = await renderSceneToCanvas(scene, { pixelSize: px });
        const originalBlob = await toBlob("image/png");
        const highDpiBlob = await addDpiToBlob(originalBlob, dpi);
        downloadBlob(highDpiBlob, `${filenamePrefix}-${sizeCm}cm-${dpi}dpi.png`);
      } else {
        const { toBlob } = await renderSceneToCanvas(scene, { pixelSize });
        const blob = await toBlob("image/png");
        downloadBlob(blob, `${filenamePrefix}-${pixelSize}px.png`);
      }
      onAutoSave?.();
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(false);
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

  const downloadLabel = (() => {
    if (downloading) return "Preparing file…";
    if (format === "svg") return "Download SVG";
    if (format === "pdf") return `Download ${sizeCm} cm PDF`;
    if (format === "webp") return `Download WebP (${pixelSize} px)`;
    if (pngMode === "print") return `Download ${sizeCm} cm PNG (${dpi} DPI)`;
    return `Download PNG (${pixelSize} px)`;
  })();

  return (
    <div className="flex flex-col gap-5">
      {/* Step 1: Select File Format (pure selection, never triggers download) */}
      <div className="flex flex-col gap-2.5">
        <span className="text-xs font-semibold text-fg">
          1. Choose file format
        </span>
        <div
          role="radiogroup"
          aria-label="Export file format"
          className="grid grid-cols-2 gap-2.5"
        >
          {FORMAT_OPTIONS.map((opt) => {
            const isSelected = format === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setFormat(opt.id)}
                className={`p-3 rounded-2xl border text-left transition-colors cursor-pointer flex flex-col gap-0.5 focus-visible:outline-2 focus-visible:outline-ring ${
                  isSelected
                    ? "border-primary bg-type-soft ring-1 ring-primary"
                    : "border-border bg-surface hover:bg-surface-subtle"
                }`}
              >
                <span className="text-xs font-bold text-fg">{opt.label}</span>
                <span className="text-[11px] text-muted">{opt.hint}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Simple Contextual Options */}
      <div className="p-3 sm:p-4 rounded-2xl bg-surface-subtle/60 border border-border-subtle flex flex-col gap-4">
        {format === "svg" && (
          <p className="text-xs text-muted leading-relaxed">
            Vector SVG stays razor-sharp at any size—great for Canva, Figma,
            Illustrator, signs, and laser engraving.
          </p>
        )}

        {(format === "png" || format === "webp") && (
          <>
            {format === "png" && (
              <Segmented<"screen" | "print">
                label="Use case"
                value={pngMode}
                onChange={setPngMode}
                options={[
                  { value: "screen", label: "Screens & sharing" },
                  { value: "print", label: "Exact print size" },
                ]}
              />
            )}

            {(format === "webp" || pngMode === "screen") && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium text-fg">Image size</span>
                <div className="grid grid-cols-3 gap-2">
                  {SCREEN_SIZES.map((s) => {
                    const active = pixelSize === s.px;
                    return (
                      <button
                        key={s.px}
                        type="button"
                        onClick={() => setPixelSize(s.px)}
                        className={`py-2 px-2.5 rounded-xl border text-xs transition-colors cursor-pointer flex flex-col items-center ${
                          active
                            ? "border-primary bg-type-soft text-fg font-semibold ring-1 ring-primary"
                            : "border-border bg-surface text-muted hover:text-fg"
                        }`}
                      >
                        <span className="font-semibold text-fg">{s.label}</span>
                        <span className="text-[10px] text-muted">{s.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}

        {(format === "pdf" || (format === "png" && pngMode === "print")) && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-fg">Print width</span>
                <span className="text-muted">
                  {sizeCm} cm ({(sizeCm / 2.54).toFixed(2)} in)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PRINT_PRESETS.map((p) => {
                  const active = sizeCm === p.cm;
                  return (
                    <button
                      key={p.cm}
                      type="button"
                      onClick={() => setSizeCm(p.cm)}
                      className={`py-2 px-2 text-xs rounded-xl border transition-colors cursor-pointer flex flex-col items-center ${
                        active
                          ? "border-primary bg-type-soft text-fg font-semibold ring-1 ring-primary"
                          : "border-border bg-surface text-muted hover:text-fg"
                      }`}
                    >
                      <span className="font-semibold text-fg">{p.label}</span>
                      <span className="text-[10px] text-muted">{p.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {format === "pdf" && (
              <Checkbox
                checked={cropMarks}
                onChange={setCropMarks}
                label="Add printer cut marks around the edge"
              />
            )}

            {format === "png" && pngMode === "print" && (
              <Segmented<string>
                label="Print sharpness"
                value={String(dpi)}
                onChange={(v) => setDpi(parseInt(v, 10))}
                options={[
                  { value: "300", label: "300 DPI (Standard)" },
                  { value: "600", label: "600 DPI (Ultra sharp)" },
                ]}
              />
            )}
          </div>
        )}
      </div>

      {/* Step 3: Single Clear Download CTA + Secondary Copy */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
        <Button
          variant="primary"
          size="md"
          onClick={handleDownload}
          disabled={isDisabled}
          icon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          }
          className="w-full sm:w-auto sm:flex-1 rounded-2xl"
        >
          {downloadLabel}
        </Button>

        <Button
          variant="outline"
          size="md"
          onClick={handleCopyClipboard}
          disabled={isDisabled}
          className="w-full sm:w-auto rounded-2xl"
        >
          {copied ? "✓ Copied" : "Copy image"}
        </Button>
      </div>
    </div>
  );
};
