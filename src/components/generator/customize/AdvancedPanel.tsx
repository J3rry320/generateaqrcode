import React from "react";
import type { QrStyle, Ecc } from "@/lib/qr/types";
import { Segmented } from "@/components/ui/Segmented";

export interface AdvancedPanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
}

export const AdvancedPanel: React.FC<AdvancedPanelProps> = ({ style, onChange }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-sm font-medium text-neutral-800 dark:text-neutral-200">
          <span>Blank Border Margin (Quiet Zone)</span>
          <span className="text-xs text-neutral-500 font-mono">
            {style.margin} modules
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="8"
          step="1"
          value={style.margin}
          onChange={(e) => onChange({ margin: parseInt(e.target.value, 10) })}
          className="w-full accent-[#141414] dark:accent-[#f7f7f6] cursor-pointer"
        />
        <p className="text-[11px] text-neutral-500">
          4 modules is standard. Never use less than 2 modules on printed materials, or cameras may fail to read the code boundary.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Segmented<Ecc>
          label="Damage Resistance (Error Correction)"
          value={style.ecc}
          onChange={(ecc) => onChange({ ecc })}
          options={[
            { value: "L", label: "Low (~7%)" },
            { value: "M", label: "Medium (~15%)" },
            { value: "Q", label: "High (~25%)" },
            { value: "H", label: "Maximum (~30%)" },
          ]}
        />
        <p className="text-[11px] text-neutral-500">
          Higher resistance allows the code to be read even if dirty, torn, or covered by a logo, but adds more squares to the pattern.
        </p>
      </div>
    </div>
  );
};
