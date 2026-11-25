"use client";

import React from "react";
import type { QrType } from "@/content/types";
import type { AllPayloadData, PayloadResult } from "@/lib/qr/payloads";
import type { QrStyle } from "@/lib/qr/types";
import { TypeTabs } from "./TypeTabs";
import { TypeForm } from "./TypeForm";
import { StylePresets } from "./StylePresets";
import { LogoPanel } from "./customize/LogoPanel";
import { FRAME_TEXT_PRESETS } from "./customize/FramePanel";
import { ColorField } from "@/components/ui/ColorField";
import { Checkbox } from "@/components/ui/Checkbox";
import { Field } from "@/components/ui/Field";

export interface ColorThemePreset {
  id: string;
  label: string;
  fg: string;
  bg: string;
}

export const COLOR_PAIR_PRESETS: ColorThemePreset[] = [
  { id: "classic", label: "Classic", fg: "#000000", bg: "#ffffff" },
  { id: "charcoal", label: "Charcoal", fg: "#18181b", bg: "#fafaf9" },
  { id: "navy", label: "Navy", fg: "#0f172a", bg: "#ffffff" },
  { id: "forest", label: "Forest", fg: "#14532d", bg: "#ffffff" },
  { id: "inverted", label: "Inverted", fg: "#ffffff", bg: "#141414" },
];

export interface CustomizeWorkspaceProps {
  currentType: QrType;
  onTypeChange: (type: QrType) => void;
  formData: AllPayloadData;
  onFormChange: (patch: Partial<AllPayloadData>) => void;
  payloadResult: PayloadResult;
  style: QrStyle;
  onStyleChange: (patch: Partial<QrStyle>) => void;
  error: string | null;
  onOpenStudio: () => void;
}

export const CustomizeWorkspace: React.FC<CustomizeWorkspaceProps> = ({
  currentType,
  onTypeChange,
  formData,
  onFormChange,
  payloadResult,
  style,
  onStyleChange,
  error,
  onOpenStudio,
}) => {
  const handleBottomFrameChange = (bottom: string) => {
    onStyleChange({
      frame: {
        ...style.frame,
        bottom,
      },
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Content Block */}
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
      </div>

      {/* Essential Customizations Card */}
      <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-xs flex flex-col gap-5">
        {/* 1. Pattern Style */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-fg">
            <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 2a2 2 0 114 0 2 2 0 01-4 0z" />
            </svg>
            <span>Pattern Style</span>
          </div>
          <StylePresets style={style} onChange={onStyleChange} />
        </div>

        {/* 2. Colors */}
        <div className="pt-5 border-t border-border-subtle flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-fg">
              <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4 4 4 0 014-4h1a4 4 0 014 4v1a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
              <span>Colors</span>
            </div>

            <div className="flex items-center gap-1.5">
              {COLOR_PAIR_PRESETS.map((pair) => {
                const active =
                  !style.transparentBg &&
                  style.fg.toLowerCase() === pair.fg &&
                  style.bg.toLowerCase() === pair.bg;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    title={pair.label}
                    aria-label={`${pair.label} colors`}
                    onClick={() =>
                      onStyleChange({
                        fg: pair.fg,
                        bg: pair.bg,
                        transparentBg: false,
                      })
                    }
                    className={`w-6 h-6 rounded-lg border overflow-hidden flex cursor-pointer transition-transform hover:scale-105 ${
                      active ? "ring-2 ring-ring border-surface" : "border-border"
                    }`}
                  >
                    <span className="w-1/2 h-full" style={{ backgroundColor: pair.fg }} />
                    <span className="w-1/2 h-full" style={{ backgroundColor: pair.bg }} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ColorField
              label="Foreground"
              value={style.fg}
              onChange={(fg) => onStyleChange({ fg })}
            />
            {!style.transparentBg && (
              <ColorField
                label="Background"
                value={style.bg}
                onChange={(bg) => onStyleChange({ bg })}
              />
            )}
          </div>

          <Checkbox
            checked={style.transparentBg}
            onChange={(transparentBg) => onStyleChange({ transparentBg })}
            label="Transparent background"
          />
        </div>

        {/* 3. Center Logo */}
        <div className="pt-5 border-t border-border-subtle flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-fg">
            <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Center Logo</span>
          </div>
          <LogoPanel style={style} onChange={onStyleChange} compact />
        </div>

        {/* 4. Call-to-Action Label */}
        <div className="pt-5 border-t border-border-subtle flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-fg">
              <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h6m-6 4h10M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
              </svg>
              <span>Frame Label</span>
            </div>
            {style.frame.bottom && (
              <button
                type="button"
                onClick={() => handleBottomFrameChange("")}
                className="text-xs text-muted hover:text-fg underline underline-offset-2 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FRAME_TEXT_PRESETS.slice(0, 4).map((preset) => {
              const active = style.frame.bottom === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleBottomFrameChange(active ? "" : preset)}
                  className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? "bg-primary text-primary-fg border-primary font-semibold shadow-2xs"
                      : "bg-surface-subtle text-muted border-border hover:bg-surface-hover hover:text-fg"
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>

          <Field
            label="Bottom text"
            placeholder="e.g. SCAN ME"
            value={style.frame.bottom}
            onChange={(e) => handleBottomFrameChange(e.target.value)}
          />
        </div>

        {/* Escalation to Level 3 */}
        <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-muted">
            Corner eyes, 4-sided frames, error correction &amp; print specs
          </span>
          <button
            type="button"
            onClick={onOpenStudio}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-surface-subtle hover:bg-surface-hover text-xs font-semibold text-fg transition-colors cursor-pointer"
          >
            <span>Pro Editor</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};
