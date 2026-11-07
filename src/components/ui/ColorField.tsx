import React from "react";

export interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
  presets?: string[];
  helperText?: string;
}

const DEFAULT_PRESETS = [
  "#141414",
  "#ffffff",
  "#262626",
  "#525252",
  "#737373",
  "#a3a3a3",
  "#d4d4d4",
  "#f5f5f5",
];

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
        <label htmlFor={id} className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
          {label}
        </label>
        <span className="text-xs font-mono text-neutral-500 uppercase">{value}</span>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Color picker swatch button */}
        <div className="relative w-10 h-10 rounded-xl border border-neutral-300 dark:border-neutral-700 overflow-hidden shrink-0 shadow-inner">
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
          className="w-28 px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#181818] text-sm font-mono text-[#141414] dark:text-[#f7f7f6] focus:outline-none focus:ring-1 focus:ring-[#141414] dark:focus:ring-[#f7f7f6] focus:border-[#141414] dark:focus:border-[#f7f7f6] uppercase"
        />

        {/* Quick swatches */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {presets.slice(0, 5).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onChange(preset)}
              style={{ backgroundColor: preset }}
              className={`w-6 h-6 rounded-lg border transition-transform hover:scale-110 cursor-pointer ${
                value.toLowerCase() === preset.toLowerCase()
                  ? "ring-2 ring-[#141414] dark:ring-[#f7f7f6] border-white scale-105"
                  : "border-neutral-300 dark:border-neutral-700"
              }`}
              title={`Select ${preset}`}
              aria-label={`Select color ${preset}`}
            />
          ))}
        </div>
      </div>

      {helperText && (
        <p className="text-xs text-neutral-500 dark:text-neutral-400">{helperText}</p>
      )}
    </div>
  );
};
