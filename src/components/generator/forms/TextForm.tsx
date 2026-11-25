import React from "react";
import type { TextData } from "@/lib/qr/payloads";
import { TextAreaField } from "@/components/ui/Field";

export interface TextFormProps {
  data: TextData;
  onChange: (data: TextData) => void;
  errors?: Partial<Record<string, string>>;
}

export const TextForm: React.FC<TextFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="flex flex-col gap-3">
      <TextAreaField
        label="Text"
        rows={3}
        placeholder="Enter plain text, notes, or serial code..."
        value={data.text}
        onChange={(e) => onChange({ ...data, text: e.target.value })}
        errorText={errors?.text}
      />
    </div>
  );
};
