"use client";

import React from "react";
import type { QrType } from "@/content/types";
import type { AllPayloadData, PayloadResult } from "@/lib/qr/payloads";
import type { QrStyle } from "@/lib/qr/types";
import type { Scene } from "@/lib/qr/scene";
import { evaluateScanHealth } from "@/lib/qr/health";
import {
  SectionNav,
  normalizeEditorSection,
  type EditorSection,
} from "./SectionNav";
import { TypeTabs } from "./TypeTabs";
import { TypeForm } from "./TypeForm";
import { ColorsPanel } from "./customize/ColorsPanel";
import { ShapePanel } from "./customize/ShapePanel";
import { FramePanel } from "./customize/FramePanel";
import { LogoPanel } from "./customize/LogoPanel";
import { ReliabilityPanel } from "./customize/AdvancedPanel";
import { ExportPanel } from "./customize/ExportPanel";
import { ScanHealth } from "./ScanHealth";
import { Checkbox } from "@/components/ui/Checkbox";

export interface StudioWorkspaceProps {
  currentType: QrType;
  onTypeChange: (type: QrType) => void;
  formData: AllPayloadData;
  onFormChange: (patch: Partial<AllPayloadData>) => void;
  payloadResult: PayloadResult;
  style: QrStyle;
  onStyleChange: (patch: Partial<QrStyle>) => void;
  rememberStyle: boolean;
  onToggleRemember: (checked: boolean) => void;
  scene: Scene | null;
  matrixSize: number;
  error: string | null;
  activeSection: EditorSection;
  onSectionChange: (section: EditorSection) => void;
  isDedicatedType?: boolean;
  onAutoSave: () => void;
}

export const StudioWorkspace: React.FC<StudioWorkspaceProps> = ({
  currentType,
  onTypeChange,
  formData,
  onFormChange,
  payloadResult,
  style,
  onStyleChange,
  rememberStyle,
  onToggleRemember,
  scene,
  matrixSize,
  error,
  activeSection,
  onSectionChange,
  isDedicatedType = false,
  onAutoSave,
}) => {
  const normalizedActive = normalizeEditorSection(activeSection);
  const scanHealthReport = evaluateScanHealth(matrixSize, style);
  const hasContent = Boolean(payloadResult.payload);

  return (
    <div className="flex flex-col gap-5 min-w-0">
      {/* Horizontal Sub-Navigation Pills — stays inside the exact same card shell */}
      <SectionNav activeSection={activeSection} onChange={onSectionChange} />

      {!hasContent && normalizedActive !== "content" && (
        <div className="px-4 py-2.5 rounded-2xl bg-surface-subtle border border-border flex items-center justify-between gap-3 text-xs">
          <span className="text-muted">
            Enter your link or content to activate live exports.
          </span>
          <button
            type="button"
            onClick={() => onSectionChange("content")}
            className="font-semibold text-fg hover:underline underline-offset-4 cursor-pointer shrink-0"
          >
            Add content →
          </button>
        </div>
      )}

      <div key={normalizedActive} className="animate-panel-in flex flex-col gap-4">
        {normalizedActive === "content" && (
          <div className="p-0 sm:p-4 sm:rounded-2xl sm:bg-surface-subtle/50 sm:border sm:border-border flex flex-col gap-4">
            {!isDedicatedType && (
              <TypeTabs
                currentType={currentType}
                onChange={onTypeChange}
                variant="expanded"
              />
            )}
            <TypeForm
              currentType={currentType}
              formData={formData}
              onChange={onFormChange}
              errors={payloadResult.errors}
            />
          </div>
        )}

        {normalizedActive === "design" && (
          <div className="flex flex-col gap-4">
            <ShapePanel style={style} onChange={onStyleChange} />
            <ColorsPanel style={style} onChange={onStyleChange} />
          </div>
        )}

        {normalizedActive === "frame" && (
          <FramePanel style={style} onChange={onStyleChange} />
        )}

        {normalizedActive === "logo" && (
          <LogoPanel style={style} onChange={onStyleChange} />
        )}

        {normalizedActive === "export" && (
          <div className="flex flex-col gap-5">
            <ExportPanel
              scene={scene}
              filenamePrefix={`qrcode-${currentType}`}
              onAutoSave={onAutoSave}
            />

            <details className="group rounded-2xl border border-border bg-surface-subtle/40 px-4 py-3">
              <summary className="list-none cursor-pointer flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-fg select-none">
                <span className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      scanHealthReport.isScannable ? "bg-emerald-500" : "bg-amber-500"
                    }`}
                  />
                  <span>Print quality &amp; reliability</span>
                </span>
                <span className="text-muted font-normal flex items-center gap-2 whitespace-nowrap">
                  <span>
                    {scanHealthReport.contrastRatio}:1 contrast · Min {scanHealthReport.minPrintSizeCm} cm
                  </span>
                  <span className="transition-transform duration-150 group-open:rotate-180">
                    ▾
                  </span>
                </span>
              </summary>

              <div className="pt-4 mt-3 border-t border-border-subtle flex flex-col gap-4">
                <ReliabilityPanel style={style} onChange={onStyleChange} />
                <ScanHealth report={scanHealthReport} matrixSize={matrixSize} />
              </div>
            </details>
          </div>
        )}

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
      </div>

      <div className="pt-4 border-t border-border-subtle flex items-center justify-between gap-3">
        <Checkbox
          checked={rememberStyle}
          onChange={onToggleRemember}
          label="Remember style on this device"
        />
      </div>
    </div>
  );
};

export const EditorMode = StudioWorkspace;
