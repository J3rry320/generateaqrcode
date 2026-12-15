"use client";

import React, { useState } from "react";
import type { Scene } from "@/lib/qr/scene";
import { Button } from "@/components/ui/Button";
import { Menu } from "@/components/ui/Menu";
import {
  copyScenePngToClipboard,
  downloadScenePdf,
  downloadScenePng,
  downloadSceneSvg,
  downloadSceneWebp,
} from "@/lib/qr/export-actions";
import { PrintDialog } from "./PrintDialog";

export interface DownloadPanelProps {
  scene: Scene | null;
  filenamePrefix?: string;
  variant?: "compact" | "full";
  onSave?: () => void;
  onAutoSave?: () => void;
  className?: string;
}

export const DownloadPanel: React.FC<DownloadPanelProps> = ({
  scene,
  filenamePrefix = "qrcode",
  variant = "compact",
  onSave,
  onAutoSave,
  className = "",
}) => {
  const [printDialog, setPrintDialog] = useState(false);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [pixelSize, setPixelSize] = useState<number>(1024);

  const isDisabled = !scene || !!downloading;

  const handleSaveClick = () => {
    if (!scene) return;
    onSave?.();
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  const handleDownloadPng = async () => {
    if (!scene) return;
    setDownloading("png");
    try {
      await downloadScenePng(scene, filenamePrefix, pixelSize);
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
      downloadSceneSvg(scene, filenamePrefix);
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
      await downloadSceneWebp(scene, filenamePrefix, pixelSize);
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
      await downloadScenePdf(scene, filenamePrefix);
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
      const ok = await copyScenePngToClipboard(scene, 1024);
      if (ok) {
        setCopied(true);
        onAutoSave?.();
        setTimeout(() => setCopied(false), 2500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const moreMenuItems = [
    {
      id: "pdf",
      label: "Vector PDF",
      onClick: handleDownloadPdf,
    },
    {
      id: "webp",
      label: "WebP Image",
      onClick: handleDownloadWebp,
    },
    {
      id: "copy",
      label: copied ? "✓ Copied to clipboard" : "Copy to clipboard",
      onClick: handleCopyClipboard,
    },
    {
      id: "print",
      label: "Print-ready (cm / DPI)...",
      onClick: () => setPrintDialog(true),
    },
  ];

  if (variant === "compact") {
    return (
      <div className={`flex flex-col gap-2 w-full ${className}`}>
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={handleDownloadPng}
            disabled={isDisabled}
            className="w-full sm:w-auto sm:flex-1 sm:min-w-[130px] whitespace-nowrap px-3.5 text-sm rounded-2xl"
          >
            {downloading === "png" ? "Exporting…" : "Download PNG"}
          </Button>

          <div
            className={`grid ${
              onSave ? "grid-cols-3" : "grid-cols-2"
            } sm:flex items-center gap-2`}
          >
            <Button
              variant="secondary"
              size="md"
              onClick={handleDownloadSvg}
              disabled={isDisabled}
              className="w-full sm:w-auto shrink-0 whitespace-nowrap px-3 text-xs sm:text-sm rounded-2xl"
            >
              SVG
            </Button>

            {onSave && (
              <Button
                variant="outline"
                size="md"
                onClick={handleSaveClick}
                disabled={!scene}
                title="Save QR code to browser storage"
                className="w-full sm:w-auto shrink-0 whitespace-nowrap px-3 text-xs sm:text-sm rounded-2xl"
              >
                {savedFeedback ? "Saved" : "Save"}
              </Button>
            )}

            <Menu
              align="right"
              className="w-full sm:w-auto"
              trigger={({ isOpen, toggle }) => (
                <Button
                  variant="outline"
                  size="md"
                  onClick={toggle}
                  disabled={!scene}
                  aria-expanded={isOpen}
                  aria-label="More download formats"
                  className="w-full sm:w-auto px-3 shrink-0 rounded-2xl text-xs sm:text-sm"
                >
                  <span className="sm:hidden">More</span>
                  <span aria-hidden="true">▾</span>
                </Button>
              )}
              items={moreMenuItems}
            />
          </div>
        </div>

        {scene && (
          <PrintDialog
            open={printDialog}
            onClose={() => setPrintDialog(false)}
            scene={scene}
          />
        )}
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-3 w-full ${className}`}>
      <div className="flex items-center gap-2">
        <Button
          variant="primary"
          size="lg"
          onClick={handleDownloadPng}
          disabled={isDisabled}
          className="flex-1"
        >
          {downloading === "png" ? "Exporting…" : `Download PNG (${pixelSize}px)`}
        </Button>

        {onSave && (
          <Button
            variant="outline"
            size="lg"
            onClick={handleSaveClick}
            disabled={!scene}
          >
            {savedFeedback ? "Saved" : "Save"}
          </Button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={handleDownloadSvg}
          disabled={isDisabled}
        >
          {downloading === "svg" ? "Exporting…" : "Vector SVG"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleDownloadWebp}
          disabled={isDisabled}
        >
          {downloading === "webp" ? "Exporting…" : "WebP"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleDownloadPdf}
          disabled={isDisabled}
        >
          {downloading === "pdf" ? "Exporting…" : "Vector PDF"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyClipboard}
          disabled={isDisabled}
        >
          {copied ? "Copied!" : "Copy"}
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-surface-subtle border border-border text-xs">
        <div className="flex items-center gap-2">
          <span className="text-muted font-medium">Size:</span>
          <select
            value={pixelSize}
            onChange={(e) => setPixelSize(parseInt(e.target.value, 10))}
            className="px-2 py-1 rounded-lg border border-border bg-surface text-fg text-base sm:text-xs font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-ring"
          >
            <option value={512}>512 px</option>
            <option value={1024}>1024 px</option>
            <option value={2048}>2048 px</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setPrintDialog(true)}
          disabled={!scene}
          className="inline-flex items-center gap-1 font-semibold text-fg hover:opacity-75 underline underline-offset-2 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
        >
          Print specs (cm / DPI)…
        </button>
      </div>

      {scene && (
        <PrintDialog
          open={printDialog}
          onClose={() => setPrintDialog(false)}
          scene={scene}
        />
      )}
    </div>
  );
};
