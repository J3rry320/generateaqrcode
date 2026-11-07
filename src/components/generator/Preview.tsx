"use client";

import React, { useEffect, useState } from "react";
import type { Scene } from "@/lib/qr/scene";
import { renderSvg } from "@/lib/qr/render-svg";
import { renderSceneToCanvas } from "@/lib/qr/render-canvas";
import { verifyCanvasScannability, type VerificationResult } from "@/lib/qr/verify";
import { evaluateScanHealth, type ScanHealthReport } from "@/lib/qr/health";
import type { QrStyle } from "@/lib/qr/types";
import { ScanHealth } from "./ScanHealth";

export interface PreviewProps {
  scene: Scene | null;
  payload: string | null;
  style: QrStyle;
  matrixSize?: number;
}

export const Preview: React.FC<PreviewProps> = ({ scene, payload, style, matrixSize = 25 }) => {
  const [verification, setVerification] = useState<VerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (!scene || !payload) {
      return;
    }

    let isCancelled = false;
    const timer = setTimeout(async () => {
      try {
        setIsVerifying(true);
        const { canvas } = await renderSceneToCanvas(scene, { pixelSize: 512 });
        if (isCancelled) return;
        const res = await verifyCanvasScannability(canvas, payload);
        if (!isCancelled) {
          setVerification(res);
        }
      } catch (e) {
        console.warn("Verification check failed:", e);
      } finally {
        if (!isCancelled) setIsVerifying(false);
      }
    }, 250);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [scene, payload]);

  const activeVerification = scene && payload ? verification : null;
  const scanHealthReport: ScanHealthReport = evaluateScanHealth(matrixSize, style);

  if (!scene || !payload) {
    return (
      <div className="w-full aspect-square max-w-[340px] mx-auto rounded-3xl border-2 border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center p-6 text-center text-neutral-400 dark:text-neutral-500 bg-neutral-50/50 dark:bg-[#181818]/40">
        <svg className="w-12 h-12 mb-3 text-neutral-300 dark:text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Ready to generate</span>
        <span className="text-xs mt-1 text-neutral-500 dark:text-neutral-400">Enter your link or information to see your QR code preview.</span>
      </div>
    );
  }

  const svgMarkup = renderSvg(scene, { xmlDeclaration: false });

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Visual QR container */}
      <div className="relative w-full max-w-[340px] mx-auto aspect-square rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181818] p-4 shadow-sm flex items-center justify-center overflow-hidden">
        <div
          className="w-full h-full flex items-center justify-center transition-all duration-200"
          role="img"
          aria-label="QR Code live preview"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      </div>

      {/* Verification status badge */}
      <div
        aria-live="polite"
        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-neutral-100 dark:bg-[#1a1a1a] border border-neutral-200 dark:border-neutral-800 text-xs"
      >
        <div className="flex items-center gap-2">
          {isVerifying ? (
            <>
              <div className="w-2 h-2 rounded-full bg-neutral-400 animate-pulse" />
              <span className="text-neutral-600 dark:text-neutral-400">Verifying readability...</span>
            </>
          ) : activeVerification?.scannable ? (
            <>
              <span className="w-2 h-2 rounded-full bg-[#141414] dark:bg-[#f7f7f6]" />
              <span className="font-semibold text-[#141414] dark:text-[#f7f7f6]">
                ✓ Verified Scannable
              </span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-neutral-400" />
              <span className="font-medium text-neutral-600 dark:text-neutral-400">
                Checking compatibility...
              </span>
            </>
          )}
        </div>
        <span className="text-[11px] text-neutral-500 dark:text-neutral-400 font-mono">
          {isVerifying ? "In-browser check" : activeVerification?.engine ? `${activeVerification.engine}` : "100% offline"}
        </span>
      </div>

      {/* Density explanation note */}
      <div className="p-3.5 rounded-2xl bg-neutral-50 dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 text-xs flex items-start gap-2.5">
        <div className="p-1 rounded-md bg-neutral-200/70 dark:bg-[#252525] text-neutral-600 dark:text-neutral-300 shrink-0 mt-0.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="flex flex-col gap-1 text-[11px] leading-relaxed">
          <span className="font-semibold text-[#141414] dark:text-[#f7f7f6]">
            Pattern Density ({matrixSize}×{matrixSize} blocks)
          </span>
          <span className="text-neutral-600 dark:text-neutral-400">
            QR codes store data directly in their square blocks. The more characters or tracking parameters in your link, the more blocks are needed to encode the information. If you prefer fewer, larger blocks for faster scanning, you can clean off tracking parameters or use a URL shortening service (if you are comfortable with third-party redirects).
          </span>
        </div>
      </div>

      {/* Health diagnostics */}
      <ScanHealth report={scanHealthReport} />
    </div>
  );
};
