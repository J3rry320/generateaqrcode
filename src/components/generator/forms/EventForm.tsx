import React from "react";
import type { EventData } from "@/lib/qr/payloads";
import { Field } from "@/components/ui/Field";
import { Checkbox } from "@/components/ui/Checkbox";

export interface EventFormProps {
  data: EventData;
  onChange: (data: EventData) => void;
  errors?: Partial<Record<string, string>>;
}

export const EventForm: React.FC<EventFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Event Title"
          placeholder="Product Launch"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
          errorText={errors?.title}
        />
        <Field
          label="Location (Optional)"
          placeholder="Main Hall or Online Link"
          value={data.location}
          onChange={(e) => onChange({ ...data, location: e.target.value })}
          errorText={errors?.location}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Start"
          type={data.allDay ? "date" : "datetime-local"}
          value={data.start}
          onChange={(e) => onChange({ ...data, start: e.target.value })}
          errorText={errors?.start}
        />
        <Field
          label="End (Optional)"
          type={data.allDay ? "date" : "datetime-local"}
          value={data.end}
          onChange={(e) => onChange({ ...data, end: e.target.value })}
          errorText={errors?.end}
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <Checkbox
          checked={data.allDay}
          onChange={(allDay) => onChange({ ...data, allDay })}
          label="All-day event"
        />
      </div>

      <Field
        label="Description (Optional)"
        placeholder="Notes or agenda..."
        value={data.description}
        onChange={(e) => onChange({ ...data, description: e.target.value })}
        errorText={errors?.description}
      />
    </div>
  );
};
