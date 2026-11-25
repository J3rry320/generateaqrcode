"use client";

import React, { useState } from "react";
import type { QrType } from "@/content/types";
import type { AllPayloadData, PayloadResult } from "@/lib/qr/payloads";
import type { QrStyle } from "@/lib/qr/types";
import type { Scene } from "@/lib/qr/scene";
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
  error: string | null;
  initialSection?: EditorSection;
  onAutoSave: () => void;
  previewDock: React.ReactNode;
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
  error,
  initialSection = "content",
  onAutoSave,
  previewDock,
}) => {
  const [activeSection, setActiveSection] = useState<EditorSection>(() =>
    normalizeEditorSection(initialSection)
  );

  const normalizedActive = normalizeEditorSection(activeSection);

  return (
    <div className="rounded-2xl bg-surface border border-border shadow-xs overflow-hidden flex flex-col lg:flex-row min-w-0">
      {/* Tool Rail: horizontal toolbar on mobile, left vertical rail on desktop */}
      <aside className="lg:w-52 shrink-0 border-b lg:border-b-0 lg:border-r border-border bg-surface-subtle/50 p-3 lg:p-4 flex flex-col justify-between gap-4">
        <SectionNav
          activeSection={activeSection}
          onChange={setActiveSection}
        />

        <div className="hidden lg:block pt-4 border-t border-border">
          <Checkbox
            checked={rememberStyle}
            onChange={onToggleRemember}
            label="Remember style"
          />
        </div>
      </aside>

      {/* Center Inspector */}
      <div className="flex-1 min-w-0 p-5 sm:p-6 flex flex-col gap-4">
        {normalizedActive === "content" && (
          <div className="p-4 rounded-2xl bg-surface-subtle/50 border border-border flex flex-col gap-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-fg">
              <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span>QR Content</span>
            </div>
            <TypeTabs
              currentType={currentType}
              onChange={onTypeChange}
              variant="expanded"
            />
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
          <div className="flex flex-col gap-4">
            <ExportPanel
              scene={scene}
              filenamePrefix={`qrcode-${currentType}`}
              onAutoSave={onAutoSave}
            />
            <ReliabilityPanel style={style} onChange={onStyleChange} />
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

        <div className="lg:hidden pt-3 border-t border-border-subtle">
          <Checkbox
            checked={rememberStyle}
            onChange={onToggleRemember}
            label="Remember style on this device"
          />
        </div>
      </div>

      {/* Right Artboard & Telemetry Dock (stacks below inspector on mobile) */}
      <div className="lg:w-[370px] xl:w-[390px] shrink-0 border-t lg:border-t-0 lg:border-l border-border bg-surface-subtle/30 p-5 sm:p-6 flex flex-col items-center gap-4">
        {previewDock}
      </div>
    </div>
  );
};

export const EditorMode = StudioWorkspace;
