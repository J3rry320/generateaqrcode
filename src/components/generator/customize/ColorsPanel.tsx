import React from "react";
import type { QrStyle } from "@/lib/qr/types";
import { ColorField } from "@/components/ui/ColorField";

export interface ColorsPanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
}

export const ColorsPanel: React.FC<ColorsPanelProps> = ({ style, onChange }) => {
  return (
    <div className="flex flex-col gap-4">
      <ColorField
        label="QR Pattern Color (Foreground)"
        value={style.fg}
        onChange={(fg) => onChange({ fg })}
        helperText="Dark colors scan best. High contrast against the background ensures optimal scanning."
      />

      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={style.transparentBg}
            onChange={(e) => onChange({ transparentBg: e.target.checked })}
            className="w-4 h-4 rounded border-neutral-300 dark:border-neutral-700 accent-[#141414] dark:accent-[#f7f7f6] cursor-pointer"
          />
          <span className="font-medium">Transparent Background</span>
        </label>

        {!style.transparentBg && (
          <ColorField
            label="Background Color"
            value={style.bg}
            onChange={(bg) => onChange({ bg })}
            helperText="Light backgrounds ensure camera sensors detect pattern boundaries."
          />
        )}
      </div>
    </div>
  );
};
