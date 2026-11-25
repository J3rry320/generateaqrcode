import React from "react";
import type { WhatsAppData } from "@/lib/qr/payloads";
import { Field, TextAreaField } from "@/components/ui/Field";

export interface WhatsAppFormProps {
  data: WhatsAppData;
  onChange: (data: WhatsAppData) => void;
  errors?: Partial<Record<string, string>>;
}

export const WhatsAppForm: React.FC<WhatsAppFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="flex flex-col gap-3.5">
      <Field
        label="WhatsApp Number (with country code)"
        type="tel"
        placeholder="+1 555 123 4567"
        value={data.phone}
        onChange={(e) => onChange({ ...data, phone: e.target.value })}
        errorText={errors?.phone}
      />
      <TextAreaField
        label="Message (Optional)"
        rows={2}
        placeholder="Hi! I'd like to inquire about..."
        value={data.message}
        onChange={(e) => onChange({ ...data, message: e.target.value })}
        errorText={errors?.message}
      />
    </div>
  );
};
