import React from "react";

export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  errorText?: string;
}

export const Field = React.forwardRef<HTMLInputElement, FieldProps>(
  ({ label, helperText, errorText, id, required, className = "", ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label
          htmlFor={inputId}
          className="text-xs font-semibold text-fg flex items-center justify-between"
        >
          <span>{label}</span>
        </label>
        <input
          ref={ref}
          id={inputId}
          aria-required={required || undefined}
          aria-invalid={!!errorText}
          aria-describedby={errorText ? errorId : helperText ? helperId : undefined}
          className={`w-full min-h-[44px] sm:min-h-0 px-3.5 py-2.5 rounded-xl border text-base sm:text-sm transition-colors
            bg-surface text-fg placeholder:text-subtle
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring
            ${
              errorText
                ? "border-red-500 focus-visible:ring-red-500"
                : "border-border hover:border-muted/50"
            }
            ${className}`}
          {...props}
        />
        {errorText && (
          <p id={errorId} className="text-xs font-medium text-red-700 dark:text-red-400">
            {errorText}
          </p>
        )}
        {!errorText && helperText && (
          <p id={helperId} className="text-xs text-muted leading-relaxed">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Field.displayName = "Field";

export interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  helperText?: string;
  errorText?: string;
}

export const TextAreaField = React.forwardRef<HTMLTextAreaElement, TextAreaFieldProps>(
  ({ label, helperText, errorText, id, required, className = "", rows = 3, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label
          htmlFor={inputId}
          className="text-xs font-semibold text-fg flex items-center justify-between"
        >
          <span>{label}</span>
        </label>
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          aria-required={required || undefined}
          aria-invalid={!!errorText}
          aria-describedby={errorText ? errorId : helperText ? helperId : undefined}
          className={`w-full px-3.5 py-2.5 rounded-xl border text-base sm:text-sm transition-colors resize-y
            bg-surface text-fg placeholder:text-subtle
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring
            ${
              errorText
                ? "border-red-500 focus-visible:ring-red-500"
                : "border-border hover:border-muted/50"
            }
            ${className}`}
          {...props}
        />
        {errorText && (
          <p id={errorId} className="text-xs font-medium text-red-700 dark:text-red-400">
            {errorText}
          </p>
        )}
        {!errorText && helperText && (
          <p id={helperId} className="text-xs text-muted leading-relaxed">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

TextAreaField.displayName = "TextAreaField";
