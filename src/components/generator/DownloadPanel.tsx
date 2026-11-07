"use client";

import React, { useState } from "react";
import type { Scene } from "@/lib/qr/scene";
import { Button } from "@/components/ui/Button";
import { renderSvg } from "@/lib/qr/render-svg";
import { renderSceneToCanvas } from "@/lib/qr/render-canvas";
import { exportSceneToPdf } from "@/lib/qr/pdf";
import { PrintDialog } from "./PrintDialog";

export interface DownloadPanelProps {
  scene: Scene | null;
  filenamePrefix?: string;
}

export const DownloadPanel: React.FC<DownloadPanelProps> = ({
  scene,
  filenamePrefix = "qrcode",
}) => {
  const [printDialog, setPrintDialog] = useState(false);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [pixelSize, setPixelSize] = useState<number>(1024);

  if (!scene) {
    return null;
  }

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
    setDownloading("png");
    try {
      const { toBlob } = await renderSceneToCanvas(scene, { pixelSize });
      const blob = await toBlob("image/png");
      downloadBlob(blob, `${filenamePrefix}-${pixelSize}px.png`);
    } catch (err) {
      console.error(err);
      alert("PNG generation failed.");
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadSvg = () => {
    setDownloading("svg");
    try {
      const svgStr = renderSvg(scene, { xmlDeclaration: true });
      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      downloadBlob(blob, `${filenamePrefix}-vector.svg`);
    } catch (err) {
      console.error(err);
      alert("SVG generation failed.");
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadWebp = async () => {
    setDownloading("webp");
    try {
      const { toBlob } = await renderSceneToCanvas(scene, { pixelSize });
      const blob = await toBlob("image/webp", 0.95);
      downloadBlob(blob, `${filenamePrefix}-${pixelSize}px.webp`);
    } catch (err) {
      console.error(err);
      alert("WebP generation failed.");
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadPdf = async () => {
    setDownloading("pdf");
    try {
      const blob = await exportSceneToPdf(scene, { sizeMm: 50, cropMarks: false });
      downloadBlob(blob, `${filenamePrefix}-vector.pdf`);
    } catch (err) {
      console.error(err);
      alert("PDF generation failed.");
    } finally {
      setDownloading(null);
    }
  };

  const handleCopyClipboard = async () => {
    try {
      const { toBlob } = await renderSceneToCanvas(scene, { pixelSize: 1024 });
      const blob = await toBlob("image/png");
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } else {
        alert("Clipboard image copying is not supported on this browser.");
      }
    } catch (err) {
      console.error(err);
      alert("Could not copy image to clipboard.");
    }
  };

  return (
    <div className="flex flex-col gap-3.5 w-full">
      {/* Primary Action Button */}
      <Button
        variant="primary"
        size="lg"
        onClick={handleDownloadPng}
        disabled={!!downloading}
        className="w-full text-base py-3.5 cursor-pointer"
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        }
      >
        {downloading === "png" ? "Preparing PNG..." : `Download PNG (${pixelSize}px)`}
      </Button>

      {/* Secondary format actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={handleDownloadSvg}
          disabled={!!downloading}
          className="text-xs"
        >
          {downloading === "svg" ? "Exporting..." : "Vector SVG"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleDownloadWebp}
          disabled={!!downloading}
          className="text-xs"
        >
          {downloading === "webp" ? "Exporting..." : "WebP"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleDownloadPdf}
          disabled={!!downloading}
          className="text-xs"
        >
          {downloading === "pdf" ? "Exporting..." : "Vector PDF"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyClipboard}
          className="text-xs"
        >
          {copied ? "✓ Copied!" : "Copy Image"}
        </Button>
      </div>

      {/* Print Shop & Resolution toolbar */}
      <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-100 dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-800 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-neutral-500 dark:text-neutral-400 font-medium">Resolution:</span>
          <select
            value={pixelSize}
            onChange={(e) => setPixelSize(parseInt(e.target.value, 10))}
            className="px-2 py-1 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#141414] text-[#141414] dark:text-[#f7f7f6] text-xs font-medium cursor-pointer focus:outline-none"
          >
            <option value={512}>512 px (Small)</option>
            <option value={1024}>1024 px (Standard)</option>
            <option value={2048}>2048 px (High-Res)</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setPrintDialog(true)}
          className="inline-flex items-center gap-1.5 font-semibold text-[#141414] dark:text-[#f7f7f6] hover:opacity-75 underline underline-offset-2 cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print-Ready (cm / DPI)...
        </button>
      </div>

      <PrintDialog
        open={printDialog}
        onClose={() => setPrintDialog(false)}
        scene={scene}
      />
    </div>
  );
};
