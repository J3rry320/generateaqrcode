import React from "react";
import type { QrStyle, ModuleShape, EyeShape } from "@/lib/qr/types";
import { Segmented } from "@/components/ui/Segmented";

export interface ShapePanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
}

export const ShapePanel: React.FC<ShapePanelProps> = ({ style, onChange }) => {
  return (
    <div className="p-4 rounded-2xl bg-surface-subtle/50 border border-border flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-fg">
        <svg className="w-4 h-4 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 2a2 2 0 114 0 2 2 0 01-4 0z" />
        </svg>
        <span>Pattern &amp; Corner Eyes</span>
      </div>

      <Segmented<ModuleShape>
        label="Pattern Modules"
        value={style.moduleShape}
        onChange={(moduleShape) => onChange({ moduleShape })}
        options={[
          { value: "square", label: "Square" },
          { value: "rounded", label: "Rounded" },
          { value: "dots", label: "Dots" },
        ]}
      />

      <Segmented<EyeShape>
        label="Corner Eyes"
        value={style.eyeShape}
        onChange={(eyeShape) => onChange({ eyeShape })}
        options={[
          { value: "square", label: "Square" },
          { value: "rounded", label: "Rounded" },
        ]}
      />
    </div>
  );
};
