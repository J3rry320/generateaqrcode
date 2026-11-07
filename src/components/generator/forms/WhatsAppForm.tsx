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
    <div className="flex flex-col gap-4">
      <Field
        label="WhatsApp Number (with country code)"
        type="tel"
        required
        placeholder="919876543210"
        value={data.phone}
        onChange={(e) => onChange({ ...data, phone: e.target.value })}
        errorText={errors?.phone}
        helperText="Enter digits only with country code (e.g. 919876543210 for India, 15551234567 for US). Do not include '+' or leading zeros."
      />
      <TextAreaField
        label="Pre-filled Message (Optional)"
        rows={3}
        placeholder="Hi! I saw your store on Instagram and would like to order..."
        value={data.message}
        onChange={(e) => onChange({ ...data, message: e.target.value })}
        errorText={errors?.message}
        helperText="This message is pre-typed into the chat window when someone scans the code."
      />
    </div>
  );
};
