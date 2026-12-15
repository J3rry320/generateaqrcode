import React from "react";
import type { QrStyle, FrameFont } from "@/lib/qr/types";
import { Field } from "@/components/ui/Field";
import { ColorField } from "@/components/ui/ColorField";
import { Segmented } from "@/components/ui/Segmented";
import { Checkbox } from "@/components/ui/Checkbox";
import { QR_FOREGROUND_SWATCHES } from "@/lib/accents";

export interface FramePanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
}

export const FRAME_TEXT_PRESETS = [
  "SCAN ME",
  "SCAN FOR MENU",
  "CONNECT TO WI-FI",
  "SAVE CONTACT",
  "VIEW WEBSITE",
] as const;

export const FramePanel: React.FC<FramePanelProps> = ({ style, onChange }) => {
  const frame = style.frame;
  const hasAnyFrameText = Boolean(
    frame.top || frame.bottom || frame.left || frame.right
  );

  const updateFrame = (patch: Partial<typeof frame>) => {
    onChange({ frame: { ...frame, ...patch } });
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Labels */}
      <div className="p-3 sm:p-4 rounded-2xl bg-surface-subtle/50 border border-border flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-fg">
            <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h6m-6 4h10M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
            </svg>
            <span>Frame Labels</span>
          </div>
          {hasAnyFrameText && (
            <button
              type="button"
              onClick={() => updateFrame({ top: "", bottom: "", left: "", right: "" })}
              className="px-2.5 py-1 text-xs rounded-lg border border-border bg-surface text-muted hover:text-fg hover:bg-surface-hover transition-colors cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto sm:overflow-visible no-scrollbar py-0.5">
          {FRAME_TEXT_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => updateFrame({ bottom: preset })}
              className={`shrink-0 min-h-[34px] sm:min-h-0 px-3 sm:px-2.5 py-1.5 sm:py-1 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                frame.bottom === preset
                  ? "bg-primary text-primary-fg border-primary font-semibold shadow-2xs"
                  : "bg-surface text-muted border-border hover:bg-surface-hover hover:text-fg"
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field
            label="Top"
            placeholder="e.g. SPECIAL OFFER"
            value={frame.top}
            onChange={(e) => updateFrame({ top: e.target.value })}
          />
          <Field
            label="Bottom"
            placeholder="e.g. SCAN ME"
            value={frame.bottom}
            onChange={(e) => updateFrame({ bottom: e.target.value })}
          />
          <Field
            label="Left"
            placeholder="Rotated vertically"
            value={frame.left}
            onChange={(e) => updateFrame({ left: e.target.value })}
          />
          <Field
            label="Right"
            placeholder="Rotated vertically"
            value={frame.right}
            onChange={(e) => updateFrame({ right: e.target.value })}
          />
        </div>
      </div>

      {/* Frame Appearance */}
      <div className="p-3 sm:p-4 rounded-2xl bg-surface-subtle/50 border border-border flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-fg">
            <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4 4 4 0 014-4h1a4 4 0 014 4v1a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
            <span>Frame Style</span>
          </div>
          <button
            type="button"
            onClick={() => updateFrame({ bandColor: style.fg })}
            className="text-xs font-medium text-fg hover:underline underline-offset-4 cursor-pointer"
          >
            Match QR color
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ColorField
            label="Band Color"
            value={frame.bandColor}
            onChange={(bandColor) => updateFrame({ bandColor })}
            presets={[...QR_FOREGROUND_SWATCHES]}
          />
          <ColorField
            label="Text Color"
            value={frame.textColor}
            onChange={(textColor) => updateFrame({ textColor })}
          />
        </div>

        <Checkbox
          checked={frame.rounded}
          onChange={(rounded) => updateFrame({ rounded })}
          label="Rounded outer corners"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border">
          <Segmented<FrameFont>
            label="Font"
            value={frame.font}
            onChange={(font) => updateFrame({ font })}
            options={[
              { value: "sans", label: "Sans" },
              { value: "mono", label: "Mono" },
            ]}
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-fg flex justify-between">
              <span>Banner Size</span>
              <span className="text-xs text-muted font-mono">
                {frame.textScale.toFixed(1)}x
              </span>
            </label>
            <input
              type="range"
              min="0.7"
              max="1.5"
              step="0.1"
              value={frame.textScale}
              onChange={(e) =>
                updateFrame({ textScale: parseFloat(e.target.value) })
              }
              className="w-full accent-primary cursor-pointer mt-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
