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
      <Segmented<Ecc>
        label="Damage resistance (helps when adding logos or printing small)"
        value={style.ecc}
        onChange={(ecc) => onChange({ ecc })}
        options={[
          { value: "L", label: "Low" },
          { value: "M", label: "Medium" },
          { value: "Q", label: "High" },
          { value: "H", label: "Maximum" },
        ]}
      />

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-xs font-medium text-fg">
          <span>White border around code</span>
          <span className="text-muted">
            {style.margin} {style.margin === 1 ? "unit" : "units"}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="8"
          step="1"
          value={style.margin}
          onChange={(e) => onChange({ margin: parseInt(e.target.value, 10) })}
          className="w-full accent-primary cursor-pointer"
        />
      </div>
    </div>
  );
};

export const ReliabilityPanel = AdvancedPanel;
