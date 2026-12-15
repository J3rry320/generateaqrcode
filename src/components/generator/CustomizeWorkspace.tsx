"use client";

import React, { useState } from "react";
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
import { ALL_TYPES } from "./types-meta";
import {
  getTypeAccent,
  QR_BACKGROUND_SWATCHES,
  QR_FOREGROUND_SWATCHES,
} from "@/lib/accents";

export interface ColorThemePreset {
  id: string;
  label: string;
  fg: string;
  bg: string;
}

export interface StarterThemePreset {
  id: string;
  label: string;
  fg: string;
  bg: string;
  eyeColor?: string;
  moduleShape: QrStyle["moduleShape"];
  eyeShape: QrStyle["eyeShape"];
  frameBottom?: string;
  bandColor?: string;
  textColor?: string;
}

export const STARTER_THEMES: StarterThemePreset[] = [
  {
    id: "clean",
    label: "Clean",
    fg: "#000000",
    bg: "#ffffff",
    moduleShape: "square",
    eyeShape: "square",
  },
  {
    id: "cafe",
    label: "Café Menu",
    fg: "#451a03",
    bg: "#fffbeb",
    eyeColor: "#b45309",
    moduleShape: "rounded",
    eyeShape: "rounded",
    frameBottom: "SCAN FOR MENU",
    bandColor: "#78350f",
    textColor: "#ffffff",
  },
  {
    id: "modern",
    label: "Modern Tech",
    fg: "#1e3a8a",
    bg: "#ffffff",
    eyeColor: "#2563eb",
    moduleShape: "dots",
    eyeShape: "circle",
  },
  {
    id: "botanical",
    label: "Botanical",
    fg: "#065f46",
    bg: "#f0fdf4",
    eyeColor: "#047857",
    moduleShape: "leaf",
    eyeShape: "leaf",
  },
  {
    id: "badge",
    label: "Dark Badge",
    fg: "#ffffff",
    bg: "#141414",
    eyeColor: "#60a5fa",
    moduleShape: "diamond",
    eyeShape: "rounded",
  },
];

export const COLOR_PAIR_PRESETS: ColorThemePreset[] = [
  { id: "classic", label: "Classic", fg: "#000000", bg: "#ffffff" },
  { id: "charcoal", label: "Charcoal", fg: "#18181b", bg: "#fafaf9" },
  { id: "indigo", label: "Indigo", fg: "#312e81", bg: "#ffffff" },
  { id: "espresso", label: "Espresso", fg: "#451a03", bg: "#fffbeb" },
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
  hasContent: boolean;
  isDedicatedType?: boolean;
  onOpenStudio: () => void;
}

const TYPE_META_MAP = new Map(ALL_TYPES.map((t) => [t.type, t]));

export const CustomizeWorkspace: React.FC<CustomizeWorkspaceProps> = ({
  currentType,
  onTypeChange,
  formData,
  onFormChange,
  payloadResult,
  style,
  onStyleChange,
  error,
  hasContent,
  isDedicatedType = false,
  onOpenStudio,
}) => {
  const [contentExpanded, setContentExpanded] = useState(!hasContent);
  const typeMeta = TYPE_META_MAP.get(currentType);
  const accent = getTypeAccent(currentType);

  const handleBottomFrameChange = (bottom: string) => {
    onStyleChange({
      frame: {
        ...style.frame,
        bottom,
      },
    });
  };

  const handleApplyStarterTheme = (theme: StarterThemePreset) => {
    onStyleChange({
      fg: theme.fg,
      bg: theme.bg,
      transparentBg: false,
      eyeColor: theme.eyeColor,
      moduleShape: theme.moduleShape,
      eyeShape: theme.eyeShape,
      frame: {
        ...style.frame,
        bottom: theme.frameBottom ?? style.frame.bottom,
        bandColor: theme.bandColor ?? theme.fg,
        textColor: theme.textColor ?? "#ffffff",
      },
    });
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Compact / Collapsible Content Strip so styling is always front-and-center */}
      <div className="p-3 sm:p-4 rounded-2xl bg-surface-subtle/60 border border-border-subtle flex flex-col gap-3.5 sm:gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {typeMeta && (
              <span
                className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${accent.iconBg}`}
              >
                <typeMeta.icon className="w-3.5 h-3.5" />
              </span>
            )}
            <span className="text-xs font-semibold text-fg">
              {typeMeta?.label || "QR Content"}
            </span>
            {hasContent && !contentExpanded && (
              <span className="text-xs text-muted whitespace-nowrap">
                · Ready
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setContentExpanded((prev) => !prev)}
            className="text-xs font-semibold text-fg hover:underline underline-offset-4 cursor-pointer shrink-0"
          >
            {contentExpanded ? "Collapse" : "Edit content"}
          </button>
        </div>

        {(contentExpanded || !hasContent) && (
          <div className="flex flex-col gap-4 pt-1">
            {!isDedicatedType && (
              <TypeTabs currentType={currentType} onChange={onTypeChange} />
            )}
            <TypeForm
              currentType={currentType}
              formData={formData}
              onChange={onFormChange}
              errors={payloadResult.errors}
            />
          </div>
        )}

        {payloadResult.warnings.length > 0 && (
          <div className="p-3 rounded-xl bg-surface border border-border text-xs text-muted flex flex-col gap-1">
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

      {/* 0. Quick Starter Looks */}
      <div className="flex flex-col gap-2.5 min-w-0">
        <span className="text-xs font-semibold text-fg">
          Starter looks
        </span>
        <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible no-scrollbar py-0.5 -mx-0.5 px-0.5">
          {STARTER_THEMES.map((theme) => {
            const active =
              !style.transparentBg &&
              style.fg.toLowerCase() === theme.fg &&
              style.bg.toLowerCase() === theme.bg &&
              style.moduleShape === theme.moduleShape &&
              style.eyeShape === theme.eyeShape;
            return (
              <button
                key={theme.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleApplyStarterTheme(theme)}
                className={`shrink-0 min-h-[36px] sm:min-h-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? "border-primary bg-type-soft text-fg font-semibold ring-1 ring-primary"
                    : "border-border bg-surface text-muted hover:text-fg hover:bg-surface-hover"
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-border overflow-hidden flex shrink-0"
                  aria-hidden="true"
                >
                  <span className="w-1/2 h-full" style={{ backgroundColor: theme.fg }} />
                  <span
                    className="w-1/2 h-full"
                    style={{ backgroundColor: theme.eyeColor || theme.bg }}
                  />
                </span>
                <span>{theme.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Pattern Style */}
      <div className="pt-5 border-t border-border-subtle flex flex-col gap-3">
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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-fg">
            <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4 4 4 0 014-4h1a4 4 0 014 4v1a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
            <span>Colors</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-1.5">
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
                  className={`w-7 h-7 sm:w-6 sm:h-6 rounded-lg border overflow-hidden flex cursor-pointer transition-transform hover:scale-105 ${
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
            label="Dots & pattern"
            value={style.fg}
            onChange={(fg) => onStyleChange({ fg })}
            presets={[...QR_FOREGROUND_SWATCHES]}
          />
          {!style.transparentBg && (
            <ColorField
              label="Background"
              value={style.bg}
              onChange={(bg) => onStyleChange({ bg })}
              presets={[...QR_BACKGROUND_SWATCHES]}
            />
          )}
        </div>

        <div className="flex flex-col gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-4">
            <Checkbox
              checked={style.transparentBg}
              onChange={(transparentBg) => onStyleChange({ transparentBg })}
              label="Transparent background"
            />
            <Checkbox
              checked={!style.eyeColor}
              onChange={(match) =>
                onStyleChange({ eyeColor: match ? undefined : style.fg })
              }
              label="Corner eyes match dot color"
            />
          </div>

          {style.eyeColor && (
            <ColorField
              label="Corner eyes"
              value={style.eyeColor}
              onChange={(eyeColor) => onStyleChange({ eyeColor })}
              presets={[...QR_FOREGROUND_SWATCHES]}
            />
          )}
        </div>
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

        <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto sm:overflow-visible no-scrollbar py-0.5">
          {FRAME_TEXT_PRESETS.slice(0, 4).map((preset) => {
            const active = style.frame.bottom === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => handleBottomFrameChange(active ? "" : preset)}
                className={`shrink-0 min-h-[34px] sm:min-h-0 px-3 sm:px-2.5 py-1.5 sm:py-1 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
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

      {/* Escalation to Print Studio */}
      <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-muted">
          Corner eyes, 4-sided frames, error correction &amp; print specs
        </span>
        <button
          type="button"
          onClick={onOpenStudio}
          className="w-full sm:w-auto min-h-[40px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-type-soft-border bg-type-soft hover:opacity-90 text-xs font-semibold text-fg transition-opacity cursor-pointer"
        >
          <span>Print Studio</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};
