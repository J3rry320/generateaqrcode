import React from "react";
import type { ScanHealthReport } from "@/lib/qr/health";

export interface ScanHealthProps {
  report: ScanHealthReport;
}

export const ScanHealth: React.FC<ScanHealthProps> = ({ report }) => {
  return (
    <div className="flex flex-col gap-2.5 p-3.5 rounded-2xl bg-neutral-50 dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-[#141414] dark:text-[#f7f7f6] flex items-center gap-1.5">
          <span>Scan Health &amp; Sizing</span>
          {report.isScannable ? (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-200/80 text-[#141414] dark:bg-[#282828] dark:text-[#f7f7f6] border border-neutral-300 dark:border-neutral-700">
              Optimal
            </span>
          ) : (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900">
              Caution
            </span>
          )}
        </span>
        <span className="text-neutral-500 dark:text-neutral-400 font-mono text-[11px]">
          Contrast: {report.contrastRatio}:1
        </span>
      </div>

      {report.issues.length > 0 && (
        <div className="flex flex-col gap-1.5 pt-1">
          {report.issues.map((issue, idx) => (
            <div
              key={idx}
              className={`p-2 rounded-xl flex items-start gap-2 text-[11px] ${
                issue.severity === "error"
                  ? "bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-900"
                  : "bg-neutral-100 dark:bg-[#202020] text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700"
              }`}
            >
              <span className="shrink-0 font-bold">
                {issue.severity === "error" ? "✕" : "!"}
              </span>
              <div className="flex flex-col">
                <span className="font-semibold">{issue.title}</span>
                <span>{issue.description}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-200 dark:border-neutral-800 text-[11px]">
        <div>
          <span className="block text-neutral-500 dark:text-neutral-400">Min Print Size</span>
          <span className="font-semibold text-[#141414] dark:text-[#f7f7f6]">
            {report.minPrintSizeCm} cm ({(report.minPrintSizeCm / 2.54).toFixed(1)} in)
          </span>
        </div>
        <div>
          <span className="block text-neutral-500 dark:text-neutral-400">Scan Distance</span>
          <span className="font-semibold text-[#141414] dark:text-[#f7f7f6]">
            Up to ~{report.recommendedDistanceCm} cm
          </span>
        </div>
      </div>
    </div>
  );
};
