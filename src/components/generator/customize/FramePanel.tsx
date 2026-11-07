import React from "react";
import type { QrStyle, FrameFont } from "@/lib/qr/types";
import { Field } from "@/components/ui/Field";
import { ColorField } from "@/components/ui/ColorField";
import { Segmented } from "@/components/ui/Segmented";

export interface FramePanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
}

const COMMON_PRESETS = [
  "SCAN ME",
  "SCAN FOR MENU",
  "CONNECT TO WI-FI",
  "SAVE CONTACT",
  "VIEW WEBSITE",
];

export const FramePanel: React.FC<FramePanelProps> = ({ style, onChange }) => {
  const frame = style.frame;

  const updateFrame = (patch: Partial<typeof frame>) => {
    onChange({ frame: { ...frame, ...patch } });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Quick Text Presets (Bottom Banner)
        </span>
        <div className="flex flex-wrap gap-1.5">
          {COMMON_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => updateFrame({ bottom: preset })}
              className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
                frame.bottom === preset
                  ? "bg-[#141414] text-[#fafaf9] dark:bg-[#f7f7f6] dark:text-[#121212] border-[#141414] dark:border-[#f7f7f6] font-semibold"
                  : "bg-neutral-100 dark:bg-[#202020] text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-[#282828]"
              }`}
            >
              {preset}
            </button>
          ))}
          {frame.bottom && (
            <button
              type="button"
              onClick={() => updateFrame({ top: "", bottom: "", left: "", right: "" })}
              className="px-2.5 py-1 text-xs rounded-lg border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
            >
              Clear Frame
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Top Text"
          placeholder="e.g. SPECIAL OFFER"
          value={frame.top}
          onChange={(e) => updateFrame({ top: e.target.value })}
        />
        <Field
          label="Bottom Text"
          placeholder="e.g. SCAN ME"
          value={frame.bottom}
          onChange={(e) => updateFrame({ bottom: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Left Side Text"
          placeholder="Rotated vertically"
          value={frame.left}
          onChange={(e) => updateFrame({ left: e.target.value })}
        />
        <Field
          label="Right Side Text"
          placeholder="Rotated vertically"
          value={frame.right}
          onChange={(e) => updateFrame({ right: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-neutral-200 dark:border-neutral-800">
        <ColorField
          label="Frame Band Color"
          value={frame.bandColor}
          onChange={(bandColor) => updateFrame({ bandColor })}
        />
        <ColorField
          label="Frame Text Color"
          value={frame.textColor}
          onChange={(textColor) => updateFrame({ textColor })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Segmented<FrameFont>
          label="Text Font"
          value={frame.font}
          onChange={(font) => updateFrame({ font })}
          options={[
            { value: "sans", label: "Clean Sans" },
            { value: "mono", label: "Tech Mono" },
          ]}
        />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-neutral-800 dark:text-neutral-200 flex justify-between">
            <span>Banner Thickness</span>
            <span className="text-xs text-neutral-500">{frame.textScale.toFixed(1)}x</span>
          </label>
          <input
            type="range"
            min="0.7"
            max="1.5"
            step="0.1"
            value={frame.textScale}
            onChange={(e) => updateFrame({ textScale: parseFloat(e.target.value) })}
            className="w-full accent-[#141414] dark:accent-[#f7f7f6] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
