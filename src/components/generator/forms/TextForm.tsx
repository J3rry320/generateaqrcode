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
    <div className="flex flex-col gap-4">
      <TextAreaField
        label="Plain Text Content"
        required
        rows={4}
        placeholder="Enter your message, product code, notes or serial numbers..."
        value={data.text}
        onChange={(e) => onChange({ ...data, text: e.target.value })}
        errorText={errors?.text}
        helperText={`Character count: ${data.text.length}. Phones can read plain text completely offline without internet.`}
      />
    </div>
  );
};
