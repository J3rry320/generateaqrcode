"use client";

import React, { useEffect, useState } from "react";
import type { Scene } from "@/lib/qr/scene";
import type { QrStyle } from "@/lib/qr/types";
import type { GeneratorLevel } from "./ModeSwitch";
import type { QrVerificationState } from "./useQrVerification";
import { Preview, QrSkeleton } from "./Preview";
import { DownloadPanel } from "./DownloadPanel";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { downloadScenePng, downloadSceneSvg } from "@/lib/qr/export-actions";

export interface MobileDockVisibilityInput {
  hasObserved: boolean;
  isGeneratorInView: boolean;
  hasReachedOrPassedInlinePreview: boolean;
  isTinyKeyboardViewport: boolean;
  isSheetOpen: boolean;
}

export function shouldShowMobileDock(input: MobileDockVisibilityInput): boolean {
  return (
    input.hasObserved &&
    input.isGeneratorInView &&
    !input.hasReachedOrPassedInlinePreview &&
    !input.isTinyKeyboardViewport &&
    !input.isSheetOpen
  );
}

export interface MobilePreviewDockProps {
  generatorSectionRef: React.RefObject<HTMLDivElement | null>;
  inlinePreviewRef: React.RefObject<HTMLDivElement | null>;
  scene: Scene | null;
  payload: string | null;
  style: QrStyle;
  matrixSize: number;
  level: GeneratorLevel;
  filenamePrefix: string;
  verificationState: QrVerificationState;
  onSave?: () => void;
  onAutoSave?: () => void;
}

export const MobilePreviewDock: React.FC<MobilePreviewDockProps> = ({
  generatorSectionRef,
  inlinePreviewRef,
  scene,
  payload,
  style,
  matrixSize,
  level,
  filenamePrefix,
  verificationState,
  onSave,
  onAutoSave,
}) => {
  const [hasObserved, setHasObserved] = useState(false);
  const [isGeneratorInView, setIsGeneratorInView] = useState(true);
  const [hasReachedOrPassedInlinePreview, setHasReachedOrPassedInlinePreview] =
    useState(false);
  const [isTinyKeyboardViewport, setIsTinyKeyboardViewport] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [downloading, setDownloading] = useState<"png" | "svg" | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    let sectionObserver: IntersectionObserver | null = null;
    let previewObserver: IntersectionObserver | null = null;

    const evaluateNow = () => {
      const sectionEl = generatorSectionRef.current;
      const previewEl = inlinePreviewRef.current;
      const vh = window.innerHeight;

      if (sectionEl) {
        const sRect = sectionEl.getBoundingClientRect();
        setIsGeneratorInView(sRect.bottom > 64 && sRect.top < vh);
      }
      if (previewEl) {
        const pRect = previewEl.getBoundingClientRect();
        // True as soon as the inline preview enters the viewport OR has scrolled above it
        setHasReachedOrPassedInlinePreview(pRect.top < vh - 72);
      }
      setHasObserved(true);
    };

    const setupObservers = () => {
      sectionObserver?.disconnect();
      previewObserver?.disconnect();

      if (!mediaQuery.matches) {
        setHasObserved(false);
        return;
      }

      const sectionEl = generatorSectionRef.current;
      const previewEl = inlinePreviewRef.current;
      if (!sectionEl || !previewEl) return;

      evaluateNow();

      if (typeof IntersectionObserver !== "undefined") {
        sectionObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[entries.length - 1];
            if (!entry) return;
            setIsGeneratorInView(entry.isIntersecting);
            setHasObserved(true);
          },
          { rootMargin: "-64px 0px 0px 0px", threshold: 0 }
        );
        sectionObserver.observe(sectionEl);

        previewObserver = new IntersectionObserver(
          (entries) => {
            const entry = entries[entries.length - 1];
            if (!entry) return;
            const vh = window.innerHeight;
            setHasReachedOrPassedInlinePreview(
              entry.isIntersecting || entry.boundingClientRect.top < vh - 72
            );
            setHasObserved(true);
          },
          { rootMargin: "0px 0px -72px 0px", threshold: 0 }
        );
        previewObserver.observe(previewEl);
      }
    };

    setupObservers();
    mediaQuery.addEventListener("change", setupObservers);
    window.addEventListener("resize", evaluateNow);

    return () => {
      sectionObserver?.disconnect();
      previewObserver?.disconnect();
      mediaQuery.removeEventListener("change", setupObservers);
      window.removeEventListener("resize", evaluateNow);
    };
  }, [generatorSectionRef, inlinePreviewRef]);

  // Hide dock only in extremely tight landscape-keyboard viewports (< 340px tall)
  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return;

    const vv = window.visualViewport;
    const handleViewportResize = () => {
      setIsTinyKeyboardViewport(vv.height < 340);
    };

    handleViewportResize();
    vv.addEventListener("resize", handleViewportResize);
    return () => vv.removeEventListener("resize", handleViewportResize);
  }, []);

  const visible = shouldShowMobileDock({
    hasObserved,
    isGeneratorInView,
    hasReachedOrPassedInlinePreview,
    isTinyKeyboardViewport,
    isSheetOpen: sheetOpen,
  });

  const handleQuickPng = async () => {
    if (!scene || downloading) return;
    setDownloading("png");
    try {
      await downloadScenePng(scene, filenamePrefix, 1024);
      onAutoSave?.();
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(null);
    }
  };

  const handleQuickSvg = () => {
    if (!scene || downloading) return;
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

  const hasQr = Boolean(scene && payload && verificationState.svgMarkup);

  const statusText = !hasQr
    ? "Live QR preview"
    : verificationState.isVerifying
      ? "Checking code…"
      : verificationState.isHealthy
        ? "QR code preview"
        : "Check contrast";

  const subText = !hasQr ? "Enter content above" : "Tap to inspect & export";

  const statusDotClass = !hasQr
    ? "bg-border"
    : verificationState.isVerifying
      ? "bg-muted"
      : verificationState.isHealthy
        ? "bg-emerald-500"
        : "bg-amber-500";

  return (
    <>
      {/* Section-scoped Sticky Bottom QR Dock (< lg only) */}
      <div
        aria-hidden={!visible}
        inert={!visible ? true : undefined}
        className={`lg:hidden fixed bottom-0 inset-x-0 sm:bottom-4 sm:inset-x-6 z-30 transition-all duration-200 ease-out will-change-transform ${
          visible
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-full sm:translate-y-6 opacity-0 pointer-events-none"
        }`}
      >
        <div className="sm:max-w-2xl sm:mx-auto bg-surface/95 backdrop-blur-md border-t sm:border border-border sm:rounded-2xl shadow-[0_-8px_28px_rgba(0,0,0,0.08)] dark:shadow-[0_-8px_28px_rgba(0,0,0,0.4)] sm:shadow-xl px-3 sm:px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:py-2.5">
          <div className="flex items-center justify-between gap-2.5">
            {/* Left: Live Mini QR Thumbnail + Status (Tap to open full Preview Sheet) */}
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-label="Open full QR code preview and export options"
              className="flex items-center gap-2.5 min-w-0 flex-1 min-h-[44px] text-left rounded-xl hover:bg-surface-subtle/80 active:bg-surface-hover px-1 -ml-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ring"
            >
              <div className="relative w-11 h-11 rounded-xl border border-border bg-white p-1 shrink-0 flex items-center justify-center shadow-2xs overflow-hidden">
                {hasQr && verificationState.svgMarkup ? (
                  <div
                    className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: verificationState.svgMarkup }}
                  />
                ) : (
                  <div className="w-full h-full p-0.5 text-stone-400">
                    <QrSkeleton style={style} />
                  </div>
                )}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-surface ${statusDotClass}`}
                />
              </div>

              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-fg leading-tight truncate">
                  {statusText}
                </span>
                <span className="text-[11px] text-muted leading-tight mt-0.5 truncate">
                  {subText}
                </span>
              </div>
            </button>

            {/* Right: Instant Export & Inspect Controls */}
            <div className="flex items-center gap-1.5 shrink-0">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleQuickSvg}
                disabled={!hasQr || Boolean(downloading)}
                className="hidden sm:inline-flex min-h-[40px] rounded-xl px-3 text-xs"
              >
                {downloading === "svg" ? "…" : "SVG"}
              </Button>

              <Button
                variant="primary"
                size="sm"
                onClick={handleQuickPng}
                disabled={!hasQr || Boolean(downloading)}
                icon={
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                }
                className="min-h-[40px] rounded-xl px-3 sm:px-3.5 text-xs whitespace-nowrap"
              >
                {downloading === "png" ? (
                  "Exporting…"
                ) : (
                  <>
                    <span className="sm:hidden">PNG</span>
                    <span className="hidden sm:inline">Download PNG</span>
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSheetOpen(true)}
                aria-label="Inspect QR preview and all download formats"
                className="min-h-[40px] min-w-[40px] rounded-xl px-2.5"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 15l7-7 7 7"
                  />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Preview & Export Bottom Sheet */}
      <Dialog
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="QR Preview & Export"
        description="Inspect scan health or export in PNG, SVG, PDF, and WebP."
        mobileSheet
      >
        <div className="flex flex-col gap-5 items-center">
          <Preview
            scene={scene}
            payload={payload}
            style={style}
            matrixSize={matrixSize}
            level={level}
            verificationState={verificationState}
          />

          <DownloadPanel
            scene={scene}
            filenamePrefix={filenamePrefix}
            variant="compact"
            onSave={onSave}
            onAutoSave={onAutoSave}
          />
        </div>
      </Dialog>
    </>
  );
};
