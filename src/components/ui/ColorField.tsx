import React from "react";
import { QR_FOREGROUND_SWATCHES } from "@/lib/accents";

export interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
  presets?: string[];
  helperText?: string;
}

const DEFAULT_PRESETS = [...QR_FOREGROUND_SWATCHES];

export const ColorField: React.FC<ColorFieldProps> = ({
  label,
  value,
  onChange,
  presets = DEFAULT_PRESETS,
  helperText,
}) => {
  const id = React.useId();

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-fg">
          {label}
        </label>
        <span className="text-xs font-mono text-muted uppercase">{value}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {/* Color picker swatch button */}
        <div className="relative w-10 h-10 rounded-xl border border-border overflow-hidden shrink-0 shadow-inner">
          <input
            id={id}
            type="color"
            value={value.startsWith("#") && value.length === 7 ? value : "#141414"}
            onChange={(e) => onChange(e.target.value)}
            className="absolute -inset-2 w-14 h-14 cursor-pointer opacity-0"
            title={`Pick ${label}`}
          />
          <div
            className="w-full h-full"
            style={{ backgroundColor: value }}
            aria-hidden="true"
          />
        </div>

        {/* Text input for hex */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#141414"
          className="w-28 min-h-[42px] px-3 py-2 rounded-xl border border-border bg-surface text-base sm:text-sm font-mono text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring uppercase"
        />

        {/* Quick swatches */}
        <div className="flex items-center gap-2 sm:gap-1.5 flex-wrap basis-full sm:basis-auto">
          {presets.slice(0, 5).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onChange(preset)}
              style={{ backgroundColor: preset }}
              className={`w-8 h-8 sm:w-6 sm:h-6 rounded-lg border transition-transform hover:scale-110 cursor-pointer ${
                value.toLowerCase() === preset.toLowerCase()
                  ? "ring-2 ring-ring border-white dark:border-black scale-105"
                  : "border-border"
              }`}
              title={`Select ${preset}`}
              aria-label={`Select color ${preset}`}
            />
          ))}
        </div>
      </div>

      {helperText && (
        <p className="text-xs text-muted leading-relaxed">{helperText}</p>
      )}
    </div>
  );
};
