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
    <div className="flex flex-col gap-4">
      <Field
        label="Recipient Email Address"
        type="email"
        required
        placeholder="hello@example.com"
        value={data.to}
        onChange={(e) => onChange({ ...data, to: e.target.value })}
        errorText={errors?.to}
        helperText="Scanning prompts the phone to open its mail app with this address filled in."
      />
      <Field
        label="Subject Line (Optional)"
        placeholder="e.g. Customer Feedback or Support Ticket #123"
        value={data.subject}
        onChange={(e) => onChange({ ...data, subject: e.target.value })}
        errorText={errors?.subject}
      />
      <TextAreaField
        label="Pre-filled Message Body (Optional)"
        rows={3}
        placeholder="e.g. Hi, I would like more information about..."
        value={data.body}
        onChange={(e) => onChange({ ...data, body: e.target.value })}
        errorText={errors?.body}
      />
    </div>
  );
};
