import React from "react";
import type { QrStyle, ModuleShape, EyeShape } from "@/lib/qr/types";
import { Segmented } from "@/components/ui/Segmented";

export interface ShapePanelProps {
  style: QrStyle;
  onChange: (patch: Partial<QrStyle>) => void;
}

export const ShapePanel: React.FC<ShapePanelProps> = ({ style, onChange }) => {
  return (
    <div className="flex flex-col gap-4">
      <Segmented<ModuleShape>
        label="Data Module Pattern"
        value={style.moduleShape}
        onChange={(moduleShape) => onChange({ moduleShape })}
        options={[
          { value: "square", label: "Square (Standard)" },
          { value: "rounded", label: "Smooth Rounded" },
          { value: "dots", label: "Circular Dots" },
        ]}
      />

      <Segmented<EyeShape>
        label="Corner Positioning Eyes"
        value={style.eyeShape}
        onChange={(eyeShape) => onChange({ eyeShape })}
        options={[
          { value: "square", label: "Square Eyes" },
          { value: "rounded", label: "Rounded Eyes" },
        ]}
      />
    </div>
  );
};
