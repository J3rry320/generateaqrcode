import React from "react";
import type { SmsData } from "@/lib/qr/payloads";
import { Field, TextAreaField } from "@/components/ui/Field";

export interface SmsFormProps {
  data: SmsData;
  onChange: (data: SmsData) => void;
  errors?: Partial<Record<string, string>>;
}

export const SmsForm: React.FC<SmsFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="flex flex-col gap-3.5">
      <Field
        label="Phone Number"
        type="tel"
        placeholder="+1 555 123 4567"
        value={data.phone}
        onChange={(e) => onChange({ ...data, phone: e.target.value })}
        errorText={errors?.phone}
      />
      <TextAreaField
        label="Message (Optional)"
        rows={2}
        placeholder="SMS message..."
        value={data.message}
        onChange={(e) => onChange({ ...data, message: e.target.value })}
        errorText={errors?.message}
      />
    </div>
  );
};
