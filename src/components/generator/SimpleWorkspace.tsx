"use client";

import React from "react";
import type { QrType } from "@/content/types";
import type { AllPayloadData, PayloadResult } from "@/lib/qr/payloads";
import { TypeTabs } from "./TypeTabs";
import { TypeForm } from "./TypeForm";

export interface SimpleWorkspaceProps {
  currentType: QrType;
  onTypeChange: (type: QrType) => void;
  formData: AllPayloadData;
  onFormChange: (patch: Partial<AllPayloadData>) => void;
  payloadResult: PayloadResult;
  error: string | null;
  onCustomizeClick: () => void;
}

export const SimpleWorkspace: React.FC<SimpleWorkspaceProps> = ({
  currentType,
  onTypeChange,
  formData,
  onFormChange,
  payloadResult,
  error,
  onCustomizeClick,
}) => {
  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-xs flex flex-col gap-5">
      <TypeTabs currentType={currentType} onChange={onTypeChange} />

      <TypeForm
        currentType={currentType}
        formData={formData}
        onChange={onFormChange}
        errors={payloadResult.errors}
      />

      {payloadResult.warnings.length > 0 && (
        <div className="p-3 rounded-xl bg-surface-subtle border border-border text-xs text-muted flex flex-col gap-1">
          {payloadResult.warnings.map((w, idx) => (
            <p key={idx}>{w}</p>
          ))}
        </div>
      )}

      {error && (
        <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-800 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-muted">
          Add colors, a logo, or a label frame
        </span>
        <button
          type="button"
          onClick={onCustomizeClick}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-surface-subtle hover:bg-surface-hover text-xs font-semibold text-fg transition-colors cursor-pointer"
        >
          <svg className="w-3.5 h-3.5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          <span>Customize</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};
