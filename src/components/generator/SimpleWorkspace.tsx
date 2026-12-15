"use client";

import React from "react";
import Link from "next/link";
import type { QrType } from "@/content/types";
import type { AllPayloadData, PayloadResult } from "@/lib/qr/payloads";
import { TypeTabs } from "./TypeTabs";
import { TypeForm } from "./TypeForm";
import { ALL_TYPES } from "./types-meta";
import { getTypeAccent } from "@/lib/accents";

export interface SimpleWorkspaceProps {
  currentType: QrType;
  onTypeChange: (type: QrType) => void;
  formData: AllPayloadData;
  onFormChange: (patch: Partial<AllPayloadData>) => void;
  payloadResult: PayloadResult;
  error: string | null;
  isDedicatedType?: boolean;
  onCustomizeClick: () => void;
}

const TYPE_META_MAP = new Map(ALL_TYPES.map((t) => [t.type, t]));

export const SimpleWorkspace: React.FC<SimpleWorkspaceProps> = ({
  currentType,
  onTypeChange,
  formData,
  onFormChange,
  payloadResult,
  error,
  isDedicatedType = false,
  onCustomizeClick,
}) => {
  const typeMeta = TYPE_META_MAP.get(currentType);
  const accent = getTypeAccent(currentType);

  return (
    <div className="flex flex-col gap-5">
      {isDedicatedType && typeMeta ? (
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-2.5">
            <span
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${accent.iconBg}`}
            >
              <typeMeta.icon className="w-4 h-4" />
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-fg leading-tight">
                {typeMeta.label}
              </span>
              <span className="text-xs text-muted">{typeMeta.description}</span>
            </div>
          </div>
          <Link
            href="/"
            className="text-xs font-medium text-muted hover:text-fg transition-colors shrink-0"
          >
            All formats →
          </Link>
        </div>
      ) : (
        <TypeTabs currentType={currentType} onChange={onTypeChange} />
      )}

      <TypeForm
        currentType={currentType}
        formData={formData}
        onChange={onFormChange}
        errors={payloadResult.errors}
      />

      {payloadResult.warnings.length > 0 && (
        <div className="p-3.5 rounded-2xl bg-surface-subtle border border-border text-xs text-muted flex flex-col gap-1">
          {payloadResult.warnings.map((w, idx) => (
            <p key={idx}>{w}</p>
          ))}
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-800 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-semibold text-fg">
            Make it match your brand
          </span>
          <span className="text-xs text-muted">
            Add custom colors, your logo, or a label frame
          </span>
        </div>
        <button
          type="button"
          onClick={onCustomizeClick}
          className="w-full sm:w-auto min-h-[40px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-type-soft-border bg-type-soft hover:opacity-90 text-xs font-semibold text-fg transition-opacity cursor-pointer"
        >
          <span>Style &amp; Logo</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};
