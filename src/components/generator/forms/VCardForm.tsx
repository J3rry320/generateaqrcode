import React from "react";
import type { VCardData } from "@/lib/qr/payloads";
import { Field, TextAreaField } from "@/components/ui/Field";

export interface VCardFormProps {
  data: VCardData;
  onChange: (data: VCardData) => void;
  errors?: Partial<Record<string, string>>;
}

export const VCardForm: React.FC<VCardFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="First Name"
          placeholder="Jane"
          value={data.firstName}
          onChange={(e) => onChange({ ...data, firstName: e.target.value })}
        />
        <Field
          label="Last Name"
          placeholder="Doe"
          value={data.lastName}
          onChange={(e) => onChange({ ...data, lastName: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Company / Organization"
          placeholder="Acme Corp"
          value={data.org}
          onChange={(e) => onChange({ ...data, org: e.target.value })}
        />
        <Field
          label="Job Title"
          placeholder="Founder / Senior Architect"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Mobile Phone"
          type="tel"
          placeholder="+91 98765 43210"
          value={data.phoneMobile}
          onChange={(e) => onChange({ ...data, phoneMobile: e.target.value })}
        />
        <Field
          label="Work Phone"
          type="tel"
          placeholder="+91 80 1234 5678"
          value={data.phoneWork}
          onChange={(e) => onChange({ ...data, phoneWork: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Email Address"
          type="email"
          placeholder="jane@example.com"
          value={data.email}
          onChange={(e) => onChange({ ...data, email: e.target.value })}
          errorText={errors?.email}
        />
        <Field
          label="Website"
          type="text"
          placeholder="example.com"
          value={data.website}
          onChange={(e) => onChange({ ...data, website: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Address (Optional)
        </span>
        <Field
          label="Street Address"
          placeholder="123 Tech Park, 4th Floor"
          value={data.street}
          onChange={(e) => onChange({ ...data, street: e.target.value })}
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Field
            label="City"
            placeholder="Bengaluru"
            value={data.city}
            onChange={(e) => onChange({ ...data, city: e.target.value })}
          />
          <Field
            label="State / Region"
            placeholder="Karnataka"
            value={data.region}
            onChange={(e) => onChange({ ...data, region: e.target.value })}
          />
          <Field
            label="Postal Code"
            placeholder="560001"
            value={data.postcode}
            onChange={(e) => onChange({ ...data, postcode: e.target.value })}
          />
          <Field
            label="Country"
            placeholder="India"
            value={data.country}
            onChange={(e) => onChange({ ...data, country: e.target.value })}
          />
        </div>
      </div>

      <TextAreaField
        label="Note (Optional)"
        rows={2}
        placeholder="e.g. Met at Web Summit 2026"
        value={data.note}
        onChange={(e) => onChange({ ...data, note: e.target.value })}
      />
    </div>
  );
};
