"use client";

import React, { useId } from "react";

export interface CheckboxProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  id,
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className = "",
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const descId = `${inputId}-desc`;

  return (
    <div className={`flex items-start gap-2.5 ${className}`}>
      <input
        id={inputId}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        aria-describedby={description ? descId : undefined}
        className="mt-0.5 w-4 h-4 rounded border-border text-fg accent-primary cursor-pointer disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      />
      <div className="flex flex-col text-sm leading-tight select-none">
        <label
          htmlFor={inputId}
          className={`font-medium cursor-pointer ${
            disabled ? "text-muted cursor-not-allowed" : "text-fg"
          }`}
        >
          {label}
        </label>
        {description && (
          <p id={descId} className="text-xs text-muted mt-1 leading-normal">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};
