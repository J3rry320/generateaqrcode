import React from "react";
import type { ScanHealthReport } from "@/lib/qr/health";

export interface ScanHealthProps {
  report: ScanHealthReport;
  matrixSize?: number;
  className?: string;
}

export const ScanHealth: React.FC<ScanHealthProps> = ({
  report,
  matrixSize,
  className = "",
}) => {
  return (
    <div className={`w-full flex flex-col gap-3 p-3.5 rounded-2xl bg-surface-subtle border border-border text-xs ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-semibold text-fg">
          <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Scan Health</span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-surface text-fg border border-border">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              report.isScannable ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          {report.isScannable ? "Optimal" : "Check issues"}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] text-muted">Contrast</span>
          <span className="font-mono font-semibold text-fg">
            {report.contrastRatio}:1
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] text-muted">Min Print</span>
          <span className="font-mono font-semibold text-fg">
            {report.minPrintSizeCm} cm
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] text-muted">
            {matrixSize ? "Grid" : "Distance"}
          </span>
          <span className="font-mono font-semibold text-fg">
            {matrixSize ? `${matrixSize}×${matrixSize}` : `${report.recommendedDistanceCm} cm`}
          </span>
        </div>
      </div>

      {report.issues.length > 0 && (
        <div className="flex flex-col gap-1.5 pt-2 border-t border-border">
          {report.issues.map((issue, idx) => (
            <div
              key={idx}
              className="p-2 rounded-xl flex items-start gap-2 text-xs leading-normal bg-surface text-fg border border-border"
            >
              <svg className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div className="flex flex-col">
                <span className="font-semibold">{issue.title}</span>
                <span className="text-muted">{issue.description}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
