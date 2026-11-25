import React from "react";
import type { EmailData } from "@/lib/qr/payloads";
import { Field, TextAreaField } from "@/components/ui/Field";

export interface EmailFormProps {
  data: EmailData;
  onChange: (data: EmailData) => void;
  errors?: Partial<Record<string, string>>;
}

export const EmailForm: React.FC<EmailFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Recipient Email"
          type="email"
          placeholder="hello@example.com"
          value={data.to}
          onChange={(e) => onChange({ ...data, to: e.target.value })}
          errorText={errors?.to}
        />
        <Field
          label="Subject (Optional)"
          placeholder="Inquiry"
          value={data.subject}
          onChange={(e) => onChange({ ...data, subject: e.target.value })}
          errorText={errors?.subject}
        />
      </div>
      <TextAreaField
        label="Message (Optional)"
        rows={2}
        placeholder="Email body..."
        value={data.body}
        onChange={(e) => onChange({ ...data, body: e.target.value })}
        errorText={errors?.body}
      />
    </div>
  );
};
