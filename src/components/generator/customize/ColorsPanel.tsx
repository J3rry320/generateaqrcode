import React from "react";
import type { QrStyle } from "@/lib/qr/types";
import { ColorField } from "@/components/ui/ColorField";
import { Checkbox } from "@/components/ui/Checkbox";
import {
  QR_BACKGROUND_SWATCHES,
  QR_FOREGROUND_SWATCHES,
} from "@/lib/accents";

export interface ColorsPanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
}

export const ColorsPanel: React.FC<ColorsPanelProps> = ({ style, onChange }) => {
  const hasCustomEyeColor = Boolean(style.eyeColor);

  return (
    <div className="p-3 sm:p-4 rounded-2xl bg-surface-subtle/50 border border-border flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-fg">
        <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4 4 4 0 014-4h1a4 4 0 014 4v1a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
        <span>Colors</span>
      </div>

      <ColorField
        label="Dots & pattern"
        value={style.fg}
        onChange={(fg) => onChange({ fg })}
        presets={[...QR_FOREGROUND_SWATCHES]}
      />

      <div className="flex flex-col gap-3 pt-2 border-t border-border-subtle">
        <Checkbox
          checked={!hasCustomEyeColor}
          onChange={(match) =>
            onChange({ eyeColor: match ? undefined : style.fg })
          }
          label="Corner eyes match dot color"
        />

        {hasCustomEyeColor && (
          <ColorField
            label="Corner eyes"
            value={style.eyeColor || style.fg}
            onChange={(eyeColor) => onChange({ eyeColor })}
            presets={[...QR_FOREGROUND_SWATCHES]}
          />
        )}
      </div>

      <div className="flex flex-col gap-3 pt-2 border-t border-border-subtle">
        {!style.transparentBg && (
          <ColorField
            label="Background"
            value={style.bg}
            onChange={(bg) => onChange({ bg })}
            presets={[...QR_BACKGROUND_SWATCHES]}
          />
        )}

        <Checkbox
          checked={style.transparentBg}
          onChange={(transparentBg) => onChange({ transparentBg })}
          label="Transparent background"
        />
      </div>
    </div>
  );
};
