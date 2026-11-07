import React from "react";
import type { PhoneData } from "@/lib/qr/payloads";
import { Field } from "@/components/ui/Field";

export interface PhoneFormProps {
  data: PhoneData;
  onChange: (data: PhoneData) => void;
  errors?: Partial<Record<string, string>>;
}

export const PhoneForm: React.FC<PhoneFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="flex flex-col gap-4">
      <Field
        label="Phone Number"
        type="tel"
        required
        placeholder="+91 98765 43210"
        value={data.phone}
        onChange={(e) => onChange({ ...data, phone: e.target.value })}
        errorText={errors?.phone}
        helperText="Always include the '+' and country code (e.g. +91 for India, +1 for US) so it works worldwide."
      />
    </div>
  );
};
