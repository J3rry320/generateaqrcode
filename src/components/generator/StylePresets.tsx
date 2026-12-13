"use client";

import React from "react";
import type { QrStyle, ModuleShape, EyeShape } from "@/lib/qr/types";

export interface StylePresetItem {
  id: string;
  label: string;
  moduleShape: ModuleShape;
  eyeShape: EyeShape;
}

export const PRESETS: StylePresetItem[] = [
  { id: "classic", label: "Classic", moduleShape: "square", eyeShape: "square" },
  { id: "rounded", label: "Rounded", moduleShape: "rounded", eyeShape: "rounded" },
  { id: "dots", label: "Dots", moduleShape: "dots", eyeShape: "rounded" },
  { id: "soft", label: "Soft", moduleShape: "rounded", eyeShape: "square" },
  { id: "diamond", label: "Diamond", moduleShape: "diamond", eyeShape: "square" },
  { id: "leaf", label: "Leaf", moduleShape: "leaf", eyeShape: "leaf" },
];

export interface StylePresetsProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
  className?: string;
}

export const StylePresets: React.FC<StylePresetsProps> = ({
  style,
  onChange,
  className = "",
}) => {
  const currentPreset =
    PRESETS.find(
      (p) => p.moduleShape === style.moduleShape && p.eyeShape === style.eyeShape
    )?.id || "custom";

  const handleSelectPreset = (p: StylePresetItem) => {
    onChange({
      moduleShape: p.moduleShape,
      eyeShape: p.eyeShape,
    });
  };

  return (
    <div className={`grid grid-cols-2 sm:grid-cols-3 gap-2 ${className}`}>
      {PRESETS.map((p) => {
        const isSelected = currentPreset === p.id;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => handleSelectPreset(p)}
            aria-pressed={isSelected}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-medium transition-colors cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-ring ${
              isSelected
                ? "border-primary bg-type-soft text-fg font-semibold shadow-2xs ring-1 ring-primary"
                : "border-border bg-surface text-muted hover:text-fg hover:bg-surface-hover"
            }`}
          >
            <div className="w-4 h-4 flex items-center justify-center shrink-0">
              {p.id === "classic" && (
                <div className="w-3.5 h-3.5 border-2 border-current flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-current" />
                </div>
              )}
              {p.id === "rounded" && (
                <div className="w-3.5 h-3.5 border-2 border-current rounded-md flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-xs bg-current" />
                </div>
              )}
              {p.id === "dots" && (
                <div className="w-3.5 h-3.5 flex items-center justify-center gap-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-current" />
                  <div className="w-1.5 h-1.5 rounded-full bg-current" />
                </div>
              )}
              {p.id === "soft" && (
                <div className="w-3.5 h-3.5 border-2 border-current flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-xs bg-current" />
                </div>
              )}
              {p.id === "diamond" && (
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M8 1.5 L14.5 8 L8 14.5 L1.5 8 Z" fill="currentColor" />
                </svg>
              )}
              {p.id === "leaf" && (
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M6.5 2 H14 V9.5 A4.5 4.5 0 0 1 9.5 14 H2 V6.5 A4.5 4.5 0 0 1 6.5 2 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="8" cy="8" r="1.7" fill="currentColor" />
                </svg>
              )}
            </div>
            <span>{p.label}</span>
          </button>
        );
      })}
    </div>
  );
};
