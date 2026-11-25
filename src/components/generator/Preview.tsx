"use client";

import React, { useEffect, useState } from "react";
import type { Scene } from "@/lib/qr/scene";
import { renderSvg } from "@/lib/qr/render-svg";
import { renderSceneToCanvas } from "@/lib/qr/render-canvas";
import { verifyCanvasScannability, type VerificationResult } from "@/lib/qr/verify";
import { evaluateScanHealth, type ScanHealthReport } from "@/lib/qr/health";
import type { QrStyle } from "@/lib/qr/types";
import type { GeneratorLevel } from "./ModeSwitch";
import { ScanHealth } from "./ScanHealth";

export interface PreviewProps {
  scene: Scene | null;
  payload: string | null;
  style: QrStyle;
  matrixSize?: number;
  level?: GeneratorLevel;
  className?: string;
}

const SKELETON_MODULES: ReadonlyArray<[number, number]> = [
  [9, 1], [11, 1], [12, 1],
  [9, 3], [10, 3], [12, 3],
  [9, 5], [11, 5],
  [1, 9], [3, 9], [5, 9], [8, 9], [10, 9], [12, 9], [15, 9], [17, 9], [19, 9],
  [2, 11], [4, 11], [7, 11], [9, 11], [11, 11], [14, 11], [16, 11], [18, 11],
  [1, 12], [6, 12], [10, 12], [13, 12], [17, 12], [19, 12],
  [9, 14], [11, 14], [12, 14], [15, 14], [18, 14],
  [9, 16], [10, 16], [13, 16], [16, 16], [19, 16],
  [11, 18], [12, 18], [14, 18], [17, 18],
  [9, 19], [13, 19], [15, 19], [18, 19], [19, 19],
];

const QrSkeleton: React.FC<{ style: QrStyle }> = ({ style }) => {
  const eyeRadius = style.eyeShape === "rounded" ? 1.5 : 0.25;
  const innerEyeRadius = style.eyeShape === "rounded" ? 0.8 : 0.15;
  const modRadius =
    style.moduleShape === "dots"
      ? 0.5
      : style.moduleShape === "rounded"
        ? 0.28
        : 0.08;

  const eyes: ReadonlyArray<[number, number]> = [
    [1, 1],
    [13, 1],
    [1, 13],
  ];

  return (
    <svg
      viewBox="0 0 21 21"
      className="w-full h-full text-fg/15 animate-pulse"
      role="img"
      aria-label="QR code placeholder"
    >
      {eyes.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x + 0.5}
            y={y + 0.5}
            width={6}
            height={6}
            rx={eyeRadius}
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
          />
          <rect
            x={x + 2}
            y={y + 2}
            width={3}
            height={3}
            rx={innerEyeRadius}
            fill="currentColor"
          />
        </g>
      ))}
      {SKELETON_MODULES.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x + 0.08}
          y={y + 0.08}
          width={0.84}
          height={0.84}
          rx={modRadius}
          fill="currentColor"
        />
      ))}
    </svg>
  );
};

export const Preview: React.FC<PreviewProps> = ({
  scene,
  payload,
  style,
  matrixSize = 25,
  level = "simple",
  className = "",
}) => {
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

  if (!scene || !payload) {
    return (
      <div className={`flex flex-col gap-3.5 w-full ${className}`}>
        <div className="relative w-full max-w-[260px] sm:max-w-[280px] mx-auto aspect-square rounded-2xl border border-dashed border-border bg-surface-subtle/60 p-5 flex items-center justify-center overflow-hidden">
          <QrSkeleton style={style} />
        </div>

        <div className="flex items-center justify-between px-1 text-xs text-muted w-full">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-border" />
            <span className="text-[11px] text-muted">
              Enter content to generate
            </span>
          </div>
        </div>
      </div>
    );
  }

  const activeVerification = verification;
  const scanHealthReport: ScanHealthReport = evaluateScanHealth(matrixSize, style);
  const svgMarkup = renderSvg(scene, { xmlDeclaration: false });
  const isHealthy = activeVerification?.scannable !== false && scanHealthReport.isScannable;

  return (
    <div className={`flex flex-col gap-3.5 w-full ${className}`}>
      {/* Visual QR Container */}
      <div className="relative w-full max-w-[260px] sm:max-w-[280px] mx-auto aspect-square rounded-2xl border border-border bg-surface p-4 shadow-xs flex items-center justify-center overflow-hidden">
        <div
          className="w-full h-full flex items-center justify-center transition-all duration-150"
          role="img"
          aria-label={`QR Code for ${payload.slice(0, 40)}`}
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      </div>

      {/* Level-adapted status readout */}
      {level === "studio" ? (
        <ScanHealth report={scanHealthReport} matrixSize={matrixSize} />
      ) : (
        <>
          <div className="flex items-center justify-between px-1 text-xs text-muted w-full">
            <div className="flex items-center gap-1.5">
              {isVerifying ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-muted animate-pulse" />
                  <span className="text-[11px]">Verifying…</span>
                </>
              ) : isHealthy ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="font-medium text-fg text-[11px]">
                    Scannable
                  </span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="font-medium text-fg text-[11px]">
                    Check contrast
                  </span>
                </>
              )}
            </div>

            {level === "customize" && (
              <span className="font-mono text-[11px] text-muted">
                {scanHealthReport.contrastRatio}:1 contrast
              </span>
            )}
          </div>

          {scanHealthReport.issues.length > 0 && (
            <div className="p-2.5 rounded-xl bg-surface-subtle border border-border text-xs text-fg flex flex-col gap-1">
              {scanHealthReport.issues.map((issue, idx) => (
                <p key={idx} className="leading-snug flex items-start gap-1.5">
                  <span className="text-amber-500 shrink-0 font-bold">!</span>
                  <span>
                    <strong className="font-semibold">{issue.title}:</strong>{" "}
                    <span className="text-muted">{issue.description}</span>
                  </span>
                </p>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
