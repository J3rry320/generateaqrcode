import React from "react";
import type { QrStyle, ModuleShape, EyeShape } from "@/lib/qr/types";

export interface ShapePanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
}

const MODULE_OPTIONS: ReadonlyArray<{
  value: ModuleShape;
  label: string;
}> = [
  { value: "square", label: "Square" },
  { value: "rounded", label: "Rounded" },
  { value: "dots", label: "Dots" },
  { value: "diamond", label: "Diamond" },
  { value: "leaf", label: "Leaf" },
];

const EYE_OPTIONS: ReadonlyArray<{
  value: EyeShape;
  label: string;
}> = [
  { value: "square", label: "Square" },
  { value: "rounded", label: "Rounded" },
  { value: "circle", label: "Circle" },
  { value: "leaf", label: "Leaf" },
];

export const ShapePanel: React.FC<ShapePanelProps> = ({ style, onChange }) => {
  return (
    <div className="p-3 sm:p-4 rounded-2xl bg-surface-subtle/50 border border-border flex flex-col gap-4 sm:gap-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-fg">
        <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 2a2 2 0 114 0 2 2 0 01-4 0z" />
        </svg>
        <span>Pattern &amp; Corner Eyes</span>
      </div>

      {/* Data Module Shapes */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-fg">Pattern Dots</span>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {MODULE_OPTIONS.map((opt) => {
            const active = style.moduleShape === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ moduleShape: opt.value })}
                className={`py-2 px-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer flex flex-col items-center gap-1.5 ${
                  active
                    ? "border-primary bg-type-soft text-fg font-semibold ring-1 ring-primary"
                    : "border-border bg-surface text-muted hover:text-fg hover:bg-surface-hover"
                }`}
              >
                <svg viewBox="0 0 16 16" className="w-4 h-4" aria-hidden="true">
                  {opt.value === "square" && (
                    <>
                      <rect x="2" y="2" width="5" height="5" fill="currentColor" />
                      <rect x="9" y="2" width="5" height="5" fill="currentColor" />
                      <rect x="2" y="9" width="5" height="5" fill="currentColor" />
                      <rect x="9" y="9" width="5" height="5" fill="currentColor" />
                    </>
                  )}
                  {opt.value === "rounded" && (
                    <>
                      <rect x="2" y="2" width="5" height="5" rx="1.6" fill="currentColor" />
                      <rect x="9" y="2" width="5" height="5" rx="1.6" fill="currentColor" />
                      <rect x="2" y="9" width="5" height="5" rx="1.6" fill="currentColor" />
                      <rect x="9" y="9" width="5" height="5" rx="1.6" fill="currentColor" />
                    </>
                  )}
                  {opt.value === "dots" && (
                    <>
                      <circle cx="4.5" cy="4.5" r="2.4" fill="currentColor" />
                      <circle cx="11.5" cy="4.5" r="2.4" fill="currentColor" />
                      <circle cx="4.5" cy="11.5" r="2.4" fill="currentColor" />
                      <circle cx="11.5" cy="11.5" r="2.4" fill="currentColor" />
                    </>
                  )}
                  {opt.value === "diamond" && (
                    <>
                      <path d="M4.5 1.8 L7.2 4.5 L4.5 7.2 L1.8 4.5 Z" fill="currentColor" />
                      <path d="M11.5 1.8 L14.2 4.5 L11.5 7.2 L8.8 4.5 Z" fill="currentColor" />
                      <path d="M4.5 8.8 L7.2 11.5 L4.5 14.2 L1.8 11.5 Z" fill="currentColor" />
                      <path d="M11.5 8.8 L14.2 11.5 L11.5 14.2 L8.8 11.5 Z" fill="currentColor" />
                    </>
                  )}
                  {opt.value === "leaf" && (
                    <>
                      <path d="M4.2 2 H7 V4.8 A2.2 2.2 0 0 1 4.8 7 H2 V4.2 A2.2 2.2 0 0 1 4.2 2 Z" fill="currentColor" />
                      <path d="M11.2 2 H14 V4.8 A2.2 2.2 0 0 1 11.8 7 H9 V4.2 A2.2 2.2 0 0 1 11.2 2 Z" fill="currentColor" />
                      <path d="M4.2 9 H7 V11.8 A2.2 2.2 0 0 1 4.8 14 H2 V11.2 A2.2 2.2 0 0 1 4.2 9 Z" fill="currentColor" />
                      <path d="M11.2 9 H14 V11.8 A2.2 2.2 0 0 1 11.8 14 H9 V11.2 A2.2 2.2 0 0 1 11.2 9 Z" fill="currentColor" />
                    </>
                  )}
                </svg>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Corner Eye Shapes */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-fg">Corner Eyes</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {EYE_OPTIONS.map((opt) => {
            const active = style.eyeShape === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ eyeShape: opt.value })}
                className={`py-2 px-2.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                  active
                    ? "border-primary bg-type-soft text-fg font-semibold ring-1 ring-primary"
                    : "border-border bg-surface text-muted hover:text-fg hover:bg-surface-hover"
                }`}
              >
                <svg viewBox="0 0 16 16" className="w-4 h-4 shrink-0" aria-hidden="true">
                  {opt.value === "square" && (
                    <>
                      <rect x="2" y="2" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" />
                      <rect x="6" y="6" width="4" height="4" fill="currentColor" />
                    </>
                  )}
                  {opt.value === "rounded" && (
                    <>
                      <rect x="2" y="2" width="12" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
                      <rect x="6" y="6" width="4" height="4" rx="1" fill="currentColor" />
                    </>
                  )}
                  {opt.value === "circle" && (
                    <>
                      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle cx="8" cy="8" r="2.3" fill="currentColor" />
                    </>
                  )}
                  {opt.value === "leaf" && (
                    <>
                      <path d="M5.5 2 H14 V10.5 A3.5 3.5 0 0 1 10.5 14 H2 V5.5 A3.5 3.5 0 0 1 5.5 2 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                      <rect x="6" y="6" width="4" height="4" rx="1" fill="currentColor" />
                    </>
                  )}
                </svg>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
