"use client";

import { useEffect, useMemo, useState } from "react";
import type { Scene } from "@/lib/qr/scene";
import type { QrStyle } from "@/lib/qr/types";
import { renderSvg } from "@/lib/qr/render-svg";
import { renderSceneToCanvas } from "@/lib/qr/render-canvas";
import { verifyCanvasScannability, type VerificationResult } from "@/lib/qr/verify";
import { evaluateScanHealth, type ScanHealthReport } from "@/lib/qr/health";

export interface QrVerificationState {
  verification: VerificationResult | null;
  isVerifying: boolean;
  scanHealthReport: ScanHealthReport;
  isHealthy: boolean;
  svgMarkup: string | null;
}

export function useQrVerification(
  scene: Scene | null,
  payload: string | null,
  style: QrStyle,
  matrixSize = 25
): QrVerificationState {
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

  const scanHealthReport = useMemo(
    () => evaluateScanHealth(matrixSize, style),
    [matrixSize, style]
  );

  const svgMarkup = useMemo(() => {
    if (!scene || !payload) return null;
    return renderSvg(scene, { xmlDeclaration: false });
  }, [scene, payload]);

  const activeVerification = scene && payload ? verification : null;
  const activeIsVerifying = Boolean(scene && payload && isVerifying);
  const isHealthy =
    activeVerification?.scannable !== false && scanHealthReport.isScannable;

  return {
    verification: activeVerification,
    isVerifying: activeIsVerifying,
    scanHealthReport,
    isHealthy,
    svgMarkup,
  };
}
