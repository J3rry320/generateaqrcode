import React from "react";
import type { EventData } from "@/lib/qr/payloads";
import { Field, TextAreaField } from "@/components/ui/Field";

export interface EventFormProps {
  data: EventData;
  onChange: (data: EventData) => void;
  errors?: Partial<Record<string, string>>;
}

export const EventForm: React.FC<EventFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="flex flex-col gap-4">
      <Field
        label="Event Title"
        required
        placeholder="Annual Product Launch 2026"
        value={data.title}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
        errorText={errors?.title}
      />

      <label className="flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={data.allDay}
          onChange={(e) => onChange({ ...data, allDay: e.target.checked })}
          className="w-4 h-4 rounded border-neutral-300 dark:border-neutral-700 accent-[#141414] dark:accent-[#f7f7f6] cursor-pointer"
        />
        <span>All-day event</span>
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Start Time"
          type={data.allDay ? "date" : "datetime-local"}
          required
          value={data.start}
          onChange={(e) => onChange({ ...data, start: e.target.value })}
          errorText={errors?.start}
        />
        <Field
          label="End Time (Optional)"
          type={data.allDay ? "date" : "datetime-local"}
          value={data.end}
          onChange={(e) => onChange({ ...data, end: e.target.value })}
          errorText={errors?.end}
        />
      </div>

      <Field
        label="Location / Venue (Optional)"
        placeholder="Grand Ballroom, Main St or Online Zoom Link"
        value={data.location}
        onChange={(e) => onChange({ ...data, location: e.target.value })}
        errorText={errors?.location}
      />

      <TextAreaField
        label="Description / Agenda (Optional)"
        rows={3}
        placeholder="Agenda, keynote speakers, dress code..."
        value={data.description}
        onChange={(e) => onChange({ ...data, description: e.target.value })}
        errorText={errors?.description}
      />
    </div>
  );
};
