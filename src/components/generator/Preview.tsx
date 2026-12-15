"use client";

import React, { useState } from "react";
import type { Scene } from "@/lib/qr/scene";
import type { QrStyle } from "@/lib/qr/types";
import type { GeneratorLevel } from "./ModeSwitch";
import { useQrVerification, type QrVerificationState } from "./useQrVerification";

export interface PreviewProps {
  scene: Scene | null;
  payload: string | null;
  style: QrStyle;
  matrixSize?: number;
  level?: GeneratorLevel;
  verificationState?: QrVerificationState;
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

export const QrSkeleton: React.FC<{ style: QrStyle }> = ({ style }) => {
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
      className="w-full h-full text-fg/15"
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
  verificationState,
  className = "",
}) => {
  const [showContrastInfo, setShowContrastInfo] = useState(false);

  // Always invoke hook unconditionally; pass null when parent supplies shared state
  const localVerification = useQrVerification(
    verificationState ? null : scene,
    verificationState ? null : payload,
    style,
    matrixSize
  );

  const state = verificationState ?? localVerification;

  if (!scene || !payload || !state.svgMarkup) {
    return (
      <div className={`flex flex-col gap-3.5 w-full ${className}`}>
        <div className="relative w-full max-w-[220px] sm:max-w-[260px] lg:max-w-[280px] mx-auto aspect-square rounded-2xl border border-dashed border-border bg-surface-subtle/75 p-5 flex items-center justify-center overflow-hidden">
          <QrSkeleton style={style} />
        </div>

        <div className="flex items-center justify-between px-1 text-xs text-muted w-full">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-border shrink-0" />
            <span className="text-xs text-muted">
              Your QR code appears here as you type
            </span>
          </div>
        </div>
      </div>
    );
  }

  const { isVerifying, isHealthy, verification, scanHealthReport, svgMarkup } =
    state;
  const showContrastReadout = level === "customize" || level === "studio";
  const showWarningBadge = !isVerifying && !isHealthy;
  const hasDecodeFailure =
    !isVerifying && verification && !verification.scannable;
  const showStatusRow = showWarningBadge || showContrastReadout;

  return (
    <div className={`flex flex-col gap-3.5 w-full ${className}`}>
      {/* Visual QR Container */}
      <div className="relative w-full max-w-[220px] sm:max-w-[260px] lg:max-w-[280px] mx-auto aspect-square rounded-2xl border border-border bg-surface p-3.5 sm:p-4 shadow-xs flex items-center justify-center overflow-hidden">
        <div
          className="w-full h-full flex items-center justify-center transition-all duration-150"
          role="img"
          aria-label={`QR Code for ${payload.slice(0, 40)}`}
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      </div>

      {/* Conditional warning (only when needed) + contrast readout */}
      {showStatusRow && (
        <div className="flex flex-col gap-2 w-full">
          <div className="flex items-center justify-between gap-2 px-1 text-xs text-muted w-full">
            <div className="flex items-center gap-2 min-w-0">
              {showWarningBadge && (
                <>
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-amber-600 dark:bg-amber-400 shrink-0"
                  />
                  <span className="font-semibold text-amber-800 dark:text-amber-300 text-xs truncate">
                    {hasDecodeFailure && scanHealthReport.issues.length === 0
                      ? "Scan check failed: adjust colors or logo"
                      : "Check contrast for easy scanning"}
                  </span>
                </>
              )}
            </div>

            {showContrastReadout && (
              <div className="inline-flex items-center gap-1.5 shrink-0 ml-auto">
                <span className="font-mono text-[11px] text-muted">
                  {scanHealthReport.contrastRatio}:1 contrast
                </span>
                <button
                  type="button"
                  onClick={() => setShowContrastInfo((prev) => !prev)}
                  aria-expanded={showContrastInfo}
                  aria-label="Explain QR contrast ratio"
                  title="What does contrast ratio mean?"
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full text-subtle hover:text-fg hover:bg-surface-subtle transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {showContrastReadout && showContrastInfo && (
            <div className="p-3 rounded-2xl bg-surface-subtle border border-border text-xs text-muted leading-relaxed flex flex-col gap-1 animate-panel-in">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-fg">
                  Why contrast matters ({scanHealthReport.contrastRatio}:1)
                </span>
                <button
                  type="button"
                  onClick={() => setShowContrastInfo(false)}
                  aria-label="Close contrast explanation"
                  className="text-[11px] font-medium text-subtle hover:text-fg transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
              <p>
                Contrast measures how clearly your dark QR dots stand out from
                the background, from <span className="font-mono text-fg">1:1</span>{" "}
                up to <span className="font-mono text-fg">21:1</span>. Aim for{" "}
                <strong className="text-fg">4.0:1 or higher</strong> with dark
                dots on a light background so phone cameras scan reliably in dim
                lighting or glare.
              </p>
            </div>
          )}
        </div>
      )}

      {(scanHealthReport.issues.length > 0 ||
        (hasDecodeFailure && verification?.message)) && (
        <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-xs text-fg flex flex-col gap-1.5">
          {scanHealthReport.issues.map((issue, idx) => (
            <p key={idx} className="leading-snug flex items-start gap-2">
              <span className="text-amber-700 dark:text-amber-400 shrink-0 font-bold">
                !
              </span>
              <span>
                <strong className="font-semibold">{issue.title}:</strong>{" "}
                <span className="text-muted">{issue.description}</span>
              </span>
            </p>
          ))}
          {hasDecodeFailure && verification?.message && (
            <p className="leading-snug flex items-start gap-2">
              <span className="text-amber-700 dark:text-amber-400 shrink-0 font-bold">
                !
              </span>
              <span>
                <strong className="font-semibold">Scan check warning:</strong>{" "}
                <span className="text-muted">{verification.message}</span>
              </span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};
