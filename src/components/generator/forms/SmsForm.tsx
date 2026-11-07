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
    <div className="flex flex-col gap-4">
      <Field
        label="Recipient Phone Number"
        type="tel"
        required
        placeholder="+91 98765 43210"
        value={data.phone}
        onChange={(e) => onChange({ ...data, phone: e.target.value })}
        errorText={errors?.phone}
        helperText="Include international country code so the message sends from anywhere."
      />
      <TextAreaField
        label="Pre-filled SMS Message (Optional)"
        rows={3}
        placeholder="e.g. SUBSCRIBE or FEEDBACK: Great service today!"
        value={data.message}
        onChange={(e) => onChange({ ...data, message: e.target.value })}
        errorText={errors?.message}
      />
    </div>
  );
};
