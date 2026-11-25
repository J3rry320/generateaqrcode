import React from "react";
import type { QrStyle, Ecc } from "@/lib/qr/types";
import { Segmented } from "@/components/ui/Segmented";

export interface AdvancedPanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
}

export const AdvancedPanel: React.FC<AdvancedPanelProps> = ({ style, onChange }) => {
  return (
    <div className="p-4 rounded-2xl bg-surface-subtle/50 border border-border flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-fg">
        <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <span>Scan Reliability</span>
      </div>

      <Segmented<Ecc>
        label="Error Correction"
        value={style.ecc}
        onChange={(ecc) => onChange({ ecc })}
        options={[
          { value: "L", label: "L (7%)" },
          { value: "M", label: "M (15%)" },
          { value: "Q", label: "Q (25%)" },
          { value: "H", label: "H (30%)" },
        ]}
      />

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-xs font-medium text-fg">
          <span>Quiet Zone (Margin)</span>
          <span className="text-muted font-mono">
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
          className="w-full accent-primary cursor-pointer"
        />
      </div>
    </div>
  );
};

export const ReliabilityPanel = AdvancedPanel;
