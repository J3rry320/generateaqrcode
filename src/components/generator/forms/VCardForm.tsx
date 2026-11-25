import React, { useState } from "react";
import type { VCardData } from "@/lib/qr/payloads";
import { Field } from "@/components/ui/Field";

export interface VCardFormProps {
  data: VCardData;
  onChange: (data: VCardData) => void;
  errors?: Partial<Record<string, string>>;
}

export const VCardForm: React.FC<VCardFormProps> = ({ data, onChange, errors }) => {
  const hasAddressOrNote = Boolean(
    data.street || data.city || data.region || data.postcode || data.country || data.note || data.phoneWork
  );
  const [showMore, setShowMore] = useState(hasAddressOrNote);

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="First Name"
          placeholder="Alex"
          value={data.firstName}
          onChange={(e) => onChange({ ...data, firstName: e.target.value })}
        />
        <Field
          label="Last Name"
          placeholder="Morgan"
          value={data.lastName}
          onChange={(e) => onChange({ ...data, lastName: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Mobile Phone"
          type="tel"
          placeholder="+1 555 123 4567"
          value={data.phoneMobile}
          onChange={(e) => onChange({ ...data, phoneMobile: e.target.value })}
        />
        <Field
          label="Email"
          type="email"
          placeholder="alex@example.com"
          value={data.email}
          onChange={(e) => onChange({ ...data, email: e.target.value })}
          errorText={errors?.email}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Field
          label="Company"
          placeholder="Acme Inc."
          value={data.org}
          onChange={(e) => onChange({ ...data, org: e.target.value })}
        />
        <Field
          label="Role / Title"
          placeholder="Designer"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
        />
        <Field
          label="Website"
          type="text"
          placeholder="example.com"
          value={data.website}
          onChange={(e) => onChange({ ...data, website: e.target.value })}
        />
      </div>

      <div>
        <button
          type="button"
          onClick={() => setShowMore((prev) => !prev)}
          className="text-xs font-medium text-muted hover:text-fg transition-colors cursor-pointer"
        >
          {showMore ? "− Hide address & additional fields" : "+ Add address, work phone & note"}
        </button>
      </div>

      {showMore && (
        <div className="flex flex-col gap-3 pt-2 border-t border-border-subtle">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field
              label="Work Phone"
              type="tel"
              placeholder="+1 555 987 6543"
              value={data.phoneWork}
              onChange={(e) => onChange({ ...data, phoneWork: e.target.value })}
            />
            <Field
              label="Street Address"
              placeholder="123 Main St"
              value={data.street}
              onChange={(e) => onChange({ ...data, street: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <Field
              label="City"
              placeholder="San Francisco"
              value={data.city}
              onChange={(e) => onChange({ ...data, city: e.target.value })}
            />
            <Field
              label="State / Region"
              placeholder="CA"
              value={data.region}
              onChange={(e) => onChange({ ...data, region: e.target.value })}
            />
            <Field
              label="Postal Code"
              placeholder="94105"
              value={data.postcode}
              onChange={(e) => onChange({ ...data, postcode: e.target.value })}
            />
            <Field
              label="Country"
              placeholder="USA"
              value={data.country}
              onChange={(e) => onChange({ ...data, country: e.target.value })}
            />
          </div>
          <Field
            label="Note"
            placeholder="Optional note"
            value={data.note}
            onChange={(e) => onChange({ ...data, note: e.target.value })}
          />
        </div>
      )}
    </div>
  );
};
