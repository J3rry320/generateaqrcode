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
    <div className={`grid grid-cols-2 sm:grid-cols-4 gap-2 ${className}`}>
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
                ? "border-primary bg-surface text-fg font-semibold shadow-2xs ring-1 ring-primary"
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
            </div>
            <span>{p.label}</span>
          </button>
        );
      })}
    </div>
  );
};
